# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework import serializers
from .models import Enrollment


class EnrollmentSerializer(serializers.ModelSerializer):
    """Enrollment serializer with camelCase output."""

    class Meta:
        model = Enrollment
        fields = '__all__'

    def to_representation(self, instance):
        return {
            'id': str(instance.id),
            'userId': str(instance.user_id),
            'cohortId': str(instance.cohort_id),
            'cohortSlug': instance.cohort.slug,
            'paymentId': instance.payment_id,
            'orderId': instance.order_id,
            'amount': float(instance.amount),
            'status': instance.status,
            'enrolledAt': instance.enrolled_at.isoformat(),
            'expiresAt': instance.expires_at.isoformat() if instance.expires_at else None,
        }


class CreateEnrollmentSerializer(serializers.Serializer):
    """Serializer for creating enrollments."""
    cohortId = serializers.CharField()
    cohortSlug = serializers.CharField()
