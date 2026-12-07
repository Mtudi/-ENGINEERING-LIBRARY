# Server Sessions vs JWT

**Status:** PARTIALLY VERIFIED

## Important vocabulary
Cookie = browser transport/storage. Session = authenticated state/lifecycle. JWT = signed token format. These are different layers and can be combined.

## Comparison

| Concern | Opaque server-side session | JWT access token |
|---|---|---|
| Request validation | Session-store lookup (may be cached) | Signature + claims validation |
| Immediate revocation | Straightforward central invalidation | Requires short expiry or revocation state |
| Permission changes | Can take effect on next session lookup | Claims may remain stale until expiry/refresh |
| Horizontal scaling | Shared session store/service | Shared verification keys/config; token carries claims |
| Payload exposure | Session data remains server-side | Claims are readable by token holders |
| Operational complexity | Store, cleanup, availability | Key rotation, claim design, refresh/revocation |

## Practical defaults
- Traditional browser app / same-origin backend: opaque session ID in Secure + HttpOnly cookie is a strong default.
- Distributed APIs / multiple resource servers: short-lived, audience-limited JWTs can simplify verification.
- Hybrid access/refresh architecture: useful where distribution and controlled renewal are both required, but it increases complexity.
- Native mobile: use provider SDK/secure platform storage and current OAuth guidance; do not copy browser cookie assumptions blindly.

## JWT validation
Verify signature with trusted keys and allowed algorithms; validate issuer, audience, expiry, not-before where used, and required scopes/claims. Never accept an algorithm selected solely by untrusted token input. Do not confuse decoding with validation. Avoid sensitive data in JWT claims.

## Revocation reality
A signed JWT is not automatically revocable at every resource server. Short TTL limits exposure; refresh-token revocation prevents future renewal but does not necessarily invalidate an already-issued access token. Strong immediate revocation requires online state checks, introspection, denylisting, or another explicit mechanism.

## Decision rule
Choose the simplest architecture that satisfies revocation, scale, multi-service, device, and compliance requirements. Do not introduce JWTs solely for imagined traffic.

## Sources
- Auth.js session strategies: https://authjs.dev/concepts/session-strategies
- Supabase sessions: https://supabase.com/docs/guides/auth/sessions
- RFC 9700: https://www.rfc-editor.org/rfc/rfc9700.html

## Practitioner discussions
- https://www.reddit.com/r/webdev/comments/1robxdk/why_modern_web_uses_jwts/
- https://www.reddit.com/r/webdev/comments/1pn3rcq/session_or_cookie/

## Not tested
No load test, revocation test, Redis/session-store benchmark, or token implementation performed.
