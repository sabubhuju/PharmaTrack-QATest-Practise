import { test, expect } from '@playwright/test';

test.describe('navigation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://theauthorizedpartner.com/');
  });

  test('has title', async ({ page }) => {
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'logo' })
    ).toBeVisible();

    await expect(
      page.getByRole('heading', { name: 'Empowering Agents to Bridge' })
    ).toBeVisible();
  });

  test('navigates to About Us Page', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'About Us' }).click();

    await expect(page).toHaveURL(/about-us/);
  });

  test('redirects to register page', async ({page})=>{
    await page.locator('button').filter({ hasText: /^Join Us Now$/ }).click();

    await expect(page).toHaveURL(/register/);
  })

});