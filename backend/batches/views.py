# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from django.contrib.auth import get_user_model

from analytics import events, track

from .models import Batch, BatchEnrollment
from .serializers import (
    MyBatchSerializer,
    BatchSerializer,
    AdminBatchSerializer,
    BatchEnrollmentDetailSerializer,
)

User = get_user_model()


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_batches(request):
    """GET /api/batches/my — returns all batches the current user is enrolled in."""
    enrollments = BatchEnrollment.objects.filter(
        user=request.user
    ).select_related('batch', 'batch__cohort')
    return Response(MyBatchSerializer(enrollments, many=True).data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def batch_detail(request, batch_id):
    """GET /api/batches/<id> — returns batch detail if the current user is enrolled."""
    try:
        enrollment = BatchEnrollment.objects.select_related(
            'batch', 'batch__cohort'
        ).get(user=request.user, batch_id=batch_id)
    except BatchEnrollment.DoesNotExist:
        return Response({'error': 'Not enrolled in this batch'}, status=status.HTTP_403_FORBIDDEN)

    return Response(BatchSerializer(enrollment.batch).data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_batches_list(request):
    """GET /api/admin/batches — list all batches with student counts, filterable by cohort slug."""
    cohort_slug = request.query_params.get('cohort')
    batches = Batch.objects.select_related('cohort').prefetch_related('enrollments')
    if cohort_slug:
        batches = batches.filter(cohort__slug=cohort_slug)
    return Response(AdminBatchSerializer(batches, many=True).data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_batch_students(request, batch_id):
    """GET /api/admin/batches/<id>/students — list all students enrolled in a batch."""
    try:
        batch = Batch.objects.get(id=batch_id)
    except Batch.DoesNotExist:
        return Response({'error': 'Batch not found'}, status=status.HTTP_404_NOT_FOUND)

    enrollments = BatchEnrollment.objects.filter(
        batch=batch
    ).select_related('user', 'batch', 'batch__cohort', 'assigned_by')
    return Response(BatchEnrollmentDetailSerializer(enrollments, many=True).data)


@api_view(['POST'])
@permission_classes([IsAdminUser])
def admin_assign_student(request, batch_id):
    """POST /api/admin/batches/<id>/assign — assign a student to a batch by email."""
    try:
        batch = Batch.objects.select_related('cohort').get(id=batch_id)
    except Batch.DoesNotExist:
        return Response({'error': 'Batch not found'}, status=status.HTTP_404_NOT_FOUND)

    email = request.data.get('email', '').strip()
    notes = request.data.get('notes', '')

    if not email:
        return Response({'error': 'email is required'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response(
            {'error': f'User with email {email} not found'},
            status=status.HTTP_404_NOT_FOUND
        )

    if BatchEnrollment.objects.filter(user=user, batch=batch).exists():
        return Response(
            {'error': 'User is already enrolled in this batch'},
            status=status.HTTP_400_BAD_REQUEST
        )

    enrollment = BatchEnrollment.objects.create(
        user=user,
        batch=batch,
        assigned_by=request.user,
        notes=notes,
    )
    track(events.BATCH_STUDENT_ASSIGNED, user=user, request=request, properties={'batch_id': batch.id, 'cohort_slug': batch.cohort.slug, 'assigned_by': request.user.pk})
    return Response(
        BatchEnrollmentDetailSerializer(enrollment).data,
        status=status.HTTP_201_CREATED
    )


@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def admin_remove_student(request, batch_id, user_id):
    """DELETE /api/admin/batches/<id>/students/<user_id> — remove a student from a batch."""
    try:
        enrollment = BatchEnrollment.objects.get(batch_id=batch_id, user_id=user_id)
    except BatchEnrollment.DoesNotExist:
        return Response({'error': 'Enrollment not found'}, status=status.HTTP_404_NOT_FOUND)

    enrollment.delete()
    track(events.BATCH_STUDENT_REMOVED, distinct_id=str(user_id), request=request, properties={'batch_id': batch_id, 'removed_by': request.user.pk})
    return Response(status=status.HTTP_204_NO_CONTENT)
