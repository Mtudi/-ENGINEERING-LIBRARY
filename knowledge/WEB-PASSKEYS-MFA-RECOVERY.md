# Passkeys, MFA & Account Recovery

**Status:** PARTIALLY VERIFIED

## Passkeys / WebAuthn
WebAuthn uses public-key credentials scoped to a relying party/origin. The authenticator creates and uses the private key; the server stores credential/public-key metadata and verifies signed challenges. It is phishing-resistant when correctly implemented because credentials are scoped to the legitimate relying party.

Use a maintained WebAuthn library and follow the current W3C specification. Validate challenge freshness, origin, RP ID, credential ownership, signature, user-presence/user-verification flags, and counter/backup semantics supported by the authenticator/library.

## MFA
Offer phishing-resistant security keys/passkeys where feasible. TOTP can be a useful fallback; SMS is weaker and exposed to SIM-swap/telephony risks. Protect MFA enrollment, reset, replacement, and removal with re-authentication and user notifications. Require step-up authentication for high-risk actions.

## Recovery
- Recovery codes: high entropy, single use, store hashes, show once, regenerate safely.
- Password reset links: random, single-use, short-lived, purpose-bound, invalidate after use.
- Do not reveal whether an account exists through inconsistent messages/timing.
- Notify users about recovery, credential changes, new device sign-ins, and suspicious events.
- Recovery must not bypass MFA through a weaker email/SMS/help-desk path.
- Provide a safe process for lost-device and lost-authenticator scenarios.

## Password storage
Prefer Argon2id with a unique salt and deployment-tuned memory/time parameters. Use a maintained password-hashing library. Never store plaintext or use fast hashes such as SHA-256 as a password hash. Benchmark memory/CPU costs under expected concurrent login load.

## Sources
- W3C WebAuthn Level 3: https://www.w3.org/TR/webauthn-3/
- OWASP Password Storage: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Authentication: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- OWASP Forgot Password: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html

## Not tested
No authenticator, passkey sync, MFA, recovery flow, or password-hash benchmark tested.
