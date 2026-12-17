# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class ProjectSubmission(models.Model):
    STATUS_PENDING = 'pending'
    STATUS_APPROVED = 'approved'
    STATUS_REJECTED = 'rejected'
    STATUS_CHOICES = [
        (STATUS_PENDING, 'Pending Review'),
        (STATUS_APPROVED, 'Approved — On Wall'),
        (STATUS_REJECTED, 'Rejected'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='project_submissions')
    name = models.CharField(max_length=255)
    email = models.EmailField(blank=True)
    github_id = models.CharField(max_length=100)
    project_github_url = models.URLField()
    tech_stack = models.JSONField(default=list, help_text='List of technology tags, e.g. ["React", "Node.js"]')
    project_title = models.CharField(max_length=255)
    short_description = models.TextField(blank=True, max_length=1000)
    demo_video_link = models.URLField(blank=True)
    cohort = models.ForeignKey(
        'cohorts.Cohort',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='project_submissions',
    )
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_PENDING)
    submitted_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    reviewed_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reviewed_submissions',
    )

    class Meta:
        db_table = 'showcase_submissions'
        verbose_name = 'Project Submission'
        verbose_name_plural = 'Project Submissions'
        ordering = ['-submitted_at']

    def __str__(self):
        return f'{self.project_title} by {self.name} ({self.status})'


class ProjectFeedback(models.Model):
    project = models.ForeignKey(
        ProjectSubmission,
        on_delete=models.CASCADE,
        related_name='feedback',
    )
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='project_feedback_given')
    content = models.TextField(max_length=2000)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'showcase_feedback'
        verbose_name = 'Project Feedback'
        verbose_name_plural = 'Project Feedback'
        ordering = ['created_at']

    def __str__(self):
        return f'Feedback on "{self.project.project_title}" by {self.author.get_full_name() or self.author.email}'
