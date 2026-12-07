# SauceDemo login test cases (first 5 of 25)

Five manual test cases for the SauceDemo (Swag Labs) login page.
**Nothing here is a run result yet:** Actual Result / Status are blank on
purpose — they get filled in only after a real run on saucedemo.com. If the
actual result differs from the expected result, that is a bug to report.

Format: one case checks one thing.

## TC_LOGIN_01 — Login with valid username and password (positive)

- **Precondition:** Login page is open (saucedemo.com)
- **Steps:** 1. Enter `standard_user` 2. Enter `secret_sauce` 3. Click Login
- **Test Data:** standard_user / secret_sauce
- **Expected Result:** Products page opens, no error
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_LOGIN_02 — Valid username, wrong password (negative)

- **Precondition:** Login page is open
- **Steps:** 1. Enter `standard_user` 2. Enter `wrong_pass` 3. Click Login
- **Test Data:** standard_user / wrong_pass
- **Expected Result:** Login fails; error "Epic sadface: Username and password do not match any user in this service" is shown; user stays on the login page
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_LOGIN_03 — Empty username and empty password (negative)

- **Precondition:** Login page is open
- **Steps:** 1. Leave username blank 2. Leave password blank 3. Click Login
- **Test Data:** (blank) / (blank)
- **Expected Result:** Login fails; error "Epic sadface: Username is required" is shown; user stays on the login page
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_

## TC_LOGIN_04 — Password shorter than the valid length (boundary, negative)

- **Precondition:** Login page is open
- **Steps:** 1. Enter `standard_user` 2. Enter a 7-character password 3. Click Login
- **Test Data:** standard_user / 7-char password (e.g. `abc1234`)
- **Expected Result:** Login fails with an error; user stays on the login page
- **Actual Result:** _(fill after running — note the exact error text you see)_
- **Status:** _(Pass / Fail — fill after running)_

_Note: SauceDemo's demo password is `secret_sauce` (11 chars). This case is
the Lesson 5 boundary exercise — a 7-char password is not the correct
password, so it must fail. If it ever logged you in, that would be the bug._

## TC_LOGIN_05 — Locked-out user (negative)

- **Precondition:** Login page is open
- **Steps:** 1. Enter `locked_out_user` 2. Enter `secret_sauce` 3. Click Login
- **Test Data:** locked_out_user / secret_sauce
- **Expected Result:** Login fails; error "Epic sadface: Sorry, this user has been locked out." is shown; user stays on the login page
- **Actual Result:** _(fill after running)_
- **Status:** _(Pass / Fail — fill after running)_
