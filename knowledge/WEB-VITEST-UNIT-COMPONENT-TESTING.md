# Vitest — Unit & Component Testing

**Status:** PARTIALLY VERIFIED

## Role
Vitest is a test runner designed to integrate with Vite. Use it for pure logic, module behavior, utilities, state transitions and component tests in compatible JS/TS stacks.

Official guide: https://vitest.dev/guide/

## Good fit
- Vite-based JavaScript/TypeScript projects.
- Fast local feedback and watch mode.
- Mocking modules, timers and network boundaries.
- Component tests with a suitable DOM environment and Testing Library.
- Coverage reports used to identify critical gaps.

## Not a substitute for
Real browser E2E, API/database integration against representative services, assistive-technology audits, or real-device GPU/touch/battery profiling.

## Browser Mode
Vitest Browser Mode runs tests in a browser through a configured provider. Current documentation lists Playwright and WebdriverIO providers. CI requires a real browser provider; the preview provider simulates events and is not the preferred CI path. Browser Mode is useful for browser-dependent component behavior but does not replace a dedicated Playwright E2E suite.

Reference: https://vitest.dev/guide/browser/

## Practical structure
Keep focused tests near modules or in a clearly named unit test directory. Centralize minimal setup. Define explicit test, watch and coverage scripts. Mock external network calls at boundaries and test API contracts separately.

## Illustrative example
A unit test should assert a pure function's contract, including boundaries and invalid input. The exact test depends on the function and project configuration; no generic snippet can be assumed to run without those files.

## Common mistakes
- Testing only happy paths.
- Excessive mocking that hides integration defects.
- Shared mutable state between tests.
- Arbitrary sleeps instead of waiting for conditions.
- Treating coverage as proof of correctness.
- Upgrading providers without checking compatibility.

## Decision
**RECOMMENDED** for Vite projects with meaningful logic. For tiny static sites, add it only when the behavior under test justifies setup and maintenance.

## Verification
Documentation reviewed; no package installed and no tests executed. PARTIALLY VERIFIED.
