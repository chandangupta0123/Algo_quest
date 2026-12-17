import { test, expect } from "@playwright/test";

test.describe("Home / Landing page - Logged out", () => {
  // Home page tests don't need auth
  test.use({ storageState: { cookies: [], origins: [] } });

  test("loads without errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    await page.goto("/");
    await expect(page).toHaveTitle(/AlgoUniversity|AlgoElevate|AlgoQuest/i);
    expect(errors).toHaveLength(0);
  });

  test("CTA button is visible and clickable", async ({ page }) => {
    await page.goto("/");
    // CTA text is dynamic from DB (e.g. "Explore Cohorts - Limited Seats")
    const cta = page.getByRole("link", { name: /explore|cohort|enroll|join|get started|apply/i }).first();
    await expect(cta).toBeVisible({ timeout: 8000 });
  });

  test("signin link navigates to signin page", async ({ page }) => {
    await page.goto("/");
    const loginBtn = page.getByRole("link", { name: /log\s*in|sign\s*in/i }).first();
    await expect(loginBtn).toBeVisible({ timeout: 8000 });
    await loginBtn.click();
    await expect(page).toHaveURL(/signin/);
  });

  test("FAQ page loads", async ({ page }) => {
    await page.goto("/faq");
    await expect(page).toHaveTitle(/FAQ|AlgoUniversity/i);
    await expect(page.locator("h1, h2").first()).toBeVisible();
  });

  test("showcase page loads", async ({ page }) => {
    await page.goto("/showcase");
    await expect(page).not.toHaveURL(/error/);
    await expect(page.locator("body")).not.toBeEmpty();
  });
});

test.describe("Home / Landing page - Logged in", () => {
  test("displays profile dropdown and hides login button", async ({ page }) => {
    await page.goto("/");
    // Login button should NOT be visible when authenticated
    await expect(page.getByRole("link", { name: /log\s*in|sign\s*in/i })).not.toBeVisible();

    // User menu trigger button should be visible (aria-label: "User menu for <Name>")
    const userMenuButton = page.getByRole("button", { name: /user menu/i });
    await expect(userMenuButton).toBeVisible({ timeout: 8000 });

    // Clicking the user menu should reveal dropdown navigation options
    await userMenuButton.click();
    await expect(page.getByRole("menu")).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /dashboard/i })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /showcase/i })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /profile/i })).toBeVisible();
    await expect(page.getByRole("menuitem", { name: /sign out/i })).toBeVisible();
  });
});

