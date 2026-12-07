# Supabase Auth, SSR & Security Boundaries

**Status:** PARTIALLY VERIFIED — documentation reviewed; no project configured.

## Choose the package by request context
Current Supabase guidance distinguishes:
- `@supabase/supabase-js`: base client, browser/server, or when auth storage is managed directly.
- `@supabase/ssr`: SSR frameworks where user sessions live in cookies; handles cookie read/write and refresh-token rotation.
- `@supabase/server`: backend runtimes receiving auth per request in headers; provides caller-scoped context.

These packages solve different problems; do not treat them as interchangeable replacements. Check current package status and API before implementation.

## SSR flow
Use PKCE for SSR. In the standard code flow, the callback receives an authorization code and exchanges it for a session. Cookie adapters must propagate updated session cookies and cache headers. Initialize user-scoped clients inside each request, never as shared module-level mutable state.

## Critical security checks
- Never expose service_role or secret keys in browser code or NEXT_PUBLIC_ variables. Use publishable keys client-side.
- Never use user_metadata/raw_user_meta_data for authorization: it is user-editable.
- Use app_metadata only with awareness that JWT claims can be stale until refresh.
- Deleting a user does not immediately invalidate every issued access token. For strict checks on sensitive operations, validate session_id against auth.sessions or use a suitable revocation design.
- Do not trust getClaims() as a live server-side session revocation check; understand the difference between local JWT validation and querying current user/session state.
- Avoid shared caching on authenticated SSR routes and any response that refreshes tokens / sets cookies.
- Never share a user-scoped Supabase client between requests.
- Follow RLS least privilege and authorization policy design; authenticated role alone is not resource authorization.

## Sources
- Supabase sessions: https://supabase.com/docs/guides/auth/sessions
- Supabase SSR advanced guide: https://supabase.com/docs/guides/auth/server-side/advanced-guide
- Supabase server package selection: https://supabase.com/docs/guides/auth/choosing-a-server-package
- Supabase Auth docs: https://supabase.com/docs/guides/auth

## Verification note
Supabase documentation search was performed on 2026-12-07. The changelog markdown endpoint could not be opened by the web reader in this session; verify breaking changes and package versions again before implementing. No project, keys, users, policies, or sessions were changed.
