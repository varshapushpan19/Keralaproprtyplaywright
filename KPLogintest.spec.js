import { test, expect } from '@playwright/test';

test('Kerala Property Registration Test', async ({ page }) => {

  // Open page
  await page.goto('https://keralaproperty.in/member/register/');

  // Verify title
  await expect(page).toHaveTitle(
    'Real Estate Website in Kerala - Buy, Sell, Rent | Kerala Property'
  );

  // Select Builder from dropdown
  await page.getByRole('combobox').selectOption('Builder');

  // Fill form using label-based locators
  await page.fill('#utitle', 'Test User');
  await page.fill('#umail', 'testuser123@gmail.com');
await page.fill('#memberpass', 'Test@123');
await page.fill('#repass', 'Test@123');
await page.fill('#umobile', '9876543210');

  // Submit form
  await page.getByRole('button', { name: 'Create Account' }).click();

  // Screenshot
  await page.screenshot({
        path: "./Screenshot/keralaproperty_register.png",
        fullPage: true
    });
});