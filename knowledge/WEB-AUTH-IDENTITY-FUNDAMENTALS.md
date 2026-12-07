# Authentication & Identity Fundamentals

**Status:** PARTIALLY VERIFIED

## Core distinction
- Identification: a subject claims an identity.
- Authentication: the system verifies control of an authenticator associated with that identity.
- Authorization: the system decides whether the authenticated subject may perform an action on a resource.
- Accounting/auditing: records relevant security events.

A successful login is not proof that the user may access every record. Every protected operation needs authorization at the resource/action boundary.

## Identity lifecycle
Registration → verify contact/credential → authenticate → establish session → authorize each request → renew/re-authenticate → revoke/logout → recovery/deletion.

Treat email/phone as mutable contact identifiers, not necessarily immutable primary identity keys. Use a stable provider subject/user ID for account linkage. Do not merge accounts solely because an unverified email string matches.

## Threat model
Consider credential stuffing, phishing, brute force, enumeration, session fixation, token theft/replay, CSRF, XSS, OAuth redirect/callback attacks, account takeover through recovery, MFA fatigue, SIM swap, insider abuse, and compromised dependencies.

## Design rules
- Prefer established identity providers and maintained libraries.
- Do not implement cryptography or OAuth protocol details from scratch.
- Keep authentication separate from role/permission policy.
- Re-authenticate for credential changes, payout/payment changes, destructive actions, and administrative privilege changes.
- Log security-relevant events without logging passwords, OTPs, raw tokens, or recovery secrets.
- Provide users a way to inspect and revoke active sessions/devices where the product risk warrants it.

## Account linking
Link external identities only after proving control of both accounts in a safe flow. Store provider + immutable provider subject as a unique pair. Handle provider email changes and unlinking explicitly.

## Sources
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- OWASP Forgot Password Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html
- OpenID Connect Core: https://openid.net/specs/openid-connect-core-1_0.html

## Not tested
Conceptual guidance only; no identity provider or app implementation tested.
