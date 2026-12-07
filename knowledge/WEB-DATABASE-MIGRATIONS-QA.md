# Database Migrations & Backend QA

**Status:** PARTIALLY VERIFIED — checklist assembled from official guidance; no migration or test suite executed.

## Migration discipline
- Store schema, grants, RLS policies, functions and indexes as version-controlled migrations.
- Keep the repository as source of truth; avoid untracked dashboard-only changes.
- Apply migrations in a disposable local/test database before staging or production.
- Review generated SQL before applying it.
- Separate risky data backfills from schema changes where practical.
- Plan expand/migrate/contract when old and new application versions must coexist.
- Never assume a down migration can recover deleted or transformed data.

## Environment strategy
Use local development and staging that resemble production configuration. Keep secrets and user data isolated. Do not test destructive migration behavior against production first.

## Database tests
Test constraints and foreign keys, transaction rollback and concurrency, query plans, RLS allow/deny across anonymous/owner/non-owner/tenant roles, views/functions/Storage policies/grants, and migrations from both an empty database and the previous released schema.

Supabase recommends pgTAP-based RLS tests and running the database test suite. A green UI flow does not prove database authorization is correct.

## Operational readiness
Assess backup schedule/retention, restore drills and RPO/RTO, connection limits/pooling, logs/metrics/traces/alerts, migration strategy, secret rotation, rate limits and data retention/privacy obligations. Classify applicability per project; do not blindly copy a generic checklist.

## Release gates
| Gate | Evidence |
|---|---|
| Debugging | Reproducible issue and verified fix |
| Code review | Independent review of data/control flow |
| Security | Threat review, secret scan, authorization/RLS tests |
| Accessibility | Applies to user-facing interfaces and workflows |
| Browser/E2E | Real browser flows when a browser UI exists |
| Database | Migration, constraints, RLS allow/deny and query-plan tests |
| Recovery | Restore procedure tested, not merely documented |

## Sources
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/database/testing
- https://www.postgresql.org/docs/current/ddl.html
- https://www.postgresql.org/docs/current/backup.html
- https://www.postgresql.org/docs/current/continuous-archiving.html

## Limitations
No migration, test, restore, security scan, load test or deployment was performed.