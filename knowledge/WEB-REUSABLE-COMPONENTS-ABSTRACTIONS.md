# Reusable Components & Abstraction Boundaries

**Status:** PARTIALLY VERIFIED

## Reuse is a trade-off
A reusable component is valuable when it removes duplicated behavior or provides a stable, coherent contract. Reuse is not automatically valuable when two screens merely look similar but have different behavior or are likely to evolve independently.

## Abstraction signals
Create an abstraction when at least one is true:
- Multiple real implementations must satisfy the same contract.
- A volatile external dependency should be isolated.
- Shared behavior has stable semantics and more than one real consumer.
- A complex policy deserves one named, testable unit.
- A boundary materially improves security, testing, or ownership.

Defer abstraction when:
- Only one use exists and variation is speculative.
- The wrapper forwards all props without adding behavior.
- Callers need many escape hatches to bypass it.
- The abstraction's API is harder to understand than direct code.

## Component API checklist
- One clear responsibility and predictable lifecycle.
- Explicit required/optional inputs and outputs.
- Controlled versus internally managed state is intentional.
- Accessibility semantics are part of the API.
- Errors and loading/empty states are defined.
- Styling customization does not expose excessive implementation details.
- Resource cleanup exists for listeners, observers, timers, animation frames, and subscriptions.
- Performance is measured before adding memoization or caches.

## Frontend example
A Button component can own consistent semantics, focus behavior, disabled handling, and visual variants. A generic “UniversalWidget” with dozens of flags and unrelated modes is likely a weak abstraction. Prefer a small base component plus composition for domain-specific variants.

## Rule
Extract after observing repetition or a stable seam. Keep duplication temporarily if it is cheaper and clearer than a premature shared API. Refactor when the cost of divergence becomes real.

## Sources
- [React — Composition vs Inheritance](https://legacy.reactjs.org/docs/composition-vs-inheritance.html)
- [Martin Fowler — Refactoring Module Dependencies](https://martinfowler.com/articles/refactoring-dependencies.html)
- [Reddit — Managing Over-abstraction](https://www.reddit.com/r/ExperiencedDevs/comments/17xwfc8)

## Gaps
No component library was created and no accessibility/performance test was executed.
