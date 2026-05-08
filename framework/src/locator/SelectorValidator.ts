import type { Page } from "@playwright/test";
import type { LocatorActionType } from "./types";
import { SelectorScorer, type SelectorRisk } from "./SelectorScorer";

export interface SelectorValidationRequest {
  page: Page;
  selector: string;
  locatorKey: string;
  actionType?: LocatorActionType;
}

export interface SelectorValidationResult {
  selector: string;
  valid: boolean;
  confidence: number;
  reason: string;
  elementCount: number;
  qualityScore: number;
  risk: SelectorRisk;
}

export class SelectorValidator {
  private readonly scorer = new SelectorScorer();

  async validate(request: SelectorValidationRequest): Promise<SelectorValidationResult> {
    const score = this.scorer.score(request.selector);
    const locator = request.page.locator(request.selector);
    const elementCount = await locator.count();

    if (elementCount !== 1) {
      return {
        selector: request.selector,
        valid: false,
        confidence: 0,
        reason: `Selector must match exactly one element, but matched ${elementCount}`,
        elementCount,
        qualityScore: score.score,
        risk: "high"
      };
    }

    const isVisible = await locator.isVisible().catch(() => false);

    if (!isVisible && request.actionType !== "expectHidden") {
      return {
        selector: request.selector,
        valid: false,
        confidence: 0,
        reason: "Selector matched an element, but it is not visible",
        elementCount,
        qualityScore: score.score,
        risk: "high"
      };
    }

    if (request.actionType === "click" || request.actionType === "fill") {
      const isEnabled = await locator.isEnabled().catch(() => false);

      if (!isEnabled) {
        return {
          selector: request.selector,
          valid: false,
          confidence: 0,
          reason: "Selector matched an element, but it is not enabled",
          elementCount,
          qualityScore: score.score,
          risk: "high"
        };
      }
    }

    if (request.actionType === "fill") {
      const canBeFilled = await locator
        .evaluate((element) => {
          const tagName = element.tagName.toLowerCase();
          const isInput = tagName === "input";
          const isTextarea = tagName === "textarea";
          const isContentEditable = (element as HTMLElement).isContentEditable;

          return isInput || isTextarea || isContentEditable;
        })
        .catch(() => false);

      if (!canBeFilled) {
        return {
          selector: request.selector,
          valid: false,
          confidence: 0,
          reason: "Selector matched an element that cannot be filled",
          elementCount,
          qualityScore: score.score,
          risk: "high"
        };
      }
    }

    const confidence = Math.min(0.98, Math.max(0.6, score.score / 100));

    return {
      selector: request.selector,
      valid: true,
      confidence,
      reason: score.reason,
      elementCount,
      qualityScore: score.score,
      risk: score.risk
    };
  }
}
