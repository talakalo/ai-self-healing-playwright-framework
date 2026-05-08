import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  readonly dashboardPage: Locator;
  readonly title: Locator;
  readonly totalTestsMetric: Locator;
  readonly healedTestsMetric: Locator;
  readonly blockedHealingMetric: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.dashboardPage = this.locator("dashboard.page");
    this.title = this.locator("dashboard.title");
    this.totalTestsMetric = this.locator("dashboard.totalTestsMetric");
    this.healedTestsMetric = this.locator("dashboard.healedTestsMetric");
    this.blockedHealingMetric = this.locator("dashboard.blockedHealingMetric");
    this.logoutButton = this.locator("dashboard.logoutButton");
  }

  async expectLoaded(): Promise<void> {
    await expect(this.dashboardPage).toBeVisible();
    await expect(this.title).toHaveText("Dashboard");
    await expect(this.totalTestsMetric).toBeVisible();
    await expect(this.healedTestsMetric).toBeVisible();
    await expect(this.blockedHealingMetric).toBeVisible();
  }

  async expectNotVisible(): Promise<void> {
    await expect(this.dashboardPage).not.toBeVisible();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
