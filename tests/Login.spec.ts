import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:5173/");
});

test("Validate UI", async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'PharmaTrack' })).toBeVisible();
  await expect(page.getByText('Sign in to your account')).toBeVisible();

  await expect(page.getByPlaceholder('you@example.com')).toBeVisible();
  await expect(page.getByPlaceholder('•••••••')).toBeVisible();

  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();
  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page.getByText("Don't have an account? Sign up")).toBeVisible();
  await page.getByRole('link', { name: 'Sign up' }).click();
  await expect(page).toHaveURL(/register/);

  await page.getByRole('link', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('http://localhost:5173/');
});

test("Fill the login fields with mocked request", async ({ page }) => {
  // Mock the login request
  await page.route("http://localhost/pharmatrack/backend/login.php", (route) => {
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        status: "success",
        user: { id: 1, name: "Demo User", email: "demo@mail.com" },
      }),
    });
  });

  await page.getByPlaceholder('you@example.com').fill("demo@mail.com");
  await page.getByPlaceholder('•••••••').fill("Demo@123");

  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForURL(/dashboard/);
  await expect(page).toHaveURL(/dashboard/);
});