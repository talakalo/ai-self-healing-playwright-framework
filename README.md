# AI Self-Healing Playwright Framework

An AI-powered self-healing QA automation framework built with Playwright and TypeScript.

## Problem

Modern automation frameworks often break when UI locators change. This project demonstrates a safer self-healing approach that detects locator failures, validates fallback selectors, retries only when safe, and records every healing decision.

## Core Principle

Self-healing should not hide real product bugs.

The framework is designed to heal test infrastructure problems such as broken locators, not business logic failures or real application defects.

## Planned Features

- Playwright + TypeScript E2E framework
- Demo app with intentionally breakable locators
- Locator registry
- Healing action wrapper
- Failure classifier
- Selector validation
- Fallback selector recovery
- Healing event reports
- AI selector suggestion agent
- HTML dashboard
- GitHub Actions CI

## Tech Stack

- Playwright
- TypeScript
- pnpm
- React/Vite demo app
- Optional AI integration

## Project Status

Phase 0: Repository foundation
## Running the Baseline E2E Tests

```bash
pnpm run test:e2e

The baseline tests validate the demo app login flow before self-healing is introduced.

Current baseline coverage:

Login page rendering
Invalid login validation
Successful login
Logout flow

## Page Object Model

The test suite now uses a Page Object Model structure:

- `BasePage` provides shared page behavior.
- `LoginPage` owns login page locators and actions.
- `DashboardPage` owns dashboard assertions and logout behavior.

This keeps E2E tests readable and prepares the framework for the self-healing action layer.

## Self-Healing Demo

Run the normal E2E suite:

```bash
pnpm run test:e2e

Run the intentional broken-locator demo:

pnpm run report:healing:clear
pnpm run test:e2e:healing-demo
pnpm run report:healing

In the healing demo, the app intentionally changes the submit button selector from:

[data-testid='login-submit']

to:

[data-testid='sign-in-submit']

The framework detects the locator failure, validates a safe fallback selector, retries the click, completes login, and writes the healing event to reports/healing/healing-events.json.

## Healing HTML Dashboard

Generate the HTML dashboard:

```bash
pnpm run report:healing:html

Open the dashboard locally on macOS:

pnpm run report:healing:open

The dashboard summarizes:

healing attempts
healed selectors
blocked attempts
failed attempts
confidence score
old selector vs new selector
failure classification
retry mode

## CI/CD

The project includes a GitHub Actions workflow that validates the full framework:

- installs dependencies
- builds the demo app
- runs TypeScript checks
- runs unit tests
- runs baseline Playwright E2E tests
- runs the intentional broken-locator self-healing demo
- generates the healing HTML dashboard
- uploads Playwright and healing reports as CI artifacts

Workflow file:

```txt
.github/workflows/playwright-self-healing.yml

The self-healing demo runs in CI with:

RUN_HEALING_DEMO=true HEALING_MODE=retry playwright test tests/e2e/healing-login.spec.ts

