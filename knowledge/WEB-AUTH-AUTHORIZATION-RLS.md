# Authentication, Authorization & Row Level Security

**Status:** PARTIALLY VERIFIED — official guidance reviewed; no live policy tests executed.

## Separate the concepts
- Authentication establishes who the caller is.
- Authorization determines which action that identity may perform on which resource.
- Session management controls token lifetime, refresh, revocation and device/session state.

A logged-in user is not automatically authorized to access every record.

## Authorization model
For each resource define the subject (user/service/organization), object (row/file/project/order), action (read/create/update/delete/approve/export) and relevant context (ownership, tenant membership, status or business constraints).

Use least privilege. Check object-level authorization on every operation accepting a resource ID. Never trust client-supplied user_id, tenant_id, role or ownership fields.

## Supabase RLS examples
Illustrative owner-scoped SELECT policy:

    create policy "users read own projects"
    on public.projects
    for select
    to authenticated
    using ((select auth.uid()) = owner_id);

Illustrative owner-scoped UPDATE policy:

    create policy "users update own projects"
    on public.projects
    for update
    to authenticated
    using ((select auth.uid()) = owner_id)
    with check ((select auth.uid()) = owner_id);

These are examples, not universal templates. Team sharing, organization roles and public content need different predicates.

## Critical details
- RLS must be enabled; policies on a table with RLS disabled do not protect it.
- TO authenticated checks the database role, not ownership. Add a row predicate.
- UPDATE commonly needs a SELECT policy as well as UPDATE.
- UPDATE should use USING and WITH CHECK to prevent reassignment of ownership.
- Do not use user-editable user_metadata for authorization. Prefer trusted app metadata/custom claims or database membership tables.
- Do not add auth.uid() IS NULL as a permissive fallback; it can expose all rows to anonymous requests.
- Index columns used by policy predicates.
- Test allow and deny cases with separate users and tenants.

## Multi-tenant design
A common pattern stores tenant_id on tenant-owned rows and uses a membership table linking user_id to tenant_id and role. Every access path must verify membership and action. A UUID is an identifier, not authorization.

## Beyond RLS
Review SQL grants, views and security_invoker behavior, SECURITY DEFINER functions and EXECUTE privileges, Storage policies, Edge Function authorization, service key usage, JWT claim freshness and session revocation.

## Sources
- https://supabase.com/docs/guides/auth
- https://supabase.com/docs/guides/auth/architecture
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/api/securing-your-api
- https://owasp.org/www-project-api-security/
- https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/

## QA matrix
| Actor | Own row | Other user's row | Other tenant | Admin action |
|---|---:|---:|---:|---:|
| Anonymous | Policy-defined | Deny unless intentionally public | Deny | Deny |
| User A | Permitted actions only | Deny | Deny | Deny |
| User B | Permitted actions only | Deny | Deny | Deny |
| Tenant admin | Assigned tenant only | Deny outside tenant | Deny | Explicitly scoped |
| Trusted service | Explicit service scope | Explicit service scope | Explicit service scope | Audited |

Do not mark this matrix passed until tests have actually run.