# Threat Modeling & Application Security Testing

**Status:** PARTIALLY VERIFIED

## Threat modeling
1. Define assets: accounts, personal data, payments, business records, secrets and infrastructure.
2. Identify actors: anonymous/authenticated users, admins, tenants, third parties and maintainers.
3. Draw data flows and trust boundaries.
4. Enumerate entry points: routes, APIs, webhooks, uploads, OAuth callbacks, jobs, admin tools and CI.
5. Identify abuse cases; STRIDE can classify threats but does not replace domain-specific analysis.
6. Rank likelihood/impact, assign owners and mitigations.
7. Convert mitigations into testable requirements and regression tests.
8. Revisit when architecture, data, dependencies or threat landscape changes.

## Verification layers
- Code review: unsafe sinks, authorization, validation, secrets and error paths.
- SAST: source analysis; can miss runtime/configuration issues and produce false positives.
- SCA: dependency risk; does not prove exploitability or safety.
- Secret scanning: detect credentials; rotate confirmed exposures.
- DAST: test a running app with carefully scoped data and authenticated flows.
- Authorization tests: multi-user and multi-tenant boundaries.
- Manual testing: business logic, abuse cases, SSRF, races, recovery and exceptional paths.

## Release gate
- No known exploitable critical/high issue left without explicit risk decision.
- Authorization regression tests cover sensitive objects/actions.
- Secrets and dependency scan findings reviewed.
- Error paths fail closed and preserve transactional consistency.
- Logs exclude secrets and support incident investigation.
- Backup/restore tested for critical persistent data.
- Deployed TLS, cookies and security headers reviewed.
- Findings, evidence, exclusions and residual risks recorded.

## Sources
- https://cheatsheetseries.owasp.org/IndexASVS.html
- https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Secure_Application_Development_Cheat_Sheet.html

## Not tested
No threat model, scan, penetration test or release gate was executed.
