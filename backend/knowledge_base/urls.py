# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from . import views

urlpatterns = [
    path('/<str:cohort_slug>', views.knowledge_base_detail, name='knowledge-base-detail'),
]
