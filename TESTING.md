# AlgoQuest-LMS Unit Testing Guide

This document outlines the testing architecture, tools, workflows, and guidelines for writing and running unit and integration tests across the AlgoQuest-LMS repository.

---

## 1. Testing Frameworks & Architecture Choices

### Frontend Testing
* **Runner & Framework**: [Vitest](https://vitest.dev/)
  * Native Vite integration for sub-second test start, fast ESM module resolution, and path alias (`~/...`) support.
* **DOM Environment**: `jsdom`
* **Assertion & Component Utilities**:
  * `@testing-library/react` (v16+) & `@testing-library/user-event`
  * `@testing-library/jest-dom` for custom DOM matchers.
  * Focuses on testing observable behavior and accessibility queries (`getByRole`, `getByLabelText`, `getByText`) rather than component implementation details.
* **Coverage Provider**: `@vitest/coverage-v8`

### Backend Testing
* **Runner & Framework**: [pytest](https://docs.pytest.org/) with `pytest-django`
  * Clean fixture management, fast test discovery, and rich assertion introspection.
* **Django Integration**: `django.test.TestCase` & `rest_framework.test.APITestCase`
  * Transaction rollback isolation per test.
  * Native client for REST API endpoints and session/JWT authentication.
* **Coverage Provider**: `pytest-cov` / `coverage.py`

---

## 2. Installation

### Frontend Dependencies
From the `frontend` directory:
```bash
cd frontend
npm install
```

### Backend Dependencies
From the `backend` directory (with active Python virtual environment):
```bash
cd backend
# Windows:
.\venv\Scripts\pip install -r requirements.txt -r requirements-test.txt

# macOS/Linux:
pip install -r requirements.txt -r requirements-test.txt
```

---

## 3. Running Tests

### Frontend Test Commands
From the `frontend/` directory:

* **Run all tests once**:
  ```bash
  npm test
  ```
* **Run in watch mode (interactive development)**:
  ```bash
  npm run test:watch
  ```
* **Run tests with coverage**:
  ```bash
  npm run test:coverage
  ```
* **Run typechecking**:
  ```bash
  npm run typecheck
  ```

### Backend Test Commands
From the `backend/` directory:

* **Run all unit & integration tests**:
  ```bash
  pytest
  ```
* **Run a specific test suite file**:
  ```bash
  pytest tests/test_users_auth.py
  pytest tests/test_cohorts_curriculum.py
  pytest tests/test_enrollments_progress.py
  pytest tests/test_devices_security.py
  ```
* **Run with coverage reporting**:
  ```bash
  pytest --cov=. --cov-report=term
  ```

---

## 4. Coverage Configuration & Exclusions

### Frontend Coverage
Configured in `frontend/vitest.config.ts`:
* **Included**: All production source files in `app/**/*.{ts,tsx}`.
* **Excluded**:
  * Test files (`__tests__/**`, `*.test.ts`, `*.test.tsx`).
  * Remix/React-Router generated routes and entrypoints (`app/routes/**`, `app/root.tsx`, `app/entry.*.tsx`).
  * Third-party wrappers with external API side-effects (`app/lib/analytics.ts`, `app/lib/device.ts`).

### Backend Coverage
Configured in `backend/pytest.ini`:
* **Included**: All backend apps (`users`, `cohorts`, `curriculum`, `enrollments`, `progress`, `devices`, `security`, etc.).
* **Excluded**:
  * Virtual environment directories (`*/venv/*`).
  * Database migrations (`*/migrations/*`).
  * Test suites (`*/tests/*`).
  * Entry scripts (`manage.py`, `config/asgi.py`, `config/wsgi.py`).

---

## 5. How to Add New Tests

### Adding Frontend Component Tests
1. Create a `__tests__` directory alongside the component or in `app/components/<category>/__tests__/`.
2. Name the file `<ComponentName>.test.tsx`.
3. Wrap tests with necessary context providers if the component depends on auth, toast, theme, or routing:
   ```tsx
   import { describe, it, expect } from "vitest";
   import { render, screen } from "@testing-library/react";
   import { Button } from "~/components/ui/Button";

   describe("Button Component", () => {
     it("handles click events", async () => {
       // test observable user interactions
     });
   });
   ```

### Adding Backend Unit Tests
1. Add test classes to `backend/tests/test_<domain>.py` inheriting from `rest_framework.test.APITestCase` or `django.test.TestCase`.
2. Use `self.client.force_authenticate(user=user)` for authenticated API endpoint testing.
3. Test edge cases such as unauthenticated requests, missing payload fields, invalid tokens, and database uniqueness constraints.

---

## 6. Continuous Integration (GitHub Actions)

Unit tests are automated in `.github/workflows/ci.yml`:
* `backend-tests`: Provisions PostgreSQL, applies migrations, and executes `pytest`.
* `frontend-checks`: Validates TypeScript (`npm run typecheck`), executes `npm test`, and validates production build (`npm run build`).
* `e2e`: Runs end-to-end integration flows using Playwright after unit test jobs succeed.
