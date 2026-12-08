# SauceDemo menu and logout test cases

Five manual test cases for the SauceDemo (Swag Labs) side menu.
**Nothing here is a run result yet:** Actual Result / Status are blank on
purpose — they get filled in only after a real run on saucedemo.com.

## TC_MENU_01 — Open and close the side menu (positive)
- **Precondition:** Logged in as `standard_user`, on the Products page
- **Steps:** 1. Click the burger menu (☰) 2. Check the menu opens 3. Click the X
- **Expected Result:** Menu shows All Items, About, Logout and Reset App State; X closes it
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_MENU_02 — Logout returns to the login page (positive)
- **Precondition:** Logged in as `standard_user`
- **Steps:** 1. Open the menu 2. Click Logout
- **Expected Result:** Login page opens; username and password fields are empty
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_MENU_03 — Back button after logout does not reopen the shop (negative)
- **Precondition:** Just logged out, on the login page
- **Steps:** 1. Click the browser Back button
- **Expected Result:** User does NOT get back into the Products page without logging in again; an error / login page is shown
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_MENU_04 — Reset App State clears the cart (positive)
- **Precondition:** Logged in, 1 item in the cart (badge shows 1)
- **Steps:** 1. Open the menu 2. Click Reset App State
- **Expected Result:** Cart badge disappears; the item button is back to Add to cart
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_MENU_05 — All Items returns to the Products page (positive)
- **Precondition:** Logged in, on the Cart page
- **Steps:** 1. Open the menu 2. Click All Items
- **Expected Result:** Products page opens
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_
