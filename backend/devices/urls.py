# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.urls import path

from . import views

urlpatterns = [
    path('/transfer-requests', views.submit_transfer_request, name='submit-transfer-request'),
    path('/transfer-requests/mine', views.my_transfer_requests, name='my-transfer-requests'),
]
