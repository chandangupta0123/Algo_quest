import { test, expect } from "@playwright/test";

test.describe("Sign Up", () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test("new account redirects to dashboard", async ({ page }) => {
    const uniqueEmail = `e2e-signup-${Date.now()}@example.com`;

    await page.goto("/signup");
    await page.getByPlaceholder("John Doe").fill("E2E Test User");
    await page.getByPlaceholder("you@example.com").fill(uniqueEmail);
    await page.getByPlaceholder("9876543210").fill("9876543210");
    await page.getByPlaceholder("At least 6 characters").fill("testpass123");
    await page.getByPlaceholder("Confirm your password").fill("testpass123");
    await page.getByRole("button", { name: /create account/i }).click();

    await expect(page).toHaveURL("/dashboard", { timeout: 15000 });
  });

  test("signing up with an existing email does not crash", async ({ page }) => {
    await page.goto("/signup");
    await page.getByPlaceholder("John Doe").fill("Existing User");
    await page.getByPlaceholder("you@example.com").fill(process.env.TEST_USER_EMAIL!);
    await page.getByPlaceholder("9876543210").fill("9876543210");
    await page.getByPlaceholder("At least 6 characters").fill("testpass123");
    await page.getByPlaceholder("Confirm your password").fill("testpass123");
    await page.getByRole("button", { name: /create account/i }).click();

    // Error surfaces as a toast, not a redirect — confirm the flow doesn't dead-end
    await expect(page.getByLabel("Dismiss notification")).toBeVisible({ timeout: 8000 });
    await expect(page).not.toHaveURL("/dashboard");
  });
});
