# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.db import models


class KnowledgeBase(models.Model):
    """A knowledge base section attached to a cohort. Created on demand via admin."""
    cohort = models.OneToOneField(
        'cohorts.Cohort',
        on_delete=models.CASCADE,
        related_name='knowledge_base',
    )
    title = models.CharField(max_length=255, default='Knowledge Base')
    description = models.TextField(
        blank=True,
        help_text='Short description shown on the hub page.',
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'knowledge_bases'
        verbose_name = 'Knowledge Base'
        verbose_name_plural = 'Knowledge Bases'

    def __str__(self):
        return f'Knowledge Base — {self.cohort.name}'


class KnowledgeBaseSection(models.Model):
    """A module/section grouping articles inside a knowledge base."""
    knowledge_base = models.ForeignKey(
        KnowledgeBase,
        on_delete=models.CASCADE,
        related_name='sections',
    )
    title = models.CharField(max_length=255)
    order = models.PositiveIntegerField(default=0, help_text='Display order — lower number appears first.')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'knowledge_base_sections'
        verbose_name = 'Section'
        verbose_name_plural = 'Sections'
        ordering = ['order', 'created_at']

    def __str__(self):
        return f'{self.knowledge_base.cohort.name} — {self.title}'


class KnowledgeBaseArticle(models.Model):
    """A single article/document inside a knowledge base section."""
    section = models.ForeignKey(
        KnowledgeBaseSection,
        on_delete=models.CASCADE,
        related_name='articles',
    )
    title = models.CharField(max_length=255)
    content = models.TextField(
        help_text=(
            'Write content in Markdown format. '
            'Supports headings (#, ##, ###), bold (**text**), italic (*text*), '
            'code (`code`), code blocks (```), and lists (-, 1.).'
        )
    )
    order = models.PositiveIntegerField(default=0, help_text='Display order — lower number appears first.')
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'knowledge_base_articles'
        verbose_name = 'Article'
        verbose_name_plural = 'Articles'
        ordering = ['order', 'created_at']

    def __str__(self):
        return f'{self.section.knowledge_base.cohort.name} — {self.section.title} — {self.title}'
