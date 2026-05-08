import type { Locator, Page } from "@playwright/test";
import { locatorRegistry } from "../../framework/src/locator/LocatorRegistry";

export abstract class BasePage {
  protected readonly page: Page;

  protected constructor(page: Page) {
    this.page = page;
  }

  async goto(path = "/"): Promise<void> {
    await this.page.goto(path);
  }

  protected locator(locatorKey: string): Locator {
    const selector = locatorRegistry.getPrimarySelector(locatorKey);
    return this.page.locator(selector);
  }
}
