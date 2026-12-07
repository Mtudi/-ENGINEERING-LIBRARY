# Round 08 — Authentication Systems, Sessions & Identity Security

**Status:** PARTIALLY VERIFIED  
**Scope:** Identity lifecycle, browser sessions, tokens, federated identity, MFA, passkeys, account recovery, Supabase Auth integration.  
**Rule:** Prefer managed, well-maintained identity systems over custom cryptography or hand-rolled token protocols.

## Executive decisions
1. Authentication proves an identity; authorization decides what that identity may do. Keep them separate.
2. OAuth 2.0 is an authorization framework. Use OpenID Connect (OIDC) when the application needs a standardized identity layer and ID Token.
3. For browser-first applications, prefer a server-managed session represented by a Secure, HttpOnly cookie unless the architecture has a concrete reason for another design. Cookie transport and session state are separate choices.
4. For distributed APIs, short-lived, audience-restricted access tokens can be useful. Plan revocation, refresh-token rotation/reuse detection, key rotation, and permission freshness before adopting JWTs.
5. Use Authorization Code + PKCE (S256); avoid implicit and password grants. Validate exact redirect URIs, state, nonce where applicable, issuer, audience, signature, expiry, and scopes.
6. Prefer passkeys/WebAuthn as a phishing-resistant authentication option; retain secure recovery and account-change workflows.
7. If passwords are supported, store only a password hash using Argon2id (or an appropriate fallback), with unique salts and parameters benchmarked on target infrastructure.
8. Use MFA for sensitive accounts/actions; step-up authentication for high-risk operations. Recovery must not be weaker than normal authentication.
9. Supabase Auth: use current official guidance. Never authorize using user-editable user_metadata; never expose service-role/secret keys; treat token revocation and JWT claim freshness explicitly.
10. Do not invent a custom authentication protocol. Choose a maintained identity provider/library and validate its exact current integration guide.

## System model
- Identity proofing / account creation
- Primary authentication (password, passkey, OTP, federation)
- Session establishment and persistence
- Authorization (roles, permissions, ownership, policy)
- Re-authentication / step-up / MFA
- Session renewal, revocation, logout
- Recovery, credential rotation, account deletion
- Audit events, anomaly detection, operational response

## Session vs JWT
These are not mutually exclusive concepts. A cookie is a transport/storage mechanism; a session is application state; JWT is a token format.
- Opaque server-side session: easy central revocation and mutable session state; requires shared storage or a compatible session service.
- JWT access token: local cryptographic verification and cross-service portability; revocation and fresh authorization data are harder unless additional state is introduced.
- Hybrid: short-lived JWT access token plus rotating refresh token/session record. Adds moving parts; use only when distributed verification is valuable.
Do not choose JWT just because traffic is expected to be high. Measure actual bottlenecks.

## OAuth/OIDC
- OAuth authorizes access to a resource; OIDC adds authentication and identity claims.
- Use Authorization Code + PKCE S256 for public clients and modern browser/native flows.
- Bind state and PKCE verifier to the initiating browser/client transaction; use OIDC nonce and validate it when sent.
- Exact redirect URI matching; no open redirectors.
- Validate ID Token signature, issuer, audience, expiry, nonce, and trusted algorithms/keys.
- Do not treat an ID Token as an API access token.
- Access tokens should have minimal scopes and appropriate audience.

## Browser session controls
- HTTPS across the entire authenticated session.
- Cookie baseline: Secure, HttpOnly, SameSite=Lax or Strict according to flow, narrow Path/Domain; consider __Host- prefix where applicable.
- Rotate session identifier after authentication and privilege changes.
- Defend CSRF when cookies are automatically attached; SameSite is defense-in-depth, not a universal CSRF replacement.
- Protect against XSS; HttpOnly prevents script reads of cookies but does not neutralize XSS actions.
- Never put bearer tokens in URLs. Avoid localStorage for long-lived sensitive bearer credentials.
- Authenticated responses and Set-Cookie refresh responses must not be shared-cached across users.

## Passwords, MFA, passkeys, recovery
- Argon2id preferred; tune memory/time cost to deployment capacity. Never use fast general-purpose hashes for password storage.
- Rate-limit login, OTP, recovery, and credential-enrollment endpoints; use generic responses where needed to reduce account enumeration.
- MFA: TOTP/security keys/passkeys; protect enrollment, replacement, and removal with re-authentication and notifications.
- Passkeys use public-key credentials scoped to the relying party; server stores public key material, not a reusable shared password.
- Recovery codes should be high entropy, single-use, stored hashed, and invalidated when consumed/regenerated.
- Account recovery must resist SIM swap, email compromise, social engineering, and help-desk bypass.

## Supabase-specific cautions
- Current docs distinguish @supabase/ssr (cookie-based SSR sessions), @supabase/server (request/header-based backend auth), and supabase-js base client; choose by runtime and identity transport.
- PKCE is appropriate for SSR. Follow the framework's current cookie adapter and refresh-token handling instructions.
- Never expose service_role / secret keys in browser bundles or NEXT_PUBLIC_ variables.
- Do not use user_metadata in authorization decisions; it is user-editable.
- JWT claims may be stale until refresh. Deleting a user does not by itself invalidate every already-issued access token immediately.
- For strict revocation on sensitive operations, consider validating session_id against auth.sessions.
- Ensure authenticated SSR responses and Set-Cookie refresh responses are not cached/shared between users. Never reuse a user-scoped client across requests.

## Sources
- OAuth 2.0 Security BCP RFC 9700 (Jan 2025): https://www.rfc-editor.org/rfc/rfc9700.html
- OpenID Connect Core: https://openid.net/specs/openid-connect-core-1_0.html
- OWASP Session Management: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- OWASP Password Storage: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- WebAuthn Level 3: https://www.w3.org/TR/webauthn-3/
- Auth.js session strategies: https://authjs.dev/concepts/session-strategies
- Supabase sessions: https://supabase.com/docs/guides/auth/sessions
- Supabase SSR advanced guide: https://supabase.com/docs/guides/auth/server-side/advanced-guide
- Supabase server package selection: https://supabase.com/docs/guides/auth/choosing-a-server-package

## Practitioner discussions (anecdotal, not normative)
- JWT vs sessions trade-offs: https://www.reddit.com/r/webdev/comments/1robxdk/why_modern_web_uses_jwts/
- Session or cookie discussion: https://www.reddit.com/r/webdev/comments/1pn3rcq/session_or_cookie/
- Session expiry and cookie handling: https://www.reddit.com/r/Frontend/comments/1t6a98w/how_do_i_cleanly_handle_session_cookie_expiry/

## Not tested
No provider configured, no credentials created, no OAuth callback implemented, no JWT/session code run, no cookie headers inspected, no passkey/MFA device test, no security test, no browser/E2E test. Supabase changelog endpoint could not be opened through the web reader; Supabase docs search was used for current integration guidance. This is a research note, not a production security audit.
