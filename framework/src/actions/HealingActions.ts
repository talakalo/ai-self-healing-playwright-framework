import { expect, type Locator, type Page } from "@playwright/test";
import { HealingEngine } from "../healing/HealingEngine";
import type { LocatorRegistry } from "../locator/LocatorRegistry";
import type { LocatorActionType } from "../locator/types";

const DEFAULT_PRIMARY_ACTION_TIMEOUT_MS = 3_000;

export class HealingActions {
  private readonly healingEngine: HealingEngine;
  private readonly primaryActionTimeoutMs: number;

  constructor(
    private readonly page: Page,
    private readonly locatorRegistry: LocatorRegistry
  ) {
    this.healingEngine = new HealingEngine(page, locatorRegistry);
    this.primaryActionTimeoutMs = Number(
      process.env.PRIMARY_ACTION_TIMEOUT_MS ?? DEFAULT_PRIMARY_ACTION_TIMEOUT_MS
    );
  }

  async click(locatorKey: string): Promise<void> {
    await this.execute(locatorKey, "click", async (locator) => {
      await locator.click({ timeout: this.primaryActionTimeoutMs });
    });
  }

  async fill(locatorKey: string, value: string): Promise<void> {
    await this.execute(
      locatorKey,
      "fill",
      async (locator) => {
        await locator.fill(value, { timeout: this.primaryActionTimeoutMs });
      },
      value
    );
  }

  async expectVisible(locatorKey: string): Promise<void> {
    await this.execute(locatorKey, "expectVisible", async (locator) => {
      await expect(locator).toBeVisible({ timeout: this.primaryActionTimeoutMs });
    });
  }

  async expectHidden(locatorKey: string): Promise<void> {
    await this.execute(locatorKey, "expectHidden", async (locator) => {
      await expect(locator).not.toBeVisible({ timeout: this.primaryActionTimeoutMs });
    });
  }

  async expectText(locatorKey: string, expectedText: string | RegExp): Promise<void> {
    await this.execute(
      locatorKey,
      "expectText",
      async (locator) => {
        await expect(locator).toHaveText(expectedText, { timeout: this.primaryActionTimeoutMs });
      },
      undefined,
      expectedText
    );
  }

  private async execute(
    locatorKey: string,
    actionType: LocatorActionType,
    action: (locator: Locator) => Promise<void>,
    value?: string,
    expectedText?: string | RegExp
  ): Promise<void> {
    const primarySelector = this.locatorRegistry.getPrimarySelector(locatorKey);
    const locator = this.page.locator(primarySelector);

    try {
      await action(locator);
    } catch (error) {
      const result = await this.healingEngine.recover({
        page: this.page,
        locatorKey,
        actionType,
        primarySelector,
        error,
        value,
        expectedText
      });

      if (result.status === "healed") {
        return;
      }

      throw error;
    }
  }
}
