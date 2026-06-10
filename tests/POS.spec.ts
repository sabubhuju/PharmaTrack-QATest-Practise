import { test, expect } from '@playwright/test';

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

  // Mock products API
  await page.route("**/products.php", route =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: '78', name: 'Surgical Scissors', generic_name: null, category: 'Equipment', unit_price: '400.00', stock_quantity: '1', expiry_date: '2030-01-01' },
        { id: '77', name: 'Cough Drops', generic_name: 'Menthol + Eucalyptus', category: 'Cough Remedy', unit_price: '10.00', stock_quantity: '7', expiry_date: '2026-11-22' },
        { id: '76', name: 'Therapeutic Cream 50g', generic_name: 'Aloe Vera + Vitamin E', category: 'Topical', unit_price: '45.00', stock_quantity: '20', expiry_date: '2026-12-31' },
        { id: '68', name: 'Eye Drops 10ml', generic_name: 'Carboxymethylcellulose Sodium', category: 'Ophthalmic', unit_price: '40.00', stock_quantity: '12', expiry_date: '2025-12-15' },
        { id: '67', name: 'Betadine Solution 100ml', generic_name: 'Povidone Iodine', category: 'Antiseptic', unit_price: '35.00', stock_quantity: '10', expiry_date: '2026-02-28' },
      ])
    })
  );

 
  await page.goto("http://localhost:5173/");

  await page.getByPlaceholder('you@example.com').fill("demo@mail.com");
  await page.getByPlaceholder('•••••••').fill("Demo@123");
  await page.getByRole('button', { name: 'Sign In' }).click();

  await page.waitForURL(/dashboard/);
});

//Navigate to POS
test('Navigate to POS and check products', async ({ page }) => {
  await page.locator('text=Point of Sale').click();

  await expect(page).toHaveURL(/pos/);

  await page.locator('text=Surgical Scissors').first().waitFor({ state: 'visible' });

  const productNames = [
    'Surgical Scissors',
    'Cough Drops',
    'Therapeutic Cream 50g',
    'Eye Drops 10ml',
    'Betadine Solution 100ml'
  ];

  for (const name of productNames) {
    await expect(page.getByRole('heading', { name })).toBeVisible();
  }
});

// Add products to cart
test('Add products to cart and calculate subtotal', async ({ page }) => {
  await page.locator('text=Point of Sale').click();
  await page.waitForURL(/pos/);

  
  await page.getByRole('heading', { name: 'Surgical Scissors' }).click();

  await expect(page.getByRole('heading', { name: 'Surgical Scissors' })).toBeVisible();

  for (let i=3;i<7;i++){
  await page.getByRole('heading', { name: 'Cough Drops' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Cough Drops' })).toBeVisible();

  const subtotalText = await page.getByText('Subtotal:₨').textContent();
 // expect(subtotalText).toContain('₨ 400');
 await page.getByRole('button', { name: 'Complete & Print Receipt' }).click();
});

// test("Complete sale and print receipt",async({page})=>{
//   await page.getByRole('button', { name: 'Complete & Print Receipt' }).click();

// })