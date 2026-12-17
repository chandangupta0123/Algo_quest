# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
"""
Seed the landing page with clearly fake SAMPLE content.

Every name, company, number and quote below is placeholder data for local
development. Replace it through the Django admin before going live.
"""
from datetime import timedelta
from django.core.management.base import BaseCommand
from django.utils import timezone
from content.models import (
    LandingPageConfig, CompanyLogo, Instructor, Testimonial, SalaryReveal, Bonus,
    FAQ, PainPoint, Transformation, Achievement, WhyDifferentCard, MentorInsight,
)

AVATAR = "https://api.dicebear.com/7.x/avataaars/svg?seed={}"
LOGO = "https://placehold.co/160x60?text=Company+{}"


class Command(BaseCommand):
    help = 'Seeds the landing page with sample (fake) content'

    def add_arguments(self, parser):
        parser.add_argument('--clear', action='store_true', help='Clear existing data before seeding')

    def handle(self, *args, **options):
        if options['clear']:
            for model in (LandingPageConfig, CompanyLogo, Instructor, Testimonial, SalaryReveal, Bonus,
                          FAQ, PainPoint, Transformation, Achievement, WhyDifferentCard, MentorInsight):
                model.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('Cleared all existing content.'))

        self.seed(CompanyLogo, [
            dict(name=f"Company {c}", logo_url=LOGO.format(c)) for c in "ABCDEFGH"])
        self.seed(Instructor, [
            dict(name=f"Sample Mentor {n}", role="Mentor",
                 bio="Placeholder bio. Edit in the Django admin.",
                 image_url=AVATAR.format(f"mentor{n}"),
                 achievement_badges=[], experience_logos=[], linkedin_url="")
            for n in (1, 2)])
        self.seed(Testimonial, [
            dict(name=f"Sample Learner {n}", role="Software Engineer", company="Example Co.",
                 previous_role="Student", image_url=AVATAR.format(f"learner{n}"),
                 content="Sample testimonial. This is placeholder text, not a real review.",
                 rating=5, salary_before="", salary_after="", category="fresher",
                 testimonial_type="text", is_featured=(n == 1))
            for n in (1, 2, 3)])
        self.seed(Bonus, [
            dict(title="Sample Bonus", description="Placeholder bonus description.",
                 value="", features=["Feature one", "Feature two"], icon_name="FileText")])
        self.seed(FAQ, [
            dict(question="Sample question one?", answer="Sample answer. Edit FAQs in the Django admin."),
            dict(question="Sample question two?", answer="Sample answer. Edit FAQs in the Django admin.")])
        self.seed(PainPoint, [
            dict(icon_name="Frown", title="Sample pain point", description="Placeholder description."),
            dict(icon_name="XCircle", title="Another sample pain point", description="Placeholder description.")])
        self.seed(Transformation, [
            dict(before="Sample before", after="Sample after"),
            dict(before="Another before", after="Another after")])
        self.seed(Achievement, [
            dict(badge_text="SAMPLE", title="Sample achievement", subtitle="Placeholder subtitle",
                 description="Placeholder description. Replace with a real achievement.",
                 highlights=[{"icon": "Trophy", "text": "Sample highlight"}])])
        self.seed(WhyDifferentCard, [
            dict(icon_name="Rocket", title="1. Sample reason", description="Placeholder description."),
            dict(icon_name="Zap", title="2. Another reason", description="Placeholder description.")])
        self.seed(MentorInsight, [
            dict(title="Sample insight", category="General", description="Placeholder description.",
                 video_url="", thumbnail_url="")])
        self.seed_landing_config()
        self.stdout.write(self.style.SUCCESS('Seeded sample landing page content.'))

    def seed(self, model, rows):
        if model.objects.exists():
            self.stdout.write(f'{model.__name__} already exist, skipping...')
            return
        for i, row in enumerate(rows):
            model.objects.create(display_order=i, is_active=True, **row)
        self.stdout.write(f'Created {len(rows)} {model.__name__} rows')

    def seed_landing_config(self):
        if LandingPageConfig.objects.filter(is_active=True).exists():
            self.stdout.write('Landing page config already exists, skipping...')
            return
        config = LandingPageConfig.objects.create(
            hero_headline="Learn by Building",
            hero_subheadline="Sample subheadline. Edit it in the Django admin.",
            hero_cta_text="Explore Cohorts",
            hero_cta_href="#cohorts",
            hero_urgency_text="",
            hero_stats=[
                {"value": "100+", "label": "Sample Stat"},
                {"value": "10", "label": "Sample Stat"},
            ],
            enrollment_deadline=timezone.now() + timedelta(days=7),
            seats_left=10,
            cohort_name="Sample Cohort",
            cohort_start_date="TBD",
            total_enrolled=0,
            completion_rate=0,
            companies_hiring=0,
            average_rating=0,
            guarantee_days=0,
            contact_email="contact@example.com",
            contact_phone="",
            footer_tagline="Learn with purpose. Build with people.",
            why_different_presenter_name="Sample Presenter",
            why_different_presenter_title="Sample title",
            is_active=True,
        )
        config.transformations.set(Transformation.objects.filter(is_active=True))
        config.why_different_cards.set(WhyDifferentCard.objects.filter(is_active=True))
