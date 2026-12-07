# Playwright — Browser Automation and E2E Testing

- **Category:** WEB / TPL
- **Status:** Reviewed; adoption recommended for suitable web projects
- **Evidence:** PARTIALLY VERIFIED
- **Checked:** 2026-12-07 UTC
- **Official docs:** https://playwright.dev/docs/intro
- **Source:** https://github.com/microsoft/playwright
- **License:** Apache-2.0

## Purpose
Automates browsers and provides an end-to-end test runner for modern web applications.

## Confirmed capabilities
- Chromium, Firefox, and WebKit browser engines.
- Test runner, assertions, isolation, parallel execution, and reporting.
- Browser-based tests can run locally or in CI.
- Documentation includes native mobile emulation for Chrome Android and Mobile Safari.

## MATUDI use
Use it to implement the Browser/E2E gate in MATUDI PES:
- Critical navigation and CTA journeys.
- Responsive layout smoke checks.
- Form validation and error states.
- Regression checks after interaction or animation changes.
- Browser-specific failures.

## Trade-offs
- Browser binaries consume disk space.
- Parallel workers increase CPU and RAM use; tune worker count for available hardware/CI.
- Mobile emulation is not a substitute for testing on a real physical device.
- E2E tests can become brittle if selectors and test boundaries are poorly designed.

## Minimal setup
```bash
npm init playwright@latest
npx playwright test
npx playwright show-report
```

## Verification
- **Confirmed from official documentation:** supported engines, setup flow, test runner capabilities and HTML reporting.
- **Not tested:** installation or test execution in any MATUDI project.
- **Next step:** add a small smoke-test suite to a future runnable web project and record browser/device coverage.
