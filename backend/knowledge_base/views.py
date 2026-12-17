# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from cohorts.models import Cohort
from enrollments.models import Enrollment
from .models import KnowledgeBase
from .serializers import KnowledgeBaseSerializer


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def knowledge_base_detail(request, cohort_slug):
    cohort = get_object_or_404(Cohort, slug=cohort_slug, is_active=True)

    if not request.user.is_staff:
        enrolled = Enrollment.objects.filter(
            user=request.user,
            cohort=cohort,
            status__in=['active', 'completed'],
        ).exists()
        if not enrolled:
            return Response(
                {'error': 'You must be enrolled in this cohort to access the knowledge base.'},
                status=403,
            )

    try:
        kb = cohort.knowledge_base
    except KnowledgeBase.DoesNotExist:
        return Response({'error': 'This cohort does not have a knowledge base yet.'}, status=404)

    if not kb.is_active:
        return Response({'error': 'Knowledge base is not currently available.'}, status=404)

    return Response({'knowledgeBase': KnowledgeBaseSerializer(kb).data})
