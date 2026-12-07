# Engineering Quality Gates

Apply proportionally to project risk. Mark each layer Required, Optional, or Not Applicable and attach evidence.

## MATUDI PES — 14 readiness layers

| # | Layer | Evaluation |
|---:|---|---|
| 1 | UI/UX | Usability, responsiveness, interaction states |
| 2 | Database | Data model, migrations, integrity, queries |
| 3 | Authentication | Identity and session lifecycle |
| 4 | Authorization | Roles, permissions, resource access |
| 5 | Secrets | Storage, exposure prevention, rotation |
| 6 | Hosting | Runtime, platform configuration, limits |
| 7 | HTTPS | TLS and secure transport |
| 8 | Rate limiting | Abuse resistance and request controls |
| 9 | Logging | Useful, safe operational events |
| 10 | Backups | Scope, frequency, retention, restore test |
| 11 | Recovery | Failure handling, rollback, recovery plan |
| 12 | Monitoring | Availability, errors, performance signals |
| 13 | Compliance & Privacy | Data minimization, consent, retention |
| 14 | Deployment | Reproducible release and rollback |

## Five QA gates
1. **Debugging:** reproduce, isolate root cause, fix, regression-check.
2. **Code Review:** correctness, maintainability, dependencies, failure paths.
3. **Security:** trust boundaries, validation, data exposure, abuse cases.
4. **Accessibility:** semantics, keyboard, focus, labels, contrast, reduced motion.
5. **Browser / E2E:** supported browsers, viewports, critical journeys, real devices when available.

For each gate record status (Passed / Failed / Blocked / Not Run), date, environment, checks, evidence, and remaining risks.

A successful build is not proof of runtime correctness. Do not claim Production Ready without evidence for applicable layers and gates.
