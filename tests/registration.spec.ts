import {test, expect} from '@playwright/test';


test.describe('Registration page',()=>{

    test('Continue button enables only after checkbox is checked', async ({page})=>{
        await page.goto('https://theauthorizedpartner.com/register');

        const checkbox = page.getByRole('checkbox', { name: /I agree to the Terms/i });
        const continueButton = page.getByRole('button', { name: /Continue/i });

        await continueButton.click();

        await checkbox.click();
        await continueButton.click();

        await expect(page).toHaveURL(/step=setup/);
    });

    test('Setting up for user registration',async ({page})=>{

        await page.goto('https://theauthorizedpartner.com/register?step=setup');

        await expect(page.getByText('Set up your Account')).toBeVisible();

        await expect(page.getByRole('heading', { name: 'Provide your personal details.' })).toBeVisible();
    });

    test('Fillup the personal details',async({page})=>{
        await page.goto('https://theauthorizedpartner.com/register?step=setup');

        await page.getByRole('textbox', { name: 'First Name' }).fill('Sabu');
        await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Sabu');

        await page.getByRole('textbox', { name: 'Last Name' }).fill('Bhuju');
        await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue('Bhuju');

        await page.getByRole('textbox', { name: 'Email Address' }).fill('sabbubhuju1@gmail.com');
        await expect(page.getByRole('textbox', { name: 'Email Address' })).toHaveValue('sabbubhuju1@gmail.com');

        await page.getByRole('textbox', { name: 'Phone Number' }).fill('9861313277');
        await expect(page.getByRole('textbox', { name: 'Phone Number' })).toHaveValue('9861313277');

        const passwordField = page.locator('input[name="password"]');
        const confirmPasswordField = page.locator('input[name="confirmPassword"]');

        await passwordField.fill('Test@123');
        await confirmPasswordField.fill('Test@123');

        const passwordValue = await passwordField.inputValue();
        const confirmPasswordValue = await confirmPasswordField.inputValue();

        expect(confirmPasswordValue).toBe(passwordValue);

        const nextBtn = page.getByRole('button', { name: 'Next' });
        await nextBtn.click();
    });  

    // test('Agency Information',async ({page})=>{
    //     await page.goto('https://theauthorizedpartner.com/register?step=details');
    // })

});