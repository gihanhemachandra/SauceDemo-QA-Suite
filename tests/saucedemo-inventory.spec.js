// SauceDemo inventory sorting tests — automation for TC_INV_03 and TC_INV_04
// Playwright (JavaScript) — written, not run yet, no results claimed.
// Run with: npx playwright test tests/saucedemo-inventory.spec.js

const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('.title')).toHaveText('Products');
});

test('TC_INV_03 - sort by price low to high puts the cheapest first', async ({ page }) => {
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  const firstPrice = await page.locator('.inventory_item_price').first().textContent();
  expect(firstPrice).toBe('$7.99');
});

test('TC_INV_04 - sort by price high to low puts the most expensive first', async ({ page }) => {
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
  const firstPrice = await page.locator('.inventory_item_price').first().textContent();
  expect(firstPrice).toBe('$49.99');
});
