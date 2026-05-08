import { expect, type Locator, type Page } from "@playwright/test";
import type { LocatorRegistry } from "../locator/LocatorRegistry";

export class HealingActions {
  constructor(
    private readonly page: Page,
    private readonly locatorRegistry: LocatorRegistry
  ) {}

  async click(locatorKey: string): Promise<void> {
    const locator = this.resolve(locatorKey);
    await locator.click();
  }

  async fill(locatorKey: string, value: string): Promise<void> {
    const locator = this.resolve(locatorKey);
    await locator.fill(value);
  }

  async expectVisible(locatorKey: string): Promise<void> {
    const locator = this.resolve(locatorKey);
    await expect(locator).toBeVisible();
  }

  async expectHidden(locatorKey: string): Promise<void> {
    const locator = this.resolve(locatorKey);
    await expect(locator).not.toBeVisible();
  }

  async expectText(locatorKey: string, expectedText: string | RegExp): Promise<void> {
    const locator = this.resolve(locatorKey);
    await expect(locator).toHaveText(expectedText);
  }

  private resolve(locatorKey: string): Locator {
    const selector = this.locatorRegistry.getPrimarySelector(locatorKey);
    return this.page.locator(selector);
  }
}
