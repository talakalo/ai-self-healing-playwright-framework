# AI Self-Healing Playwright Framework

![CI](https://github.com/talakalo/ai-self-healing-playwright-framework/actions/workflows/playwright-self-healing.yml/badge.svg)

A **Playwright + TypeScript** portfolio project for recovering from locator changes without hiding product failures.

The framework demonstrates how automated tests can recover from safe locator failures without hiding real product bugs.

---

## Try it in two minutes

Use Node.js 20 and pnpm 9.15.4. The Playwright configuration starts the local demo app, so this example does not need an external website or an API key.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run report:healing:clear
pnpm run test:e2e:healing-demo
pnpm run report:healing:html
```

Open `reports/html/healing-dashboard.html` to see the locator that failed, the fallback that was used, and the outcome. The current recovery mechanism uses deterministic rules and validated fallbacks. LLM-based suggestions are on the roadmap.

## Problem

Modern UI automation frameworks often fail when locators change.

Example:

```txt
[data-testid='login-submit']

changes to:

[data-testid='sign-in-submit']

Traditional automation fails immediately, even if the user flow still works.

This project introduces a controlled self-healing layer that can:

detect locator-related failures
classify whether the failure is healable
validate fallback selectors before retrying
retry only when safe
log every healing event
generate a healing dashboard
keep humans in control
Core Principle

Self-healing should not hide real bugs.

This framework is designed to heal test infrastructure problems, such as broken locators.

It does not heal:

assertion failures
API/server failures
permission failures
payment failures
business logic defects
unexpected product behavior
Architecture
Current Features
Playwright + TypeScript E2E framework
Demo React/Vite application
Page Object Model
Central locator registry
Healing action wrapper
Failure classifier
Selector quality scoring
Selector validation
Fallback selector recovery
JSON healing event report
HTML healing dashboard
GitHub Actions CI workflow
CI artifacts for Playwright and healing reports
Self-Healing Demo

The demo intentionally breaks the login submit locator.

Original selector:

[data-testid='login-submit']

Broken selector in the app:

[data-testid='sign-in-submit']

Validated fallback selector:

button:has-text('Sign in')

The framework then:

detects the failed primary selector
classifies the failure as LOCATOR_TIMEOUT
validates the fallback selector
retries the click action
completes the login flow
writes the healing event report
generates the HTML dashboard
Example Healing Event
{
  "locatorKey": "login.submitButton",
  "actionType": "click",
  "oldSelector": "[data-testid='login-submit']",
  "newSelector": "button:has-text('Sign in')",
  "failureType": "LOCATOR_TIMEOUT",
  "status": "healed",
  "confidence": 0.7,
  "mode": "retry",
  "reason": "Recovered using fallback selector: Visible text selector"
}
Tech Stack
Area	Technology
Test framework	Playwright
Language	TypeScript
Unit tests	Vitest
Demo app	React + Vite
CI/CD	GitHub Actions
Reports	JSON + HTML
Package manager	pnpm
Project Structure
ai-self-healing-playwright-framework/
├── apps/
│   └── demo-app/
├── framework/
│   └── src/
│       ├── actions/
│       ├── healing/
│       ├── locator/
│       └── reporting/
├── tests/
│   ├── e2e/
│   └── pages/
├── reports/
│   ├── healing/
│   └── html/
├── docs/
└── .github/
    └── workflows/
Installation
pnpm install
pnpm exec playwright install
Run the Demo App
pnpm run demo:start

Open:

http://localhost:5173

Demo credentials:

Email: tal@example.com
Password: Password123!
Run Tests

Run all validation:

pnpm run test:all

Run unit tests:

pnpm run test:unit

Run baseline E2E tests:

pnpm run test:e2e

Run the self-healing demo:

pnpm run report:healing:clear
pnpm run test:e2e:healing-demo
pnpm run report:healing

Generate the HTML dashboard:

pnpm run report:healing:html

Open dashboard on macOS:

open reports/html/healing-dashboard.html
Healing Modes
Mode	Behavior
off	No healing. Fail normally.
suggest	Suggest fallback but do not retry.
retry	Validate fallback and retry action.
approve	Future mode for human approval.
auto-pr	Future mode for automatic selector-fix PRs.

Current demo mode:

HEALING_MODE=retry
CI/CD

The GitHub Actions workflow validates:

dependency installation
demo app build
TypeScript typecheck
unit tests
baseline Playwright E2E tests
self-healing demo test
HTML healing dashboard generation
artifact upload

Workflow:

.github/workflows/playwright-self-healing.yml
Why This Does Not Hide Bugs

The framework only attempts recovery when the failure classifier marks the issue as healable.

Allowed examples:

locator timeout
element not found
strict mode violation
changed selector
changed visible text

Blocked examples:

failed assertion
wrong dashboard text
HTTP 500
permission error
failed payment
business rule failure

This keeps the framework safe for real QA environments.

Roadmap
V1 — Done
Playwright framework
Demo app
Locator registry
Healing wrapper
Failure classifier
Selector validator
Fallback recovery
JSON report
HTML dashboard
GitHub Actions CI
V2 — Planned
AI selector suggestion agent
AI root cause analysis
SQLite learning store
Human approval workflow
Selector fix review command
V3 — Future
Auto PR creation for selector fixes
Jira test case ingestion
AI test generation
Flaky test analytics
Coverage intelligence dashboard
Slack/Teams notification
Author

Built by Tal Akalo as a senior QA Automation / SDET portfolio project.

Focus areas:

Playwright
TypeScript
test automation architecture
CI/CD
self-healing automation
AI-assisted QA
