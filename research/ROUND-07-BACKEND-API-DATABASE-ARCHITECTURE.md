# Round 07 — Backend, APIs & Database Architecture

**Status:** PARTIALLY VERIFIED. Research and documentation only; no backend was implemented or deployed.

## Objective
Build a reusable foundation for API design, relational data, identity and permissions, security, performance, and operational readiness.

## Core decisions
1. Start with a modular monolith for small and medium apps. Split services only when independent deployment, scaling, ownership, or fault isolation is demonstrably needed.
2. Follow HTTP semantics; document pagination, validation, versioning, and retry behavior.
3. Use PostgreSQL constraints to enforce data invariants. Add indexes based on actual query patterns and measured plans.
4. In Supabase, distinguish Postgres grants (object access) from RLS (row access). Test both allowed and denied cases.
5. Authentication establishes identity; authorization decides what that identity may do. Check object-level permissions for every resource-ID operation.
6. Keep privileged secrets server-side. Never ship Supabase secret/service-role credentials in browser code.
7. Rate limiting, caching, error contracts, observability, migrations, backups, and recovery are separate engineering concerns.

## Architecture guide
| Situation | Starting point |
|---|---|
| Static content site | No custom backend unless dynamic workflows require one |
| Small data-driven app | Managed backend / Supabase or one modular API |
| Multi-tenant SaaS | Modular API + PostgreSQL + explicit tenant authorization |
| Distributed/high-throughput system | Decompose services only when measured needs justify it |

Microservices introduce network failure modes, distributed tracing, deployment coordination, data ownership and consistency costs. They are not a default upgrade.

## Findings
### REST / HTTP
Use standard HTTP method semantics, document retry safety, and use idempotency keys or equivalent deduplication for non-idempotent business operations. Prefer deterministic cursor/keyset pagination for large or frequently changing datasets.

### PostgreSQL
Model relationships explicitly. Use primary keys, foreign keys, unique constraints, NOT NULL and CHECK constraints. Index filters, joins, sort keys and authorization predicates based on real workload. Indexes consume storage and add write cost. Use transactions for multi-step changes that must succeed or fail together.

### Supabase
Supabase is a platform built around PostgreSQL and integrated services including Auth, Data API/PostgREST, Realtime, Storage and Edge Functions. Exposed tables need deliberate grants and RLS. Review views, functions, Storage policies and service credentials separately.

### Security
Use OWASP API Security Top 10 as a threat checklist, especially BOLA, broken authentication, property-level authorization, unrestricted resource consumption, function-level authorization and security misconfiguration.

### Caching and errors
Cache only when the response is safe to reuse for the intended user and cache scope. RFC 9457 Problem Details is a standard option for machine-readable API errors. Never leak stack traces, SQL internals, secrets or sensitive data to clients.

## Practitioner observations (anecdotal)
Recent Reddit discussions repeatedly mention permissive RLS policies, service-role keys committed or shipped to clients, missing indexes on policy/foreign-key columns, migration drift, and silent empty result sets. These are audit prompts, not representative prevalence estimates.
- https://www.reddit.com/r/Supabase/comments/1wg0u4r/12_things_that_show_up_almost_every_time_i_go/
- https://www.reddit.com/r/Supabase/comments/1xee4qx/i_checked_5000_public_bolt_supabase_repos_for_rls/
- https://www.reddit.com/r/Supabase/comments/1ukml0k/what_rlsauth_checks_do_you_run_before_shipping_a/
- https://www.reddit.com/r/Supabase/comments/1s5qjzs/whats_the_longest_youve_spent_debugging_an_rls/

## Primary sources
- https://supabase.com/docs/guides/getting-started/architecture
- https://supabase.com/docs/guides/auth
- https://supabase.com/docs/guides/api/securing-your-api
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/security/product-security
- https://supabase.com/docs/guides/auth/rate-limits
- https://owasp.org/www-project-api-security/
- https://www.rfc-editor.org/rfc/rfc9457.html
- https://www.rfc-editor.org/rfc/rfc9111.html
- https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-implementation
- https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
- https://www.postgresql.org/docs/current/

## Limitations
No API implementation/contract tests, schema migrations, query profiling, live RLS tests, rate-limit tests, caching tests, load tests, security assessment, or recovery drill were performed. Recheck provider limits and pricing at implementation time.

**Conclusion:** PARTIALLY VERIFIED. Research and documentation only.