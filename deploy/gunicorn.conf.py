# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
# AlgoQuest - Gunicorn Configuration
# This file is used by the gunicorn service

import multiprocessing

# Server socket
bind = "127.0.0.1:8000"
backlog = 2048

# Worker processes
# Rule of thumb: 2-4 x CPU cores
workers = multiprocessing.cpu_count() * 2 + 1
worker_class = "sync"
worker_connections = 1000
timeout = 180
keepalive = 2

# Process naming
proc_name = "algoquest-backend"

# Server mechanics
daemon = False
pidfile = "/home/appuser/AlgoQuest-LMS/logs/gunicorn.pid"
user = None  # Run as current user
group = None
tmp_upload_dir = None

# Logging
errorlog = "/home/appuser/AlgoQuest-LMS/logs/gunicorn-error.log"
accesslog = "/home/appuser/AlgoQuest-LMS/logs/gunicorn-access.log"
loglevel = "info"
access_log_format = '%(h)s %(l)s %(u)s %(t)s "%(r)s" %(s)s %(b)s "%(f)s" "%(a)s"'

# Security
limit_request_line = 4094
limit_request_fields = 100
limit_request_field_size = 8190
