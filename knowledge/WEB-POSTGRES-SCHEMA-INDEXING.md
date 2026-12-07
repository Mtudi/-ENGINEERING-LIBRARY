# PostgreSQL Schema Design & Indexing

**Status:** PARTIALLY VERIFIED — principles documented; no schema or query plan tested.

## Domain modeling
Start with entities, relationships and invariants. Use an ER diagram for domains with multiple related tables.
- Primary keys provide stable row identity.
- Foreign keys enforce referential integrity.
- NOT NULL, UNIQUE and CHECK constraints encode data rules.
- Choose data types that match the domain.
- Define delete behavior (RESTRICT, CASCADE, SET NULL) deliberately.

## Normalization
Normalize by default to reduce update anomalies and duplicated truth. Denormalize only for a demonstrated read/performance need, and document how derived copies remain consistent.

## Index strategy
- Index from workload, not by reflex.
- B-tree is the normal starting point for equality, range and ordered access.
- Composite index column order matters; align leading columns with common filters and ordering.
- Partial indexes can help when queries consistently target a subset.
- GIN/GiST and other index types solve specific access patterns; select them only after understanding operators and plans.
- Indexes increase storage and write/maintenance cost.
- Foreign-key declarations do not automatically create an index on referencing columns; assess joins and parent deletes/updates.
- Use EXPLAIN (ANALYZE, BUFFERS) on representative queries in a safe environment. ANALYZE executes the query.

## Transactions and consistency
Use a transaction when multiple writes must succeed or fail together. Understand isolation and concurrency before implementing inventory, payments, booking or similar race-sensitive logic. A read-then-write sequence without concurrency control can oversell or double-book.

## Migrations
Keep schema changes as versioned SQL migrations. Test reproducibility across local, staging and production. Review destructive changes and data backfills separately. Consider expand/migrate/contract when old and new application versions must coexist. A rollback script is not always equivalent to restoring lost data.

## Supabase RLS performance
Index columns used in policy predicates. For example, a policy filtering on user_id may require an index on user_id as the table grows. Verify with realistic data and query plans.

## Sources
- https://www.postgresql.org/docs/current/ddl-constraints.html
- https://www.postgresql.org/docs/current/indexes.html
- https://www.postgresql.org/docs/current/transaction-iso.html
- https://www.postgresql.org/docs/current/using-explain.html
- https://supabase.com/docs/guides/database/postgres/row-level-security

## QA
- [ ] Relationships and delete behavior are intentional
- [ ] Constraints enforce core invariants
- [ ] Query patterns and indexes are documented
- [ ] Representative EXPLAIN plans reviewed
- [ ] Transaction boundaries and concurrency cases tested
- [ ] Migrations reproducible and ordered
- [ ] Backfill, rollback and recovery strategy reviewed