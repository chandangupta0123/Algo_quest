# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.urls import path

from . import views

urlpatterns = [
    path('/events', views.event_list, name='ctf-events'),
    path('/leaderboard', views.global_leaderboard, name='ctf-leaderboard'),
    path('/events/<slug:slug>', views.event_detail, name='ctf-event'),
    path('/events/<slug:slug>/register', views.register, name='ctf-register'),
    path('/events/<slug:slug>/leave', views.leave, name='ctf-leave'),
    path('/events/<slug:slug>/scoreboard', views.scoreboard, name='ctf-scoreboard'),
    path('/events/<slug:slug>/stats', views.event_stats, name='ctf-stats'),
    path('/events/<slug:slug>/challenges', views.challenge_list, name='ctf-challenges'),
    path('/events/<slug:slug>/challenges/<int:challenge_id>', views.challenge_detail, name='ctf-challenge'),
    path('/events/<slug:slug>/challenges/<int:challenge_id>/submit', views.submit_flag, name='ctf-submit'),
    path('/events/<slug:slug>/challenges/<int:challenge_id>/hints/<int:hint_id>/unlock', views.unlock_hint, name='ctf-hint'),
    path('/events/<slug:slug>/challenges/<int:challenge_id>/files/<int:file_id>', views.download_file, name='ctf-file'),
]
