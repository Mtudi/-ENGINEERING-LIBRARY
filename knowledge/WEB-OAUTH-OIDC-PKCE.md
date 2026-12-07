# OAuth 2.0, OpenID Connect & PKCE

**Status:** PARTIALLY VERIFIED

## OAuth vs OIDC
OAuth 2.0 is an authorization framework for delegated access to resources. OpenID Connect adds a standardized authentication/identity layer, including the ID Token. OAuth access tokens and OIDC ID Tokens serve different purposes.

## Preferred authorization flow
Use Authorization Code + PKCE with S256 for public clients and modern browser/native integrations. RFC 9700 (OAuth 2.0 Security BCP, January 2025) updates earlier guidance and deprecates insecure flows.

Avoid:
- Implicit grant.
- Resource Owner Password Credentials grant.
- Wildcard or loose redirect URI matching.
- Access tokens in URL query/fragment for app navigation.
- Reusing a fixed PKCE verifier/challenge or OIDC nonce.

## Flow protections
- Generate a cryptographically random, transaction-specific state value and bind it to the initiating user agent.
- Generate PKCE verifier; send S256 challenge; securely retain verifier until code exchange.
- Use OIDC nonce when applicable and validate the returned claim.
- Match redirect URI exactly against registered values.
- Exchange authorization code once; protect callback from replay and mix-up attacks.
- Validate ID Token signature, trusted issuer, audience/client_id, expiry, nonce, and relevant time claims.
- Validate access token for the intended API/resource and required scope; do not use ID Token as API bearer credential.

## Token handling
- Access tokens should have minimum scopes and audience.
- Public clients receiving refresh tokens must use rotation or sender-constrained refresh tokens to detect replay, per RFC 9700.
- Store refresh credentials securely; rotate and revoke them on reuse/security events.
- Never log tokens, authorization codes, client secrets, or PKCE verifiers.

## Sources
- RFC 9700: https://www.rfc-editor.org/rfc/rfc9700.html
- OpenID Connect Core: https://openid.net/specs/openid-connect-core-1_0.html
- OAuth 2.0 for Browser-Based Apps (IETF draft landing page): https://datatracker.ietf.org/doc/draft-ietf-oauth-browser-based-apps/

## Not tested
No authorization server, OAuth client, redirect URI, token validation, or PKCE exchange implemented.
