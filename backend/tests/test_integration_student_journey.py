"""
Integration tests covering cross-app flows that no single app's unit tests
exercise on their own: signup -> enrollment -> curriculum access -> progress
-> profile/leaderboard aggregation.
"""
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from cohorts.models import Cohort
from curriculum.models import MCQ, Lesson, Module
from enrollments.models import Enrollment
from progress.models import LessonProgress, UserStreak
from users.models import User


def make_cohort(slug="system-design"):
    return Cohort.objects.create(
        name="System Design",
        slug=slug,
        description="Test cohort",
        color="from-blue-500 to-purple-500",
        image="https://example.com/image.png",
        duration="10 weeks",
        level="Intermediate",
        start_date="2026-01-01",
        price=0,
        original_price=0,
    )


class StudentJourneyIntegrationTests(APITestCase):
    """Exercises the enrollments, curriculum, and progress apps together."""

    def setUp(self):
        self.cohort = make_cohort()
        self.module = Module.objects.create(
            cohort=self.cohort, title="Module 1", order=1, is_published=True
        )
        self.video_lesson = Lesson.objects.create(
            module=self.module, title="Intro", order=1,
            lesson_type="video", is_published=True,
        )
        self.mcq_lesson = Lesson.objects.create(
            module=self.module, title="Quiz", order=2,
            lesson_type="mcq", is_published=True,
        )
        MCQ.objects.create(
            lesson=self.mcq_lesson,
            question="2 + 2 = ?",
            options=["3", "4", "5", "6"],
            correct_answer=1,
            order=1,
        )
        self.user = User.objects.create_user(
            username="student@example.com",
            email="student@example.com",
            password="TestPass123!",
        )
        self.client.force_authenticate(user=self.user)

    def _enroll(self, user=None):
        Enrollment.objects.create(
            user=user or self.user, cohort=self.cohort, amount=0, status="active",
        )

    # -- signup ---------------------------------------------------------

    def test_signup_creates_user_and_returns_token(self):
        self.client.force_authenticate(user=None)
        response = self.client.post(reverse("signup"), {
            "name": "New Student",
            "email": "new-student@example.com",
            "password": "TestPass123!",
            "device_uuid": "11111111-1111-1111-1111-111111111111",
        }, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(email="new-student@example.com").exists())
        self.assertIn("token", response.data)

    # -- enrollment unlocks curriculum -----------------------------------

    def test_curriculum_locked_until_enrollment_created(self):
        url = reverse("curriculum-detail", args=[self.cohort.slug])

        before = self.client.get(url)
        self.assertFalse(before.data["isEnrolled"])

        create_response = self.client.post(reverse("enrollments"), {
            "cohortId": self.cohort.slug,
            "cohortSlug": self.cohort.slug,
            "amount": "0",
        }, format="json")
        self.assertEqual(create_response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(
            Enrollment.objects.filter(user=self.user, cohort=self.cohort).exists()
        )

        after = self.client.get(url)
        self.assertTrue(after.data["isEnrolled"])

    def test_unenrolled_user_cannot_mark_lesson_complete(self):
        response = self.client.patch(
            reverse("lesson-complete", args=[self.video_lesson.id]), {"completed": True}, format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertFalse(
            LessonProgress.objects.filter(user=self.user, lesson=self.video_lesson).exists()
        )

    # -- progress feeds streak + profile aggregation ---------------------

    def test_completing_lesson_updates_streak_and_profile(self):
        self._enroll()

        complete_response = self.client.patch(
            reverse("lesson-complete", args=[self.video_lesson.id]), {"completed": True}, format="json",
        )
        self.assertEqual(complete_response.status_code, status.HTTP_200_OK)
        self.assertEqual(complete_response.data["streakDay"], 1)

        streak = UserStreak.objects.get(user=self.user)
        self.assertEqual(streak.current_streak, 1)

        profile_response = self.client.get(reverse("profile"))
        self.assertEqual(profile_response.status_code, status.HTTP_200_OK)
        self.assertEqual(profile_response.data["stats"]["lessonsCompleted"], 1)
        self.assertEqual(profile_response.data["stats"]["currentStreak"], 1)

        first_step = next(
            b for b in profile_response.data["badges"] if b["id"] == "first_step"
        )
        self.assertTrue(first_step["unlocked"])

    def test_mcq_submission_reflected_in_profile_accuracy(self):
        self._enroll()

        submit_response = self.client.post(
            reverse("lesson-mcq-submit", args=[self.mcq_lesson.id]),
            {"score": 4, "total": 5}, format="json",
        )
        self.assertEqual(submit_response.status_code, status.HTTP_201_CREATED)

        profile_response = self.client.get(reverse("profile"))
        self.assertEqual(profile_response.data["stats"]["totalMcqAttempts"], 1)
        self.assertEqual(profile_response.data["stats"]["mcqAccuracy"], 80.0)

    # -- leaderboard combines enrollments + progress + streaks -----------

    def test_leaderboard_ranks_users_by_combined_progress(self):
        other_user = User.objects.create_user(
            username="other@example.com", email="other@example.com", password="TestPass123!",
        )
        self._enroll(self.user)
        self._enroll(other_user)

        self.client.patch(
            reverse("lesson-complete", args=[self.video_lesson.id]), {"completed": True}, format="json",
        )

        other_client = self.client_class()
        other_client.force_authenticate(user=other_user)
        other_client.patch(
            reverse("lesson-complete", args=[self.video_lesson.id]), {"completed": True}, format="json",
        )
        other_client.patch(
            reverse("lesson-complete", args=[self.mcq_lesson.id]), {"completed": True}, format="json",
        )

        response = self.client.get(
            reverse("cohort-leaderboard", args=[self.cohort.slug])
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["totalMembers"], 2)

        podium_by_user = {
            entry["userId"]: entry["lessonsCompleted"] for entry in response.data["podium"]
        }
        self.assertEqual(podium_by_user[self.user.id], 1)
        self.assertEqual(podium_by_user[other_user.id], 2)
