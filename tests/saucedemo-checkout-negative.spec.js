// SauceDemo negative checkout tests — automation for TC_CHECKOUT_02 and TC_CHECKOUT_03
// Playwright (JavaScript) — written, not run yet, no results claimed.
// Run with: npx playwright test tests/saucedemo-checkout-negative.spec.js

const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();
});

test('TC_CHECKOUT_02 - empty first name shows an error', async ({ page }) => {
  await page.locator('[data-test="lastName"]').fill('Silva');
  await page.locator('[data-test="postalCode"]').fill('10115');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
});

test('TC_CHECKOUT_03 - empty postal code shows an error', async ({ page }) => {
  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Silva');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
});
