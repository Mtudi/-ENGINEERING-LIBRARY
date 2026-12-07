# Browser Sessions, Cookies & Storage

**Status:** PARTIALLY VERIFIED

## Cookie baseline
For browser session identifiers, use HTTPS across the whole session and set:
- Secure — HTTPS only.
- HttpOnly — unavailable to document.cookie.
- SameSite=Lax or Strict according to cross-site login/navigation requirements.
- Narrow Path and no Domain attribute unless sharing is genuinely required.
- Consider __Host- prefix (Secure, Path=/, no Domain) for host-bound session cookies.

Example policy (illustrative; confirm framework behavior):
`Set-Cookie: __Host-session=<opaque>; Path=/; Secure; HttpOnly; SameSite=Lax`

## CSRF and XSS
SameSite is defense-in-depth, not a complete CSRF strategy for every application. Use CSRF tokens/origin checks where appropriate. HttpOnly limits cookie theft through script reads but does not stop injected JavaScript from performing authenticated actions. Maintain contextual output encoding, CSP and input handling.

## Session lifecycle
- Rotate session identifier after login and privilege elevation.
- Invalidate server-side session on logout and sensitive account events.
- Enforce idle and absolute lifetime based on risk.
- Avoid session IDs in URLs, logs, analytics, or referrers.
- Do not assume deleting a browser cookie revokes the server session.

## Storage trade-offs
- localStorage is accessible to JavaScript; a successful XSS can read stored bearer tokens.
- HttpOnly cookies reduce token read exposure but browsers automatically attach them, making CSRF controls important.
- In-memory tokens reduce persistence but do not make XSS harmless.
- Choose storage and transport based on app architecture and threat model; avoid copying a generic tutorial pattern.

## Caching
Never share-cache personalized authenticated responses or token-refresh responses with Set-Cookie across users. Verify CDN behavior; do not rely on assumptions about Cache-Control alone.

## Sources
- OWASP Session Management: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- Supabase SSR advanced guide: https://supabase.com/docs/guides/auth/server-side/advanced-guide

## Not tested
No cookie inspection, CSRF test, XSS test, cache/CDN test, or browser compatibility test performed.
