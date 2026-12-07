# Technical Debt & Safe Refactoring

**Status:** PARTIALLY VERIFIED

## Technical debt
Technical debt is the future cost created by a shortcut or design decision. It is not synonymous with all old code or every imperfect implementation. Track debt when it creates measurable friction, risk, defects, or delivery delay.

## Useful signals
- Repeated changes require editing unrelated modules.
- Similar bug fixes recur because ownership/invariants are unclear.
- Tests are slow, flaky, or unable to exercise critical behavior.
- Dependency cycles or broad shared state make changes risky.
- Security/performance workarounds accumulate.
- Developers avoid touching a component because regressions are unpredictable.

## Refactoring protocol
1. State the behavior that must remain unchanged.
2. Capture current behavior with focused tests or characterization tests.
3. Record baseline errors/performance if relevant.
4. Make one structural change at a time.
5. Run unit, integration, accessibility, and E2E tests appropriate to the changed surface.
6. Review the diff for accidental behavior, dependency, security, and performance changes.
7. Keep changes reversible; separate refactoring from feature delivery where practical.
8. Update documentation/ADR when architecture decisions change.

## Prioritization
Rank debt by impact × likelihood × reach, then compare remediation cost. Fix high-risk security/data integrity defects immediately. Address repeated delivery blockers before cosmetic cleanup. Do not refactor stable code solely to match a fashionable pattern.

## Avoid
- Large rewrites without evidence that incremental change is insufficient.
- Combining behavior changes and structural refactoring in one opaque diff.
- “Cleanup” that removes tests or observability.
- Refactoring without a rollback plan for critical paths.

## Sources
- [Martin Fowler — Refactoring Module Dependencies](https://martinfowler.com/articles/refactoring-dependencies.html)
- [Martin Fowler — Sacrificial Architecture](https://martinfowler.com/bliki/SacrificialArchitecture.html)
- [Martin Fowler — Refactoring: Doing Design After the Program Runs](https://martinfowler.com/distributedComputing/refactoring.pdf)

## Gaps
No project debt inventory, baseline measurement, refactor, or regression test was performed.
