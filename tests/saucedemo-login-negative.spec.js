// SauceDemo negative login tests — automation for TC_LOGIN_03 and TC_LOGIN_05
// Playwright (JavaScript) — written, not run yet, no results claimed.
// Run with: npx playwright test tests/saucedemo-login-negative.spec.js

const { test, expect } = require('@playwright/test');

test('TC_LOGIN_03 - empty username and password shows an error', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Username is required'
  );
});

test('TC_LOGIN_05 - locked-out user shows an error', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.'
  );
});
