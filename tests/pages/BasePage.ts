import type { Page } from "@playwright/test";
import { HealingActions } from "../../framework/src/actions/HealingActions";
import { locatorRegistry } from "../../framework/src/locator/LocatorRegistry";

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly heal: HealingActions;

  protected constructor(page: Page) {
    this.page = page;
    this.heal = new HealingActions(page, locatorRegistry);
  }

  async goto(path = "/"): Promise<void> {
    await this.page.goto(path);
  }
}
