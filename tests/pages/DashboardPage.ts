import type { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async expectLoaded(): Promise<void> {
    await this.heal.expectVisible("dashboard.page");
    await this.heal.expectText("dashboard.title", "Dashboard");
    await this.heal.expectVisible("dashboard.totalTestsMetric");
    await this.heal.expectVisible("dashboard.healedTestsMetric");
    await this.heal.expectVisible("dashboard.blockedHealingMetric");
  }

  async expectNotVisible(): Promise<void> {
    await this.heal.expectHidden("dashboard.page");
  }

  async logout(): Promise<void> {
    await this.heal.click("dashboard.logoutButton");
  }
}
