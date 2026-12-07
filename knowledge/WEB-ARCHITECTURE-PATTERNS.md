# Software Architecture Patterns — Practical Selection

**Status:** PARTIALLY VERIFIED

## Core choices

### Layered architecture
Separates presentation, application, domain, and infrastructure responsibilities. Useful when responsibilities are clear and dependencies flow deliberately. Risk: layers become pass-through bureaucracy or business logic leaks into controllers/UI.

### Modular monolith
One deployable application with explicit internal modules and ownership boundaries. Often the best trade-off when a team needs understandable boundaries but does not need independent service deployment. Enforce boundaries through public module APIs, dependency rules, and tests—not folder names alone.

### Hexagonal / ports and adapters
The application/domain defines ports (contracts); adapters connect databases, HTTP APIs, queues, files, and UI. Useful when external systems vary or domain rules should be testable independently. Cost: extra interfaces and mapping; avoid wrapping every internal function.

### Microservices
Independently deployable services communicating over network boundaries. Choose when independent scaling, deployment, team ownership, fault isolation, or data ownership are real requirements. Costs include distributed tracing, network failure, latency, eventual consistency, versioned contracts, duplicated infrastructure, and more complex local development.

## Boundary tests
- Can a module be changed without editing unrelated modules?
- Are dependencies pointing toward stable policy/contracts rather than volatile details?
- Is data ownership explicit?
- Can the boundary be tested without booting the whole system?
- Does a service boundary provide operational value beyond code organization?

## Decision rule
Start with a modular monolith unless requirements demonstrate a need for distributed deployment. Preserve extraction seams: explicit APIs, minimal shared mutable state, clear data ownership, and no casual cross-module database writes.

A monolith is not automatically modular; microservices are not automatically decoupled. Both can become tightly coupled distributed or local “big balls of mud”.

## Sources
- [Martin Fowler — Refactoring Module Dependencies](https://martinfowler.com/articles/refactoring-dependencies.html)
- [Martin Fowler — Sacrificial Architecture](https://martinfowler.com/bliki/SacrificialArchitecture.html)
- [Microsoft — Architecture reliability patterns](https://learn.microsoft.com/en-us/azure/architecture/framework/resiliency/reliability-patterns)
- [Practitioner discussion — modular monolith experience](https://www.reddit.com/r/ExperiencedDevs/comments/1rmfbpu/what_architectural_decision_looked_wrong_at_first/)

## Gaps
Conceptual guide only. No workload-specific architecture decision or migration has been tested.
