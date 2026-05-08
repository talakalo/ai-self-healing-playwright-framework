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
