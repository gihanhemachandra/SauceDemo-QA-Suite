# SauceDemo checkout test cases

Five manual test cases for the SauceDemo (Swag Labs) checkout flow.
**Nothing here is a run result yet:** Actual Result / Status are blank on
purpose — they get filled in only after a real run on saucedemo.com. If the
actual result differs from the expected result, that is a bug to report.

Format: one case checks one thing.

## TC_CHECKOUT_01 — Complete checkout with valid details (positive)

- **Precondition:** Logged in as `standard_user`, 1 item in the cart, on the Cart page
- **Steps:** 1. Click Checkout 2. Enter first name, last name and postal code 3. Click Continue 4. Check the overview page 5. Click Finish
- **Test Data:** First name: John, Last name: Silva, Postal code: 10115
- **Expected Result:** Overview shows the item, item total, tax and total; after Finish, "Thank you for your order!" is shown
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CHECKOUT_02 — Checkout with empty first name (negative)

- **Precondition:** Logged in as `standard_user`, 1 item in the cart, on the Checkout: Your Information page
- **Steps:** 1. Leave first name blank 2. Enter last name and postal code 3. Click Continue
- **Test Data:** First name: (blank), Last name: Silva, Postal code: 10115
- **Expected Result:** Checkout fails; error "Error: First Name is required" is shown; user stays on the information page
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CHECKOUT_03 — Checkout with empty postal code (negative)

- **Precondition:** Logged in as `standard_user`, 1 item in the cart, on the Checkout: Your Information page
- **Steps:** 1. Enter first name and last name 2. Leave postal code blank 3. Click Continue
- **Test Data:** First name: John, Last name: Silva, Postal code: (blank)
- **Expected Result:** Checkout fails; error "Error: Postal Code is required" is shown; user stays on the information page
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CHECKOUT_04 — Cancel checkout from the overview page (positive)

- **Precondition:** Logged in as `standard_user`, 1 item in the cart, on the Checkout: Overview page
- **Steps:** 1. Click Cancel
- **Test Data:** —
- **Expected Result:** User returns to the Products page; the item is still in the cart (cart badge still shows 1)
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_CHECKOUT_05 — Back Home after completing an order (positive)

- **Precondition:** Order just completed, on the Checkout: Complete! page
- **Steps:** 1. Click Back Home
- **Test Data:** —
- **Expected Result:** Products page opens; cart is empty (no cart badge number)
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_
