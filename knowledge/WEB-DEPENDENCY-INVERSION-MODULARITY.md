# Dependency Inversion & Modularity

**Status:** PARTIALLY VERIFIED

## Dependency direction
Dependency Inversion Principle (DIP): high-level policy and low-level implementation details should depend on stable abstractions; the abstraction should not depend on the implementation detail.

This is about source-code dependency direction—not simply using a dependency-injection package.

## Practical structure
Example: an order feature needs to store an order.
- Application/domain policy defines the capability it needs (e.g. OrderRepository contract).
- A database adapter implements that contract.
- The composition root wires the adapter into the application.
- Tests can supply an in-memory or fake implementation where that is useful.

Avoid forcing every function through an interface. A pure deterministic function often needs no injection.

## Modularity principles
- Cohesion: related behavior belongs together.
- Coupling: minimize unnecessary knowledge between modules.
- Encapsulation: expose intent, hide volatile internals.
- Acyclic dependencies: avoid circular module imports.
- Explicit ownership: one module owns a concept and its invariants.
- Stable contracts: change APIs deliberately and test consumers.

## Dependency injection vs service locator
- Dependency injection makes required dependencies visible at construction or function boundaries.
- A service locator hides dependency lookup inside code, making dependencies less obvious and tests harder to reason about.
- DI containers are optional wiring tools; manual composition is often sufficient for small applications.

## Failure modes
- Interfaces with only one trivial implementation and no meaningful boundary.
- A central “common” module that becomes a dependency magnet.
- Circular imports hidden by runtime behavior.
- Excessive mocking that tests wiring rather than observable behavior.
- Shared database models that couple otherwise independent domains.

## Sources
- [Android Developers — Dependency Inversion](https://developer.android.com/topic/modularization/patterns)
- [Martin Fowler — Refactoring Module Dependencies](https://martinfowler.com/articles/refactoring-dependencies.html)
- [Reddit — Over-abstraction discussion](https://www.reddit.com/r/ExperiencedDevs/comments/17xwfc8)

## Gaps
No dependency graph, cycle detection, or architecture test was run against a project.
