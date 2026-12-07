# Web Test Strategy & Test Pyramid

**Status:** PARTIALLY VERIFIED

## Principle
Choose the cheapest test level that can reliably detect the defect. The test pyramid is a heuristic, not a fixed test-count ratio.

| Layer | What it checks | Typical tools | Limitation |
|---|---|---|---|
| Static | Syntax, style, types | ESLint, TypeScript | Does not prove runtime behavior |
| Unit | Isolated function/module behavior | Vitest | Over-mocking can test assumptions |
| Component | UI behavior and semantics | Testing Library + Vitest | Not full app wiring |
| Integration | Modules/services cooperate | Vitest and test services | Environment drift |
| E2E | Real user journey | Playwright | Slower and more fragile |
| Manual/device | Real hardware, touch, GPU, assistive tech | Device QA | Less repeatable |

## Design rules
1. Test observable behavior, not private implementation details.
2. Keep unit tests deterministic and independent.
3. Test meaningful boundaries: API contracts, database access, authz, storage and event flows.
4. Keep E2E tests few, high-value and representative.
5. Add regression tests at the lowest level that reproduces a confirmed bug; add E2E when the failure crossed a user-visible integration boundary.
6. Separate test data from production data and secrets.

## Coverage is not correctness
Coverage indicates executed code, not assertion quality. Use it to find untested critical logic, not as a standalone quality score. Arbitrary 100% targets can incentivize low-value assertions.

## Risk-based priority
Authentication and recovery; authorization; destructive actions; forms and validation; navigation; persistence and API contracts; accessibility-critical interactions; 3D loading and fallback states.

## Failure classification
- Product defect: assertion fails reproducibly.
- Test defect: selector, assertion or setup is wrong.
- Environment defect: dependency, browser, network or service unavailable.
- Flaky: outcome varies without product changes; investigate timing, shared state, races and resource contention.

Never silently convert a failing required test into a pass.

## References
- Playwright best practices: https://playwright.dev/docs/best-practices
- Vitest guide: https://vitest.dev/guide/
- Google Testing Blog: https://testing.googleblog.com/

## Verification
Conceptual guidance based on official documentation. No target application was tested. PARTIALLY VERIFIED.
