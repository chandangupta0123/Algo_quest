# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from . import views
from progress import views as progress_views

urlpatterns = [
    path('', views.cohorts_list, name='cohorts-list'),
    path('/<slug:slug>', views.cohort_detail, name='cohort-detail'),
    path('/<slug:slug>/leaderboard', progress_views.cohort_leaderboard, name='cohort-leaderboard'),
]
