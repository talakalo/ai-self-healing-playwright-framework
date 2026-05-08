import type { Page } from "@playwright/test";
import type { LocatorActionType } from "../locator/types";
import type { FailureClassification } from "./FailureClassifier";

export type HealingMode = "off" | "suggest" | "retry" | "approve" | "auto-pr";

export type HealingStatus =
  | "healed"
  | "suggested"
  | "blocked"
  | "failed";

export interface HealingContext {
  page: Page;
  locatorKey: string;
  actionType: LocatorActionType;
  primarySelector: string;
  error: unknown;
  value?: string;
  expectedText?: string | RegExp;
}

export interface HealingResult {
  status: HealingStatus;
  locatorKey: string;
  primarySelector: string;
  healedSelector?: string;
  confidence: number;
  reason: string;
  classification: FailureClassification;
}
