# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from . import views

urlpatterns = [
    path('', views.admin_batches_list, name='admin-batches-list'),
    path('/<int:batch_id>/students', views.admin_batch_students, name='admin-batch-students'),
    path('/<int:batch_id>/assign', views.admin_assign_student, name='admin-assign-student'),
    path('/<int:batch_id>/students/<int:user_id>', views.admin_remove_student, name='admin-remove-student'),
]
