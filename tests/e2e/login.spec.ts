import { expect, test } from "@playwright/test";

const VALID_EMAIL = "tal@example.com";
const VALID_PASSWORD = "Password123!";

test.describe("Login flow", () => {
  test("should display the login page", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("login-page")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Sign in to the QA dashboard" })).toBeVisible();
    await expect(page.getByTestId("login-email")).toBeVisible();
    await expect(page.getByTestId("login-password")).toBeVisible();
    await expect(page.getByTestId("login-submit")).toBeVisible();
  });

  test("should show an error for invalid credentials", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("login-email").fill("wrong@example.com");
    await page.getByTestId("login-password").fill("wrong-password");
    await page.getByTestId("login-submit").click();

    await expect(page.getByTestId("login-error")).toBeVisible();
    await expect(page.getByTestId("login-error")).toHaveText("Invalid email or password");
    await expect(page.getByTestId("dashboard-page")).not.toBeVisible();
  });

  test("should login successfully with valid credentials", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("login-email").fill(VALID_EMAIL);
    await page.getByTestId("login-password").fill(VALID_PASSWORD);
    await page.getByTestId("login-submit").click();

    await expect(page.getByTestId("dashboard-page")).toBeVisible();
    await expect(page.getByTestId("dashboard-title")).toHaveText("Dashboard");
    await expect(page.getByTestId("metric-total-tests")).toBeVisible();
    await expect(page.getByTestId("metric-healed-tests")).toBeVisible();
    await expect(page.getByTestId("metric-blocked-healing")).toBeVisible();
  });

  test("should logout and return to the login page", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("login-email").fill(VALID_EMAIL);
    await page.getByTestId("login-password").fill(VALID_PASSWORD);
    await page.getByTestId("login-submit").click();

    await expect(page.getByTestId("dashboard-page")).toBeVisible();

    await page.getByTestId("logout-button").click();

    await expect(page.getByTestId("login-page")).toBeVisible();
    await expect(page.getByTestId("dashboard-page")).not.toBeVisible();
  });
});
