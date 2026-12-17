# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework import serializers
from .models import ProjectSubmission, ProjectFeedback


class ProjectFeedbackSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    author_initials = serializers.SerializerMethodField()
    is_mentor = serializers.SerializerMethodField()

    class Meta:
        model = ProjectFeedback
        fields = ['id', 'author_name', 'author_initials', 'is_mentor', 'content', 'created_at']

    def get_author_name(self, obj):
        full = obj.author.get_full_name()
        return full if full.strip() else obj.author.email

    def get_author_initials(self, obj):
        full = obj.author.get_full_name()
        if full.strip():
            parts = full.split()
            return ''.join(p[0].upper() for p in parts[:2])
        return obj.author.email[:2].upper()

    def get_is_mentor(self, obj):
        return obj.author.is_staff


class ProjectSubmissionListSerializer(serializers.ModelSerializer):
    feedback = ProjectFeedbackSerializer(many=True, read_only=True)
    cohort_name = serializers.SerializerMethodField()
    cohort_slug = serializers.SerializerMethodField()

    class Meta:
        model = ProjectSubmission
        fields = [
            'id', 'name', 'github_id', 'project_github_url', 'tech_stack',
            'project_title', 'short_description', 'demo_video_link',
            'cohort_name', 'cohort_slug', 'submitted_at', 'feedback',
        ]

    def get_cohort_name(self, obj):
        return obj.cohort.name if obj.cohort else None

    def get_cohort_slug(self, obj):
        return obj.cohort.slug if obj.cohort else None


class ProjectSubmitSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectSubmission
        fields = [
            'name', 'email', 'github_id', 'project_github_url',
            'tech_stack', 'project_title', 'short_description', 'demo_video_link', 'cohort',
        ]
        extra_kwargs = {
            'email': {'required': False},
            'short_description': {'required': False},
            'demo_video_link': {'required': False},
            'cohort': {'required': False},
        }

    def validate_tech_stack(self, value):
        if not isinstance(value, list):
            raise serializers.ValidationError('tech_stack must be a list of strings.')
        cleaned = [str(t).strip() for t in value if str(t).strip()]
        if not cleaned:
            raise serializers.ValidationError('Provide at least one technology.')
        if len(cleaned) > 15:
            raise serializers.ValidationError('Maximum 15 technologies allowed.')
        return cleaned


class ProjectFeedbackCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectFeedback
        fields = ['content']
