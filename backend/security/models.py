# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.conf import settings
from django.db import models


class SecurityEvent(models.Model):
    EVENT_TYPES = [
        ('screen_share_attempt', 'Screen Share Attempt'),
        ('screen_share_active', 'Screen Share Active'),
        ('screen_share_ended', 'Screen Share Ended'),
        ('tab_hidden', 'Tab Hidden'),
        ('window_blur', 'Window Blur'),
        ('printscreen_attempt', 'PrintScreen Attempt'),
        ('right_click_blocked', 'Right Click Blocked'),
        ('devtools_detected', 'DevTools Detected'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='security_events',
    )
    event_type = models.CharField(max_length=50, choices=EVENT_TYPES)
    lesson_id = models.IntegerField(null=True, blank=True)
    cohort_slug = models.CharField(max_length=100, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    metadata = models.JSONField(default=dict, blank=True)

    class Meta:
        db_table = 'security_events'
        ordering = ['-timestamp']
        verbose_name = 'Security Event'
        verbose_name_plural = 'Security Events'

    def __str__(self):
        return f"{self.user.email} — {self.event_type} at {self.timestamp:%Y-%m-%d %H:%M:%S}"
