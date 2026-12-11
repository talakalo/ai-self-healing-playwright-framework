# Playwright Self-Healing Test Automation

[![CI](https://github.com/talakalo/ai-self-healing-playwright-framework/actions/workflows/playwright-self-healing.yml/badge.svg)](https://github.com/talakalo/ai-self-healing-playwright-framework/actions/workflows/playwright-self-healing.yml)

A Playwright and TypeScript demo for recovering from a changed locator without suppressing test failures caused by the product.

## Try the demo

Use Node.js 20 and pnpm 9.15.4. Playwright starts the local React demo app. No external website or API key is required.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm run report:healing:clear
pnpm run test:e2e:healing-demo
pnpm run report:healing:html
```

Open `reports/html/healing-dashboard.html` to see the original locator, the validated fallback, and the outcome.

## What the example shows

1. The login button's test ID changes from `login-submit` to `sign-in-submit`.
2. A wrapper classifies the locator failure, checks a fallback, and retries the action.
3. The [end-to-end demo](tests/e2e/healing-login.spec.ts) verifies that the dashboard loads. The report records the recovery.

The current implementation uses rules and validated fallback selectors. It does not use an LLM. The [classifier tests](framework/src/healing/FailureClassifier.test.ts) cover cases that must not be recovered, including assertion failures, server errors, and permission failures.

## Repository map

| Path | Purpose |
| --- | --- |
| `apps/demo-app` | Local React/Vite app with the login scenario |
| `framework/src` | Action wrapper, failure classification, selector handling, and reporting |
| `tests/e2e` | Baseline login coverage and the locator-change demo |
| `.github/workflows` | Build, type checks, unit and browser tests, and report artifacts |

Run `pnpm run test:all` for the baseline checks. Run `pnpm run test:e2e:healing-demo` separately to exercise the locator change.
