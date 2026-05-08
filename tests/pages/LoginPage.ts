import { expect, type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  readonly loginPage: Locator;
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.loginPage = this.locator("login.page");
    this.heading = this.locator("login.heading");
    this.emailInput = this.locator("login.emailInput");
    this.passwordInput = this.locator("login.passwordInput");
    this.submitButton = this.locator("login.submitButton");
    this.errorMessage = this.locator("login.errorMessage");
  }

  async open(): Promise<void> {
    await this.goto("/");
  }

  async expectLoaded(): Promise<void> {
    await expect(this.loginPage).toBeVisible();
    await expect(this.heading).toBeVisible();
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectInvalidCredentialsError(): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText("Invalid email or password");
  }
}
