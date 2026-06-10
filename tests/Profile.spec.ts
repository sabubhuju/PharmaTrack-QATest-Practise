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
  await page.getByRole('link', { name: 'User Profile' }).click();
  await expect(page).toHaveURL(/profile/);



});
