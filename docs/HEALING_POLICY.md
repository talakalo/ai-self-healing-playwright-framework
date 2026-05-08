# Healing Policy

## Purpose

The self-healing layer is designed to recover from safe locator-related failures without hiding real application bugs.

## Allowed Healing Scenarios

The framework may attempt healing for:

- locator timeout
- element not found
- selector changed
- strict mode violation
- element detached
- changed visible button text

## Blocked Healing Scenarios

The framework must not heal:

- assertion failures
- wrong business values
- API/server failures
- permission failures
- payment failures
- unexpected navigation
- data corruption
- business logic defects

## Validation Rules

A fallback selector must pass validation before retry:

1. Match exactly one element.
2. Element must be visible unless validating hidden state.
3. Element must be enabled for click/fill actions.
4. Fill actions must target an input, textarea, or content-editable element.
5. Selector quality score must be acceptable.
6. The original assertion must still run after recovery.

## Human Control

The framework supports controlled behavior through healing modes:

```txt
off
suggest
retry
approve
auto-pr

The recommended production mode is:

HEALING_MODE=suggest

The recommended demo mode is:

HEALING_MODE=retry
Design Principle

AI and fallback selectors may suggest recovery options.

The framework must validate.

The human or CI policy must approve.
