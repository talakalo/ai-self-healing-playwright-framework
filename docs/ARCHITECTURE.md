# Architecture

## High-Level Flow

```txt
Demo App
  ↓
Playwright Tests
  ↓
Page Objects
  ↓
Healing Actions Wrapper
  ↓
Locator Registry
  ↓
Failure Classifier
  ↓
Fallback Selector Resolver
  ↓
Selector Validator
  ↓
Retry Engine
  ↓
Healing Report