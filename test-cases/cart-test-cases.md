# SauceDemo cart test cases

Five manual test cases for the SauceDemo (Swag Labs) cart.
**Nothing here is a run result yet:** Actual Result / Status are blank on
purpose — they get filled in only after a real run on saucedemo.com. If the
actual result differs from the expected result, that is a bug to report.

Format: one case checks one thing.

## TC_CART_01 — Add one item to the cart (positive)

- **Precondition:** Logged in as `standard_user`, on the Products page, cart is empty
- **Steps:** 1. Click Add to cart for Sauce Labs Backpack
- **Test Data:** Sauce Labs Backpack
- **Expected Result:** Button changes to Remove; cart badge shows 1
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CART_02 — Add two different items to the cart (positive)

- **Precondition:** Logged in as `standard_user`, on the Products page, cart is empty
- **Steps:** 1. Click Add to cart for Sauce Labs Backpack 2. Click Add to cart for Sauce Labs Bike Light 3. Click the cart icon
- **Test Data:** Sauce Labs Backpack, Sauce Labs Bike Light
- **Expected Result:** Cart badge shows 2; Cart page lists both items with correct names and prices
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CART_03 — Remove an item from the Products page (positive)

- **Precondition:** Logged in as `standard_user`, Sauce Labs Backpack is in the cart (badge shows 1)
- **Steps:** 1. Click Remove for Sauce Labs Backpack
- **Test Data:** Sauce Labs Backpack
- **Expected Result:** Button changes back to Add to cart; cart badge disappears
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CART_04 — Remove an item from the Cart page (positive)

- **Precondition:** Logged in as `standard_user`, Sauce Labs Backpack is in the cart, on the Cart page
- **Steps:** 1. Click Remove for Sauce Labs Backpack
- **Test Data:** Sauce Labs Backpack
- **Expected Result:** Item is removed from the Cart page; cart badge disappears
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CART_05 — Continue Shopping returns to the Products page (positive)

- **Precondition:** Logged in as `standard_user`, 1 item in the cart, on the Cart page
- **Steps:** 1. Click Continue Shopping
- **Test Data:** —
- **Expected Result:** Products page opens; cart badge still shows 1 (cart is not cleared)
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_
