# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from . import views

urlpatterns = [
    path('/my', views.my_batches, name='my-batches'),
    path('/<int:batch_id>', views.batch_detail, name='batch-detail'),
]
