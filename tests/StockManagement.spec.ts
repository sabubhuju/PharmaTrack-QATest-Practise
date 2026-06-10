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

test("Navigates to Stock Management",async({page})=>{
  await page.locator('text=Stock Management').click();
    await expect(page).toHaveURL(/stock/);

    await expect(page.getByRole('heading', { name: '📦 Stock Management' })).toBeVisible();
    await expect(page.getByRole('textbox', { name:/Search by/i })).toBeVisible();

    await page.getByRole('textbox', { name:/Search by/i }).click();
    await page.getByRole('textbox', { name:/Search by/i }).fill('Paracetamol');
    //await expect(page.getByRole('cell', { name: /Paracetamol/i })).toBeVisible();
});

test("User can add products",async({page})=>{

    await page.getByRole('link', { name: 'Stock Management' }).click();
    await expect(page).toHaveURL(/stock/);

  // Wait for page heading to render
    await page.getByRole('heading', { name: '📦 Stock Management' }).waitFor({ state: 'visible' });
    await expect(page.getByRole('button', { name: 'Add Product' })).toBeVisible();
    await page.getByRole('button', { name: 'Add Product' }).click();

    await page.locator('input[name="name"]').fill('Medicine');
    await expect(page.locator('input[name="name"]')).toHaveValue('Medicine');

    await page.locator('input[name="generic_name"]').fill('Supplement');
    await expect(page.locator('input[name="generic_name"]')).toHaveValue('Supplement');

    await page.locator('input[name="category"]').fill('others');
    await page.locator('input[name="unit_price"]').fill('20.0');
    await page.locator('input[name="cost_price"]').fill('22');
    await page.locator('input[name="stock_quantity"]').fill('200');
    await page.locator('input[name="reorder_level"]').fill('10');
    await page.locator('input[name="expiry_date"]').fill('2027-01-01');

    await expect(page.getByRole('button', { name: 'Add Product' })).toBeVisible();
    await page.getByRole('button', { name: 'Add Product' }).click();

    // await expect(page.getByRole('button', { name: 'Close Form' })).toBeVisible();
    // await page.getByRole('button', { name: 'Close Form' }).click();
});

test('User can edit the product details',async({page})=>{
    await page.getByRole('link', { name: 'Stock Management' }).click();
    await expect(page).toHaveURL(/stock/);

    await expect(page.getByRole('button', { name: 'Edit' }).first()).toBeVisible();
    await page.getByRole('button', { name: 'Edit' }).first().click();

    await page.locator('input[name="name"]').fill('Medicine');
    await expect(page.locator('input[name="name"]')).toHaveValue('Medicine');

    await page.locator('input[name="generic_name"]').fill('Supplement');
    await expect(page.locator('input[name="generic_name"]')).toHaveValue('Supplement');

    await page.locator('input[name="category"]').fill('others');
    await page.locator('input[name="unit_price"]').fill('15.0');
    await page.locator('input[name="cost_price"]').fill('20');
    await page.locator('input[name="stock_quantity"]').fill('200');
    await page.locator('input[name="reorder_level"]').fill('10');
    await page.locator('input[name="expiry_date"]').fill('2026-01-01');

    await expect(page.getByRole('button', { name: 'Update Product' })).toBeVisible();
    await page.getByRole('button', { name: 'Update Product' }).click();
});

test('User can delete the product',async({page})=>{
    await page.getByRole('link', { name: 'Stock Management' }).click();
    await expect(page).toHaveURL(/stock/);

    await expect(page.getByRole('button', { name: 'Delete' }).first()).toBeVisible();
    await page.getByRole('button', { name: 'Delete' }).first().click();
});




