# Design Patterns — Practical Engineering Guide

**Status:** PARTIALLY VERIFIED

A design pattern is a named response to a recurring design problem. It is not a requirement to introduce classes, interfaces, or extra files.

| Pattern | Use when | Main risk |
|---|---|---|
| Composition | Build behavior from small cooperating parts | Too many tiny pieces can obscure the whole |
| Strategy | Select one of several algorithms/policies at runtime | Unnecessary indirection for one stable algorithm |
| Adapter | Translate an external API/model into an internal contract | Leaky adapter exposes vendor-specific details |
| Factory | Construction involves validation, configuration, or choosing implementations | Factory becomes a global service locator |
| Observer / Pub-Sub | Producers should not depend directly on multiple consumers | Hidden event ordering, duplicate delivery, memory leaks |
| State Machine | Valid states and transitions matter to correctness | Overbuilt state framework for trivial UI state |
| Decorator | Add cross-cutting behavior around a stable contract | Hard-to-debug stacked wrappers |
| Command | Represent an operation as data for queueing, undo, audit, or retry | Unnecessary objects for direct synchronous calls |

## Practical rules
- Prefer composition over inheritance when behavior needs flexible assembly.
- Keep event contracts explicit: event name, payload schema, ownership, ordering guarantees, and error handling.
- Model workflow states explicitly when invalid transitions would create defects (e.g. payment: pending → authorized → captured/refunded).
- Keep factories close to the boundary where implementation selection happens.
- Do not create an interface for every class. Introduce one when there is a meaningful substitution, isolation, or contract requirement.
- A pattern should reduce total complexity, not merely relocate it.

## Small decision test
Before introducing a pattern, write:
1. The concrete problem being solved.
2. The simpler alternative.
3. The expected change that becomes easier.
4. The new indirection/failure modes introduced.
5. How the pattern will be tested.

## Sources
- [React — Composition vs Inheritance](https://legacy.reactjs.org/docs/composition-vs-inheritance.html) (framework-specific illustration of composition)
- [React — Design Principles](https://legacy.reactjs.org/docs/design-principles.html)
- [Android Developers — Modularization Patterns](https://developer.android.com/topic/modularization/patterns)
- Practitioner discussion: [Managing over-abstraction](https://www.reddit.com/r/ExperiencedDevs/comments/17xwfc8)

## Gaps
Examples are conceptual and not validated against a production codebase. React references are legacy documentation and are used only to illustrate composition principles, not as current React API guidance.
