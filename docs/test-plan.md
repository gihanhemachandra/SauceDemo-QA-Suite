# Test Plan — SauceDemo-QA-Suite

## Objective
Practise manual and Playwright testing on SauceDemo (Swag Labs), a demo
e-commerce site, and build an honest QA portfolio from real runs.

## Scope — in
- Login (valid, negative, locked-out, blank fields)
- Products / inventory (sorting A–Z, Z–A, price low–high, high–low, detail page)
- Cart (add, remove, continue shopping)
- Checkout (valid flow, required-field errors, cancel, completion)
- Menu and logout (logout, reset app state, back-after-logout)

## Scope — out
- Payment (SauceDemo has no real payment)
- Performance, load and security testing (not in this learning phase)

## Approach
- Manual cases first, written before running, one check per case.
- Automate the stable, repeated cases in Playwright (JavaScript) after the
  manual case exists.
- Any mismatch between expected and actual result is raised as a bug using
  the bug report template, with severity set by QA.

## Entry criteria
- saucedemo.com is reachable, test users are known (standard_user etc.)

## Exit criteria
- All 25 manual cases run, with Actual Result / Status filled from the real run
- Playwright suite runs, results recorded honestly (no pre-filled passes)

## Test data
- Users: standard_user, locked_out_user — password secret_sauce
- Checkout data: John / Silva / 10115

## Risks
- Demo site changes its text or layout — update expected results only after
  re-checking the live site, never to force a pass.
