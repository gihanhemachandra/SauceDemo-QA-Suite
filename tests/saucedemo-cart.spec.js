// SauceDemo cart tests — automation for TC_CART_01 (add one item)
// Playwright (JavaScript)
// Run with: npx playwright test tests/saucedemo-cart.spec.js
// Note: written, not run yet — no results are claimed here.

const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('.title')).toHaveText('Products');
});

test('TC_CART_01 - add one item to the cart', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
