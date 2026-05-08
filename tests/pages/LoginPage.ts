import type { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto("/");
  }

  async openBrokenLocatorDemo(): Promise<void> {
    await this.goto("/?locatorMode=broken");
  }

  async expectLoaded(): Promise<void> {
    await this.heal.expectVisible("login.page");
    await this.heal.expectVisible("login.heading");
    await this.heal.expectVisible("login.emailInput");
    await this.heal.expectVisible("login.passwordInput");
    await this.heal.expectVisible("login.submitButton");
  }

  async login(email: string, password: string): Promise<void> {
    await this.heal.fill("login.emailInput", email);
    await this.heal.fill("login.passwordInput", password);
    await this.heal.click("login.submitButton");
  }

  async expectInvalidCredentialsError(): Promise<void> {
    await this.heal.expectVisible("login.errorMessage");
    await this.heal.expectText("login.errorMessage", "Invalid email or password");
  }
}
