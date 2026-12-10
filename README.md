# SauceDemo-QA-Suite
[![Playwright Tests](https://github.com/gihanhemachandra/SauceDemo-QA-Suite/actions/workflows/tests.yml/badge.svg)](https://github.com/gihanhemachandra/SauceDemo-QA-Suite/actions/workflows/tests.yml)


Manual and automated testing practice on [SauceDemo](https://www.saucedemo.com/)
(Swag Labs), a demo e-commerce site made for practising testing. I am learning
software QA from scratch, and this repo is where the work lands as I learn it.

## What is in here

| Folder / file | What it is |
|---|---|
| `test-cases/login-test-cases.md` | 5 manual login test cases (TC_LOGIN_01–05): valid login, wrong password, blank fields, short password, locked-out user |
| `test-cases/checkout-test-cases.md` | 5 manual checkout test cases (TC_CHECKOUT_01–05): valid checkout, empty first name, empty postal code, cancel, Back Home |
| `test-cases/cart-test-cases.md` | 5 manual cart test cases (TC_CART_01–05): add one item, add two items, remove from Products page, remove from Cart page, Continue Shopping |
| `test-cases/inventory-test-cases.md` | 5 manual inventory test cases (TC_INV_01–05): A–Z sort, Z–A sort, price low to high, price high to low, product detail |
| `tests/saucedemo-login.spec.js` | Playwright (JavaScript) automation for TC_LOGIN_01 and TC_LOGIN_02 |
| `tests/saucedemo-cart.spec.js` | Playwright (JavaScript) automation for TC_CART_01 |
| `tests/saucedemo-checkout.spec.js` | Playwright (JavaScript) automation for TC_CHECKOUT_01 |

## Execution status — honest version

The test cases are written. They have **not been run yet**, so there are no
Pass/Fail results in this repo and no bug reports yet. `Actual Result` and
`Status` in the test-case files are blank on purpose — they get filled in only
after a real run on saucedemo.com.

## How to run the Playwright tests

```bash
npm install @playwright/test
npx playwright install chromium
npx playwright test
```

## What comes next

- Run the 20 manual cases, record the results, and file a bug report for
  anything that fails.
- Run the Playwright tests and record what actually happens.
- A Jira board for the bugs found.

## Note

Learning project. SauceDemo / Swag Labs is a demo site by Sauce Labs, not
affiliated with this repo.
