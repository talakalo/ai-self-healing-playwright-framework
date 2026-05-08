import { expect, type Locator, type Page } from "@playwright/test";
import type { LocatorRegistry } from "../locator/LocatorRegistry";
import { SelectorValidator } from "../locator/SelectorValidator";
import { JsonReportWriter } from "../reporting/JsonReportWriter";
import { FailureClassifier } from "./FailureClassifier";
import { HealingPolicy } from "./HealingPolicy";
import type { HealingContext, HealingResult } from "./HealingTypes";

export class HealingEngine {
  private readonly failureClassifier = new FailureClassifier();
  private readonly selectorValidator = new SelectorValidator();
  private readonly healingPolicy = new HealingPolicy();
  private readonly reportWriter = new JsonReportWriter();

  constructor(
    private readonly page: Page,
    private readonly locatorRegistry: LocatorRegistry
  ) {}

  async recover(context: HealingContext): Promise<HealingResult> {
    const classification = this.failureClassifier.classify(context.error);

    if (this.healingPolicy.isOff()) {
      const result: HealingResult = {
        status: "blocked",
        locatorKey: context.locatorKey,
        primarySelector: context.primarySelector,
        confidence: 0,
        reason: "Healing mode is off",
        classification
      };

      this.writeReport(context, result);
      return result;
    }

    if (!classification.healable) {
      const result: HealingResult = {
        status: "blocked",
        locatorKey: context.locatorKey,
        primarySelector: context.primarySelector,
        confidence: 0,
        reason: classification.reason,
        classification
      };

      this.writeReport(context, result);
      return result;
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
        const result: HealingResult = {
          status: "suggested",
          locatorKey: context.locatorKey,
          primarySelector: context.primarySelector,
          healedSelector: fallbackSelector,
          confidence: validation.confidence,
          reason: `Valid fallback selector found but retry is disabled: ${validation.reason}`,
          classification
        };

        this.writeReport(context, result);
        return result;
      }

      await this.retryAction(this.page.locator(fallbackSelector), context);

      const result: HealingResult = {
        status: "healed",
        locatorKey: context.locatorKey,
        primarySelector: context.primarySelector,
        healedSelector: fallbackSelector,
        confidence: validation.confidence,
        reason: `Recovered using fallback selector: ${validation.reason}`,
        classification
      };

      this.writeReport(context, result);
      return result;
    }

    const result: HealingResult = {
      status: "failed",
      locatorKey: context.locatorKey,
      primarySelector: context.primarySelector,
      confidence: 0,
      reason: "No valid fallback selector found",
      classification
    };

    this.writeReport(context, result);
    return result;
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

  private writeReport(context: HealingContext, result: HealingResult): void {
    this.reportWriter.writeEvent({
      id: `heal_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      locatorKey: context.locatorKey,
      actionType: context.actionType,
      oldSelector: context.primarySelector,
      newSelector: result.healedSelector,
      failureType: result.classification.type,
      status: result.status,
      confidence: result.confidence,
      mode: this.healingPolicy.getMode(),
      reason: result.reason
    });
  }
}
