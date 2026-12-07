# Supabase Architecture & Security Boundaries

**Status:** PARTIALLY VERIFIED — official documentation reviewed; no project configuration changed.

## Mental model
Supabase is a platform centered on PostgreSQL with integrated services:
- Auth: identity, sessions and JWT issuance/refresh
- Data API / PostgREST: HTTP access to database objects
- Realtime: subscriptions and messaging
- Storage: object storage with database-backed access policies
- Edge Functions: server-side application logic
- API gateway and connection pooling infrastructure

PostgreSQL remains the core relational database.

## Execution boundaries
- Browser + publishable key: appropriate only for operations intentionally exposed through grants and carefully written RLS.
- Edge Function or trusted backend: use for privileged secrets, third-party credentials, complex workflows and trusted operations.
- Direct database connection: trusted server/worker environments only; protect credentials and select the appropriate connection/pooler mode.

Do not create an Edge Function for every CRUD operation by habit. Direct Data API access can be reasonable when the authorization model is expressible and tested in database policies.

## Grants versus RLS
Two distinct gates:
1. PostgreSQL grants determine whether a role can access a table, view or function.
2. RLS determines which rows that role can read or modify.

RLS cannot grant access to an object for which the role has no grant. A grant does not mean every row should be visible.

## Secrets and traps
- Publishable keys are designed for public clients, but do not replace authorization.
- Secret/service-role credentials are privileged; never embed them in frontend bundles, mobile apps or public repositories.
- Browser-visible environment variables are public.
- Enable RLS on every exposed table.
- Views can bypass underlying RLS unless configured appropriately. On PostgreSQL 15+, consider security_invoker.
- Review SECURITY DEFINER functions and EXECUTE grants.
- Never base authorization on user-editable user_metadata.
- A service key is not a substitute for tenant/ownership checks.
- Pin dependencies and commit lockfiles.

## Sources
- https://supabase.com/docs/guides/getting-started/architecture
- https://supabase.com/docs/guides/auth/architecture
- https://supabase.com/docs/guides/api/securing-your-api
- https://supabase.com/docs/guides/database/secure-data
- https://supabase.com/docs/guides/security/product-security

## QA
- [ ] Data API exposure and grants reviewed
- [ ] Every exposed table has RLS enabled
- [ ] Policies model ownership/tenant membership and operation
- [ ] Views and functions reviewed for privilege escalation
- [ ] No secret/service-role credential in client artifacts
- [ ] Auth redirect URLs and session behavior reviewed
- [ ] Migrations capture grants and policies