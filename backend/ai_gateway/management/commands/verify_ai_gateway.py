# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0

from collections import Counter

from django.core.management.base import BaseCommand, CommandError

from ai_gateway.client import GroqClient, NimClient
from ai_gateway.exceptions import AiGatewayError
from ai_gateway.key_pool import get_groq_pool, get_pool

_PROVIDERS = {
    'nim': (get_pool, NimClient),
    'groq': (get_groq_pool, GroqClient),
}


class Command(BaseCommand):
    help = "Smoke-test an AI provider's round-robin key pool with real API calls."

    def add_arguments(self, parser):
        parser.add_argument('--count', type=int, default=10, help='Number of calls to make.')
        parser.add_argument('--model', type=str, default=None, help='Override the provider default model.')
        parser.add_argument(
            '--provider', type=str, default='groq', choices=sorted(_PROVIDERS),
            help='Which provider to test (default: groq).',
        )

    def handle(self, *args, **options):
        get_pool_fn, client_cls = _PROVIDERS[options['provider']]

        try:
            pool = get_pool_fn()
        except AiGatewayError as exc:
            raise CommandError(str(exc)) from exc

        self.stdout.write(f"{options['provider']} pool has {pool.size} key(s) configured.\n")

        client = client_cls(pool=pool)
        usage = Counter()
        failures = 0

        for i in range(options['count']):
            try:
                _result, fingerprint = client.chat_completion_with_key(
                    messages=[{"role": "user", "content": "Reply with the single word: pong"}],
                    model=options['model'],
                    max_tokens=5,
                )
                usage[fingerprint] += 1
                self.stdout.write(self.style.SUCCESS(f"[{i + 1}] ok   (key {fingerprint})"))
            except AiGatewayError as exc:
                failures += 1
                self.stdout.write(self.style.ERROR(f"[{i + 1}] failed: {exc}"))

        self.stdout.write("\nRequests per key:")
        for fingerprint, count in usage.most_common():
            self.stdout.write(f"  {fingerprint}: {count}")

        succeeded = options['count'] - failures
        self.stdout.write(f"\n{succeeded}/{options['count']} succeeded.")
        if usage and len(usage) < pool.size and succeeded >= pool.size:
            self.stdout.write(self.style.WARNING(
                "Fewer distinct keys were used than are configured — "
                "increase --count or check for early cooldowns."
            ))
