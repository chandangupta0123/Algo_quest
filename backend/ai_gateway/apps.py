# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.apps import AppConfig
from django.core.checks import Error, Warning, register


class AiGatewayConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'ai_gateway'

    def ready(self):
        register(check_ai_provider_keys_configured)


def check_ai_provider_keys_configured(app_configs, **kwargs):
    """Fail loudly at deploy/startup time (manage.py check/migrate) instead of
    letting every AI request 503 silently in production because no provider's
    API keys were ever set on the server.

    Groq is primary and NVIDIA NIM is the fallback (see
    ai_gateway.services.generate_completion), so this only hard-errors when
    *neither* is configured; having just one is a (soft) warning, since the
    other exists precisely to cover for it."""
    from django.conf import settings

    if settings.DEBUG:
        return []

    has_nim = bool(settings.NVIDIA_NIM_API_KEYS)
    has_groq = bool(settings.GROQ_API_KEYS)

    if not has_nim and not has_groq:
        return [
            Error(
                "No AI provider is configured: both NVIDIA_NIM_API_KEYS and "
                "GROQ_API_KEYS are unset. Every AI feature (flashcards, quiz "
                "generation) will fail at request time instead of at startup.",
                hint=(
                    "Set at least one of NVIDIA_NIM_API_KEYS / GROQ_API_KEYS in "
                    "the production environment file (see "
                    "deploy/.env.backend.example) and restart gunicorn."
                ),
                id='ai_gateway.E001',
            )
        ]

    if not has_nim:
        return [
            Warning(
                "NVIDIA_NIM_API_KEYS is unset — there is no fallback provider if "
                "every Groq key fails or gets exhausted.",
                hint="Set NVIDIA_NIM_API_KEYS in the production environment file to enable the fallback.",
                id='ai_gateway.W001',
            )
        ]

    if not has_groq:
        return [
            Warning(
                "GROQ_API_KEYS is unset — AI features are running on the "
                "NVIDIA NIM fallback only, with no primary provider.",
                hint="Set GROQ_API_KEYS in the production environment file.",
                id='ai_gateway.W002',
            )
        ]

    return []
