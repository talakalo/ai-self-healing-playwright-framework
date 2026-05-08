import { test } from "@playwright/test";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";

const VALID_EMAIL = "tal@example.com";
const VALID_PASSWORD = "Password123!";

test.describe("Login flow", () => {
  test("should display the login page", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.expectLoaded();
  });

  test("should show an error for invalid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.open();
    await loginPage.login("wrong@example.com", "wrong-password");

    await loginPage.expectInvalidCredentialsError();
    await dashboardPage.expectNotVisible();
  });

  test("should login successfully with valid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.open();
    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);

    await dashboardPage.expectLoaded();
  });

  test("should logout and return to the login page", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.open();
    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);
    await dashboardPage.expectLoaded();

    await dashboardPage.logout();

    await loginPage.expectLoaded();
    await dashboardPage.expectNotVisible();
  });
});
