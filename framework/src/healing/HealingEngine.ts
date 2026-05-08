import { expect, type Locator, type Page } from "@playwright/test";
import type { LocatorRegistry } from "../locator/LocatorRegistry";
import { SelectorValidator } from "../locator/SelectorValidator";
import { FailureClassifier } from "./FailureClassifier";
import { HealingPolicy } from "./HealingPolicy";
import type { HealingContext, HealingResult } from "./HealingTypes";

export class HealingEngine {
  private readonly failureClassifier = new FailureClassifier();
  private readonly selectorValidator = new SelectorValidator();
  private readonly healingPolicy = new HealingPolicy();

  constructor(
    private readonly page: Page,
    private readonly locatorRegistry: LocatorRegistry
  ) {}

  async recover(context: HealingContext): Promise<HealingResult> {
    const classification = this.failureClassifier.classify(context.error);

    if (this.healingPolicy.isOff()) {
      return {
        status: "blocked",
        locatorKey: context.locatorKey,
        primarySelector: context.primarySelector,
        confidence: 0,
        reason: "Healing mode is off",
        classification
      };
    }

    if (!classification.healable) {
      return {
        status: "blocked",
        locatorKey: context.locatorKey,
        primarySelector: context.primarySelector,
        confidence: 0,
        reason: classification.reason,
        classification
      };
    }

    const fallbackSelectors = this.locatorRegistry.getFallbackSelectors(context.locatorKey);

    for (const fallbackSelector of fallbackSelectors) {
      const validation = await this.selectorValidator.validate({
        page: this.page,
        selector: fallbackSelector,
        locatorKey: context.locatorKey,
        actionType: context.actionType
      });

      if (!validation.valid) {
        continue;
      }

      if (!this.healingPolicy.canRetry()) {
        return {
          status: "suggested",
          locatorKey: context.locatorKey,
          primarySelector: context.primarySelector,
          healedSelector: fallbackSelector,
          confidence: validation.confidence,
          reason: `Valid fallback selector found but retry is disabled: ${validation.reason}`,
          classification
        };
      }

      await this.retryAction(this.page.locator(fallbackSelector), context);

      return {
        status: "healed",
        locatorKey: context.locatorKey,
        primarySelector: context.primarySelector,
        healedSelector: fallbackSelector,
        confidence: validation.confidence,
        reason: `Recovered using fallback selector: ${validation.reason}`,
        classification
      };
    }

    return {
      status: "failed",
      locatorKey: context.locatorKey,
      primarySelector: context.primarySelector,
      confidence: 0,
      reason: "No valid fallback selector found",
      classification
    };
  }

  private async retryAction(locator: Locator, context: HealingContext): Promise<void> {
    switch (context.actionType) {
      case "click":
        await locator.click();
        return;

      case "fill":
        await locator.fill(context.value ?? "");
        return;

      case "expectVisible":
        await expect(locator).toBeVisible();
        return;

      case "expectHidden":
        await expect(locator).not.toBeVisible();
        return;

      case "expectText":
        if (context.expectedText === undefined) {
          throw new Error("[HealingEngine] expectedText is required for expectText healing");
        }

        await expect(locator).toHaveText(context.expectedText);
        return;

      default:
        throw new Error(`[HealingEngine] Unsupported action type: ${context.actionType}`);
    }
  }
}
