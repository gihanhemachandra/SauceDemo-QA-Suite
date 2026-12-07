// SauceDemo login tests — TC_LOGIN_01 (valid login) and TC_LOGIN_02 (wrong password)
// Playwright (JavaScript)
// Run with: npx playwright test tests/saucedemo-login.spec.js

const { test, expect } = require('@playwright/test');

test('TC_LOGIN_01 - login with valid username and password', async ({ page }) => {
  // 1. Open the login page
  await page.goto('https://www.saucedemo.com/');

  // 2. Type the test data
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // 3. Click Login
  await page.locator('[data-test="login-button"]').click();

  // 4. Expected result: the Products page opens
  await expect(page.locator('.title')).toHaveText('Products');
});

test('TC_LOGIN_02 - valid username, wrong password shows an error', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('wrong_pass');
  await page.locator('[data-test="login-button"]').click();

  // Expected result: stays on the login page, with this exact error
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Username and password do not match any user in this service'
  );
});
