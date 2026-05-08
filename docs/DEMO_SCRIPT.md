# Self-Healing Demo Script

## Goal

Demonstrate a controlled self-healing Playwright flow where the primary locator breaks and the framework safely recovers using a validated fallback selector.

## Scenario

The test expects this primary selector:

```txt
[data-testid='login-submit']

The demo app intentionally changes it to:

[data-testid='sign-in-submit']

The visible text also changes from:

Login

to:

Sign in

The framework then validates and uses this fallback selector:

button:has-text('Sign in')
Run the baseline tests
pnpm run test:e2e

Expected:

4 passed
Run the healing demo
pnpm run report:healing:clear
pnpm run test:e2e:healing-demo
pnpm run report:healing

Expected healing event:

{
  "locatorKey": "login.submitButton",
  "oldSelector": "[data-testid='login-submit']",
  "newSelector": "button:has-text('Sign in')",
  "failureType": "LOCATOR_TIMEOUT",
  "status": "healed"
}
Safety Principle

The framework only heals locator-style failures.

It does not heal:

assertion failures
API/server failures
permission failures
business logic failures
payment failures

## Generate the HTML dashboard

```bash
pnpm run report:healing:html

Open it on macOS:

open reports/html/healing-dashboard.html

