# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0

import logging

from django.conf import settings

from .client import GroqClient, NimClient
from .exceptions import AiGatewayError

logger = logging.getLogger(__name__)

_clients = {}


def _get_client(name: str, cls) -> object:
    if name not in _clients:
        _clients[name] = cls()
    return _clients[name]


def generate_completion(messages: list[dict], model: str | None = None, **kwargs) -> str:
    """Generate a chat completion.

    Tries Groq first. If every configured Groq key is unconfigured or
    exhausted (`AiGatewayError`), falls back to NVIDIA NIM — provided
    `NVIDIA_NIM_API_KEYS` is set — so a single provider's outage doesn't take
    down AI features entirely. `model`, if given, is passed through to
    whichever provider ends up serving the request; pass `None` (the
    default) to let each provider use its own configured default model.
    """
    groq_kwargs = dict(kwargs)
    groq_kwargs.setdefault("max_tokens", settings.GROQ_MAX_TOKENS)
    try:
        client = _get_client("groq", GroqClient)
        response = client.chat_completion(messages, model=model, **groq_kwargs)
        return response["choices"][0]["message"]["content"]
    except AiGatewayError as groq_error:
        if not settings.NVIDIA_NIM_API_KEYS:
            raise
        logger.warning(
            "Groq unavailable (%s); falling back to NVIDIA NIM.", groq_error
        )

    nim_kwargs = dict(kwargs)
    nim_kwargs.setdefault("max_tokens", settings.NVIDIA_NIM_MAX_TOKENS)
    client = _get_client("nim", NimClient)
    response = client.chat_completion(messages, model=model, **nim_kwargs)
    return response["choices"][0]["message"]["content"]
