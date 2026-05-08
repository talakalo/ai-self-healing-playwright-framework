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

    this.dashboardPage = page.getByTestId("dashboard-page");
    this.title = page.getByTestId("dashboard-title");
    this.totalTestsMetric = page.getByTestId("metric-total-tests");
    this.healedTestsMetric = page.getByTestId("metric-healed-tests");
    this.blockedHealingMetric = page.getByTestId("metric-blocked-healing");
    this.logoutButton = page.getByTestId("logout-button");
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
