# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from . import views

urlpatterns = [
    path('/', views.wall_list, name='showcase-list'),
    path('/submit', views.submit_project, name='showcase-submit'),
    path('/my-submission', views.my_submission, name='showcase-my-submission'),
    path('/<int:pk>', views.wall_detail, name='showcase-detail'),
    path('/<int:pk>/feedback', views.add_feedback, name='showcase-feedback'),
]
