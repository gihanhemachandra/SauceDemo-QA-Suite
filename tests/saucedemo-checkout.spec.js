// SauceDemo checkout test — automation for TC_CHECKOUT_01 (valid checkout)
// Playwright (JavaScript)
// Run with: npx playwright test tests/saucedemo-checkout.spec.js
// Note: written, not run yet — no results are claimed here.

const { test, expect } = require('@playwright/test');

test('TC_CHECKOUT_01 - complete checkout with valid details', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('.title')).toHaveText('Products');

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('[data-test="firstName"]').fill('John');
  await page.locator('[data-test="lastName"]').fill('Silva');
  await page.locator('[data-test="postalCode"]').fill('10115');
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('.title')).toHaveText('Checkout: Overview');
  await page.locator('[data-test="finish"]').click();

  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
