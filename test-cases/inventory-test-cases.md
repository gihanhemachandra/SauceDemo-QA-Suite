# SauceDemo inventory / products test cases

Five manual test cases for the SauceDemo (Swag Labs) Products page sorting
and product detail view.
**Nothing here is a run result yet:** Actual Result / Status are blank on
purpose — they get filled in only after a real run on saucedemo.com. If the
actual result differs from the expected result, that is a bug to report.

Format: one case checks one thing.

## TC_INV_01 — Products are sorted by name A to Z by default (positive)

- **Precondition:** Logged in as `standard_user`, on the Products page
- **Steps:** 1. Check the sort dropdown value 2. Read the product names top to bottom
- **Test Data:** —
- **Expected Result:** Sort shows "Name (A to Z)"; products are listed in A–Z order, starting with Sauce Labs Backpack
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_INV_02 — Sort products by name Z to A (positive)

- **Precondition:** Logged in as `standard_user`, on the Products page
- **Steps:** 1. Select "Name (Z to A)" from the sort dropdown 2. Read the product names top to bottom
- **Test Data:** —
- **Expected Result:** Products are listed in Z–A order, starting with Test.allTheThings() T-Shirt (Red)
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_INV_03 — Sort products by price low to high (positive)

- **Precondition:** Logged in as `standard_user`, on the Products page
- **Steps:** 1. Select "Price (low to high)" from the sort dropdown 2. Read the prices top to bottom
- **Test Data:** —
- **Expected Result:** Cheapest product is first ($7.99, Sauce Labs Onesie) and prices increase down the list
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_INV_04 — Sort products by price high to low (positive)

- **Precondition:** Logged in as `standard_user`, on the Products page
- **Steps:** 1. Select "Price (high to low)" from the sort dropdown 2. Read the prices top to bottom
- **Test Data:** —
- **Expected Result:** Most expensive product is first ($49.99, Sauce Labs Fleece Jacket) and prices decrease down the list
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_INV_05 — Open a product detail page and go back (positive)

- **Precondition:** Logged in as `standard_user`, on the Products page
- **Steps:** 1. Click the Sauce Labs Backpack name 2. Check the detail page 3. Click Back to products
- **Test Data:** Sauce Labs Backpack
- **Expected Result:** Detail page shows the same name, description and price ($29.99) as the list; Back to products returns to the Products page
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_
