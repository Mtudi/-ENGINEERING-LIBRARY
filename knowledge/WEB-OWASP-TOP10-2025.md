# OWASP Top 10:2025 — Developer Reference

**Status:** PARTIALLY VERIFIED

## Categories
1. A01 Broken Access Control — unauthorized access to objects, functions, tenant data; SSRF is included here in 2025.
2. A02 Security Misconfiguration — insecure defaults, cloud/server/browser configuration, unnecessary features, verbose errors.
3. A03 Software Supply Chain Failures — compromised or vulnerable dependencies, build systems, distribution and update processes.
4. A04 Cryptographic Failures — weak algorithms, poor key handling, missing encryption, insecure randomness or exposure of sensitive data.
5. A05 Injection — untrusted input interpreted as SQL, commands, markup, templates or other executable syntax.
6. A06 Insecure Design — missing security requirements, abuse cases, limits and safe business workflows.
7. A07 Authentication Failures — weak credential, session, identity and recovery controls.
8. A08 Software or Data Integrity Failures — untrusted updates, unsafe deserialization, unverified artifacts and integrity assumptions.
9. A09 Security Logging and Alerting Failures — insufficient or unsafe event capture, monitoring and response.
10. A10 Mishandling of Exceptional Conditions — unsafe failure paths, inconsistent state, fail-open behavior and information leaks.

## How to use it
- Use as an awareness and prioritization map.
- Map requirements to OWASP ASVS 5.0.x for verification.
- Build a threat model for the actual app, data, actors, trust boundaries and abuse cases.
- Select controls and tests based on risk and architecture.
- Do not claim compliance because the ten headings were reviewed.

## 2021 → 2025 changes worth remembering
- Security Misconfiguration moved to A02.
- Vulnerable and Outdated Components expanded into Software Supply Chain Failures (A03).
- SSRF moved into Broken Access Control (A01).
- Mishandling of Exceptional Conditions is new at A10.

## Sources
- https://top10.owasp.org/
- https://devguide.owasp.org/en/02-foundations/05-top-ten/
- https://cheatsheetseries.owasp.org/IndexASVS.html

## Not tested
Awareness framework only; no application-specific assessment.
