import { test } from "@playwright/test";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";

const VALID_EMAIL = "tal@example.com";
const VALID_PASSWORD = "Password123!";

test.describe("Self-healing login demo", () => {
  test.skip(
    process.env.RUN_HEALING_DEMO !== "true",
    "Healing demo is skipped during normal E2E runs"
  );

  test("should recover when the login submit locator changes", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.openBrokenLocatorDemo();

    await loginPage.login(VALID_EMAIL, VALID_PASSWORD);

    await dashboardPage.expectLoaded();
  });
});
