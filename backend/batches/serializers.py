# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework import serializers
from .models import Batch, BatchEnrollment


class MyBatchSerializer(serializers.ModelSerializer):
    """Used for GET /api/batches/my — includes enrolledAt from the enrollment record."""

    class Meta:
        model = BatchEnrollment
        fields = '__all__'

    def to_representation(self, instance):
        batch = instance.batch
        return {
            'id': batch.id,
            'name': batch.name,
            'cohort': {
                'id': str(batch.cohort_id),
                'name': batch.cohort.name,
                'slug': batch.cohort.slug,
            },
            'startDate': batch.start_date.isoformat() if batch.start_date else None,
            'endDate': batch.end_date.isoformat() if batch.end_date else None,
            'isActive': batch.is_active,
            'enrolledAt': instance.enrolled_at.isoformat(),
        }


class BatchSerializer(serializers.ModelSerializer):
    """Used for GET /api/batches/<id> — batch detail for an enrolled user."""

    class Meta:
        model = Batch
        fields = '__all__'

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'name': instance.name,
            'description': instance.description,
            'cohort': {
                'id': str(instance.cohort_id),
                'name': instance.cohort.name,
                'slug': instance.cohort.slug,
            },
            'startDate': instance.start_date.isoformat() if instance.start_date else None,
            'endDate': instance.end_date.isoformat() if instance.end_date else None,
            'isActive': instance.is_active,
        }


class AdminBatchSerializer(serializers.ModelSerializer):
    """Used for admin batch listing — includes student count."""

    class Meta:
        model = Batch
        fields = '__all__'

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'name': instance.name,
            'description': instance.description,
            'cohort': {
                'id': str(instance.cohort_id),
                'name': instance.cohort.name,
                'slug': instance.cohort.slug,
            },
            'startDate': instance.start_date.isoformat() if instance.start_date else None,
            'endDate': instance.end_date.isoformat() if instance.end_date else None,
            'isActive': instance.is_active,
            'studentCount': instance.enrollments.count(),
            'createdAt': instance.created_at.isoformat(),
        }


class BatchEnrollmentDetailSerializer(serializers.ModelSerializer):
    """Used for admin student listing and assign responses."""

    class Meta:
        model = BatchEnrollment
        fields = '__all__'

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'userId': str(instance.user_id),
            'userEmail': instance.user.email,
            'userName': instance.user.get_full_name() or instance.user.email,
            'batchId': instance.batch_id,
            'batchName': instance.batch.name,
            'cohortName': instance.batch.cohort.name,
            'enrolledAt': instance.enrolled_at.isoformat(),
            'assignedBy': instance.assigned_by.email if instance.assigned_by else None,
            'notes': instance.notes,
        }
