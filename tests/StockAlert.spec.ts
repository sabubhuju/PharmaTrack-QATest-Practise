import {test, expect} from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // Mock login API
  await page.route("**/login.php", route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: "success",
        user: { id: 1, name: "Demo User", email: "demo@mail.com" }
      }),
    })
  );

  await page.goto("http://localhost:5173/");

  await page.getByPlaceholder('you@example.com').fill("demo@mail.com");
  await page.getByPlaceholder('•••••••').fill("Demo@123");
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForURL(/dashboard/);
});

test("Navigates to Stock Alert page",async({page})=>{
  await page.getByRole('link', { name: 'Stock Alerts' }).click();
  await expect(page).toHaveURL(/alerts/);

  await expect(page.getByRole('heading', { name: '⚠️ Stock Alerts' })).toBeVisible();
  
  await expect(page.getByRole('button', { name: 'All Alerts' })).toBeVisible();
  await page.getByRole('button', { name: 'All Alerts' }).click();

  //LOW STOCK
  await expect(page.getByRole('button', { name: 'Low Stock' })).toBeVisible();
  await page.getByRole('button', { name: 'Low Stock' }).click();
  
  await expect(page.locator('div').filter({ hasText: /EXPIRED/ })).toHaveCount(0);
  await expect(page.locator('div').filter({ hasText: /EXPIRING SOON/ })).toHaveCount(0);

  //EXPIRING SOON
  await expect(page.getByRole('button', { name: 'Expiring Soon' })).toBeVisible();
  await page.getByRole('button', { name: 'Expiring Soon' }).click();
 
  await expect(page.locator('div').filter({ hasText: /EXPIRED/ })).toHaveCount(0);
  await expect(page.locator('div').filter({ hasText: /LOW STOCK/ })).toHaveCount(0);

  //EXPIRED
  await expect(page.getByRole('button', { name: 'Expired' })).toBeVisible();
  await page.getByRole('button', { name: 'Expired' }).click();

  await expect(page.locator('div').filter({ hasText: /EXPIRING SOON/ })).toHaveCount(0);
  await expect(page.locator('div').filter({ hasText: /LOW STOCK/ })).toHaveCount(0);
  
});

