# Round 12 — Advanced Engineering Patterns

**Status:** PARTIALLY VERIFIED  
**Scope:** architecture boundaries, design patterns, abstractions, dependency direction, resilience, refactoring, and architecture decision records.

## Objective
Create a practical decision guide for choosing patterns based on actual change pressure, team size, runtime constraints, and failure modes. Patterns are tools, not mandatory architecture.

## Findings and decisions

1. **Architecture:** Prefer the simplest structure that preserves clear domain boundaries. A modular monolith is a strong default for many small and medium products: one deployable unit, explicit internal modules, controlled dependencies. Microservices add independent deployment and scaling but also network, observability, data consistency, security, and operational costs. Split only when independent scaling, ownership, deployment cadence, isolation, or regulatory boundaries justify it.
2. **Boundaries:** Group code by capabilities/domain where that helps localize change. Keep UI, application orchestration, domain rules, and infrastructure concerns distinguishable without creating empty layers. Modules should expose small contracts and hide implementation details.
3. **Patterns:** Use composition for assembling behavior; Strategy for interchangeable algorithms; Adapter at external boundaries; Factory when construction rules are non-trivial; Observer/pub-sub when producers must not know consumers; explicit state machines for workflows with meaningful states and transitions. Do not add a pattern merely to make code look architectural.
4. **Abstraction:** Abstract around demonstrated variation, a stable boundary, or a costly dependency—not imagined future needs. A wrapper that only forwards every argument adds indirection without value.
5. **Dependencies:** High-level policy should not be tightly coupled to low-level details. Introduce interfaces/ports when they protect a meaningful boundary; dependency injection is a wiring technique, not an objective.
6. **Resilience:** Every remote call needs a deadline/timeout. Retry only transient failures, with bounded attempts, backoff and jitter, and idempotency protection. Circuit breakers and bulkheads are conditional tools, not default decorations.
7. **Refactoring:** Make behavior observable with tests before structural changes. Refactor in small reversible steps; distinguish a safe cleanup from a behavior change.
8. **Decision records:** Record decisions with material long-term consequences, alternatives, context, and trade-offs. Supersede old decisions rather than silently rewriting history.

## Selection matrix

| Situation | Start with | Avoid |
|---|---|---|
| Small static site | Semantic HTML/CSS/JS modules | Framework or DI container without need |
| Growing product with clear domains | Modular monolith | Premature service decomposition |
| Multiple interchangeable algorithms | Strategy or function injection | Deep inheritance tree |
| Third-party API/vendor integration | Adapter/anti-corruption boundary | Vendor types leaking everywhere |
| Multi-step workflow | Explicit state machine | Scattered booleans and implicit transitions |
| Unreliable remote dependency | Timeout + bounded retry; circuit breaker if persistent | Infinite or nested retries |
| Significant architecture choice | ADR | Unrecorded tribal knowledge |

## Sources
- Martin Fowler, [Refactoring Module Dependencies](https://martinfowler.com/articles/refactoring-dependencies.html)
- Martin Fowler, [Sacrificial Architecture](https://martinfowler.com/bliki/SacrificialArchitecture.html)
- Microsoft, [Transient Fault Handling](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)
- Microsoft, [Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
- AWS, [Architectural Decision Record Process](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html)
- Practitioner discussion: [Modular monolith trade-offs](https://www.reddit.com/r/ExperiencedDevs/comments/1rmfbpu/what_architectural_decision_looked_wrong_at_first/)
- Practitioner discussion: [Avoiding over-abstraction](https://www.reddit.com/r/ExperiencedDevs/comments/17xwfc8)

## Gaps
No repository architecture was audited and no pattern was implemented or benchmarked. Reddit sources are anecdotal, not normative. Recommendations must be revisited against each project's requirements.
