import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // mock the login API
  await page.route("http://localhost/pharmatrack/backend/login.php", route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ status: "success", user: { id: 1, name: "Demo User", email: "demo@mail.com" } }),
    })
  );

  await page.goto("http://localhost:5173/");

  await page.getByPlaceholder('you@example.com').fill("demo@mail.com");
  await page.getByPlaceholder('•••••••').fill("Demo@123");
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForURL(/dashboard/); 
});

test("Dashboard UI testing", async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'PharmaTrack' })).toBeVisible();
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign Out' })).toBeVisible();
  await expect(page.getByRole('navigation')).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page.getByText(/Welcome back/i)).toBeVisible();

  await expect(page.locator('div').filter({ hasText: "Today's SalesRs." }).nth(4)).toBeVisible();
  await expect(page.locator('div').filter({ hasText: "Today's Transactions0" }).nth(4)).toBeVisible();
  await expect(page.locator('div').filter({ hasText: 'Total Products82' }).nth(4)).toBeVisible();
  await expect(page.locator('div').filter({ hasText: 'Total Customers11' }).nth(4)).toBeVisible();
  await expect(page.locator('div').filter({ hasText: 'Stock Alerts41' }).nth(4)).toBeVisible();
  await expect(page.locator('div').filter({ hasText: 'Critical Alerts33' }).nth(4)).toBeVisible();

  await expect(page.getByText(/Weekly Sales/i)).toBeVisible();
});