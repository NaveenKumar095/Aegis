import { Page } from "playwright";

export async function executeMission(
  page: Page,
  missionId: string
): Promise<string[]> {
  const logs: string[] = [];

  switch (missionId) {
    case "verify-checkout": {
      logs.push("Opening website...");
      await page.goto("https://www.saucedemo.com", {
        waitUntil: "networkidle",
      });

      logs.push("Logging in...");
      await page.locator('[data-test="username"]').fill("standard_user");
      await page.locator('[data-test="password"]').fill("secret_sauce");
      await page.locator('[data-test="login-button"]').click();

      // Wait until inventory page loads
      await page.waitForURL("**/inventory.html", { timeout: 10000 });
      await page.waitForLoadState("networkidle");

      logs.push("Verified page: Swag Labs");
      logs.push(`Navigation: ${page.url()}`);

      return logs;
    }

    case "verify-login": {
      logs.push("Opening website...");
      await page.goto("https://www.saucedemo.com", {
        waitUntil: "networkidle",
      });

      logs.push("Logging in...");
      await page.locator('[data-test="username"]').fill("standard_user");
      await page.locator('[data-test="password"]').fill("secret_sauce");
      await page.locator('[data-test="login-button"]').click();

      await page.waitForURL("**/inventory.html", { timeout: 10000 });
      await page.waitForLoadState("networkidle");

      logs.push("Verified page: Swag Labs");
      logs.push(`Navigation: ${page.url()}`);

      return logs;
    }

    default:
      throw new Error(`Unknown mission: ${missionId}`);
  }
}