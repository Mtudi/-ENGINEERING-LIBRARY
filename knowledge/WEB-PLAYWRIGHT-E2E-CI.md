# Playwright — Browser E2E & CI

**Status:** PARTIALLY VERIFIED

## Role
Playwright automates Chromium, Firefox and WebKit. Use it to validate critical user journeys and browser-specific behavior.

Official docs:
- CI: https://playwright.dev/docs/ci
- Best practices: https://playwright.dev/docs/best-practices
- Trace Viewer: https://playwright.dev/docs/trace-viewer

## Recommended use
Login/recovery; navigation and routing; forms and validation; critical menus/modals; API/UI integration; persisted state; smoke tests against a controlled test environment.

## Locator strategy
Prefer user-facing locators such as role, label and visible text. Use test IDs only when semantic locators are unsuitable. Avoid brittle selectors tied to DOM structure or generated CSS classes.

## CI behavior
- Run a small deterministic smoke suite on pull requests.
- Run broader browser coverage on main or scheduled workflows according to compatibility risk.
- Use CI retries sparingly and investigate every retry-dependent pass.
- Capture traces on first retry or retain them on failure rather than tracing every successful test.
- Upload reports and traces with controlled retention.
- Isolate test data and reset state.

## Resources
Browser binaries and OS dependencies increase setup time and storage. Parallel workers consume CPU and RAM; excessive parallelism can increase timeouts and flaky results. Begin with modest worker counts and measure pipeline duration.

## Accessibility
Playwright can assert roles, accessible names and keyboard behavior, but a passing E2E suite is not a complete WCAG audit. Combine automation with keyboard and assistive-technology review.

## Security
Traces can contain DOM snapshots, URLs and network metadata. Do not place production credentials or personal data in fixtures, screenshots or trace artifacts.

## Decision
**RECOMMENDED** for critical browser flows, not every page or component.

## Verification
Official guidance reviewed. No browser test was executed against a MATUDI project. PARTIALLY VERIFIED.
