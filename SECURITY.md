# Security Policy

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Report privately through GitHub: go to the repository's **Security** tab and
choose **Report a vulnerability** (private vulnerability reporting). Include:

- a description of the issue and its impact,
- steps to reproduce or a proof of concept,
- affected version or commit.

We aim to acknowledge reports within 5 business days and to ship a fix or
mitigation for confirmed issues as quickly as we reasonably can. Please give us
a reasonable window to fix the issue before public disclosure.

## Supported versions

Only the latest commit on `main` is supported.

## Deploying securely

This project is provided as is, under the Apache License 2.0. If you self-host it:

- Set `DEBUG=False` and a long random `SECRET_KEY` (the app refuses to start without one).
- Set `ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` to your own domains.
- Serve over HTTPS only, and use a shared cache (e.g. Redis) so rate limits apply across workers.
- Never run `create_test_user` against a production database.
- Keep dependencies updated. CI runs `npm audit` and `pip-audit` weekly.
