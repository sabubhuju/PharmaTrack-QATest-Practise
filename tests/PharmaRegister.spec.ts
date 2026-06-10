import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto("http://localhost:5173/");
});

test("Page has a title and signup link", async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'PharmaTrack' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sign up' })).toBeVisible();
});

test("Navigates to register page", async ({ page }) => {
  await page.getByRole('link', { name: 'Sign up' }).click();
  await expect(page).toHaveURL(/register/);
});

test("Fill up the registration form and submit", async ({ page }) => {
  await page.getByRole('link', { name: 'Sign up' }).click();
  await expect(page).toHaveURL(/register/);

  const fullname = page.getByRole('textbox', { name: 'Full Name' })
  await fullname.waitFor({ state: 'visible', timeout: 5000 });
  await fullname.fill("Demo User");
  await expect(fullname).toHaveValue("Demo User");

  const emailInput = page.getByRole('textbox', { name: 'you@example.com' })
  await emailInput.waitFor({ state: 'visible', timeout: 5000 });
  await emailInput.fill("demo@mail.com");
  await expect(emailInput).toHaveValue("demo@mail.com");

  const passwordInput = page.getByRole('textbox', { name: '••••••' })
  await passwordInput.waitFor({ state: 'visible', timeout: 5000 });
  await passwordInput.fill("Demo@123");
  await expect(passwordInput).toHaveValue("Demo@123");

  const roleSelect = page.getByRole('combobox')
  await roleSelect.waitFor({ state: 'visible', timeout: 5000 });
  await roleSelect.selectOption('admin');
  await expect(roleSelect).toHaveValue('admin');

  const signupBtn = page.getByRole('button', { name: 'Sign Up' })
  await signupBtn.waitFor({ state: 'visible', timeout: 5000 });
  await signupBtn.click();

  await page.getByRole('link', { name: 'Sign in' }).click();
  await expect(page).toHaveURL('http://localhost:5173');

  //await expect(page.getByText('Registered successfully!')).toBeVisible();
});

