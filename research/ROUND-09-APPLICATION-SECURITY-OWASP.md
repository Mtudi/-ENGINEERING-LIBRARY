# Round 09 — Application Security & OWASP

**Status:** PARTIALLY VERIFIED  
**Research date:** 2026-12-07  
**Scope:** OWASP Top 10:2025, secure coding controls, browser/API threats, supply chain, secrets, threat modeling and security verification.

## Executive decisions
1. Use OWASP Top 10:2025 as a risk-awareness map, not as a complete security specification or a substitute for threat modeling.
2. Use OWASP ASVS 5.0.x as a testable verification baseline. Select the assurance level and requirements according to application risk.
3. Broken Access Control remains a primary concern. Enforce authorization server-side for every resource and operation; test cross-user and cross-tenant access.
4. Prevent injection by separating code from data: parameterized queries, safe APIs, allow-listed validation, context-aware output encoding, and maintained sanitizers where user-authored HTML is required.
5. XSS needs layered controls. CSP and Trusted Types are defense-in-depth, not substitutes for safe DOM APIs, encoding, and sanitization.
6. CSRF defenses must match the authentication transport. Cookie-authenticated state-changing operations need CSRF controls; SameSite is not a universal replacement.
7. SSRF defenses require destination allow-lists where possible, URL/IP validation after DNS resolution, redirect controls, and network egress restrictions. Block loopback, private, link-local, and metadata endpoints as appropriate; defend against DNS rebinding.
8. Secrets must not be committed or shipped to browser bundles. Use environment/secret managers, least privilege, rotation, and secret scanning. Treat leaked secrets as compromised and rotate them.
9. Supply-chain security includes dependency provenance, lockfiles, maintainer/release trust, CI permissions, build integrity, SBOM and vulnerability response—not merely updating packages.
10. Security tests should combine code review, automated static/dependency/secrets scans, dynamic tests, authorization regression tests, and manual threat-driven verification.

## OWASP Top 10:2025
- A01 Broken Access Control (SSRF is included in this category)
- A02 Security Misconfiguration
- A03 Software Supply Chain Failures
- A04 Cryptographic Failures
- A05 Injection
- A06 Insecure Design
- A07 Authentication Failures
- A08 Software or Data Integrity Failures
- A09 Security Logging and Alerting Failures
- A10 Mishandling of Exceptional Conditions

## Core threat patterns
### Access control / IDOR / BOLA
- Never rely on hidden UI controls or client-supplied user/tenant IDs.
- Derive identity from the verified server-side session/token.
- Authorize object ownership, tenant membership, and action on every request.
- Deny by default; use least privilege.
- Test user A cannot read/update/delete user B's records by changing IDs, nested IDs, filters, exports, or bulk endpoints.

### Injection / XSS / SQL
- Parameterize SQL; do not concatenate untrusted values into SQL or shell commands.
- Validate types, bounds, formats and business semantics server-side.
- Render untrusted data as text; encode for the exact output context.
- If rich HTML is a product requirement, sanitize with a maintained library such as DOMPurify; do not sanitize then mutate unsafely.
- Avoid eval, Function constructors, unsafe HTML sinks and dynamic shell invocation.

### CSRF
- For cookie-authenticated state changes, use framework CSRF protection or synchronizer/double-submit token patterns as appropriate.
- Validate Origin/Referer where applicable; use SameSite cookies as defense-in-depth.
- Do not use GET for state changes.
- CORS is not a CSRF defense.

### SSRF
- Prefer fixed server-side destinations over user-supplied URLs.
- If arbitrary URLs are essential, allow-list schemes/domains, reject private/reserved IP ranges, resolve and validate all A/AAAA results, re-check after redirects, and defend against DNS rebinding.
- Apply network egress controls; application validation alone is insufficient.
- Never expose cloud metadata or internal control-plane endpoints.

### Misconfiguration / secrets / cryptography
- Remove default credentials, debug endpoints, verbose errors and unused services.
- Enforce HTTPS/TLS and secure headers based on application requirements.
- Use maintained cryptographic libraries and sound key management; do not invent algorithms.
- Keep secrets out of source, client bundles, logs, screenshots and issue trackers.
- Scope CI tokens and deployment credentials narrowly; prefer short-lived workload identity where supported.

### Supply chain / integrity
- Commit lockfiles and use reproducible, reviewed dependency updates.
- Pin critical CI actions/dependencies to immutable references where practical.
- Review package ownership, install scripts, transitive dependencies and release provenance.
- Generate an SBOM for higher-risk/release workflows.
- Protect build pipelines, artifacts, signing keys and deployment permissions.
- Have a process to assess, patch, mitigate or remove vulnerable dependencies.

### Logging / exceptional conditions
- Log authentication, authorization failures, privileged changes, secret access and security-relevant business events.
- Never log passwords, raw session IDs, access/refresh tokens, OTPs or recovery codes.
- Protect logs from tampering and restrict access/retention.
- Fail closed on authorization, signature, validation and policy evaluation errors.
- Ensure partial failures do not leave money, permissions or records in inconsistent states; use transactions and idempotency where appropriate.
- Return safe error messages to clients; keep diagnostic detail in protected logs.

## MATUDI project security gate
Before implementation, classify the 14 MATUDI PES layers Required / Optional / N/A. For a public app with accounts and stored user data, authorization, secrets, HTTPS, rate limiting, logs, backups/recovery and privacy controls are normally Required. Then execute the five QA gates: debugging, independent code review, security, accessibility, and browser/E2E. Add threat-specific tests; a green scanner is not proof of security.

## Sources
- OWASP Top 10:2025: https://top10.owasp.org/
- OWASP Developer Guide / Top 10: https://devguide.owasp.org/en/02-foundations/05-top-ten/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
- OWASP ASVS index (5.0.x mapping): https://cheatsheetseries.owasp.org/IndexASVS.html
- OWASP Secure Application Development: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Application_Development_Cheat_Sheet.html
- OWASP XSS Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- OWASP Injection Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html
- OWASP Proactive Controls: https://cheatsheetseries.owasp.org/IndexProactiveControls.html

## Not tested
No target application or repository was supplied for a security audit. No penetration test, DAST, SAST, dependency scan, secret scan, SSRF test, access-control regression test, CI hardening, CSP rollout or production configuration review was executed. This is research and a reusable baseline, not a security certification.
