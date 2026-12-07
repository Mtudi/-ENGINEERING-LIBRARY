# Secrets & Software Supply Chain Security

**Status:** PARTIALLY VERIFIED

## Secrets
- Never commit credentials, API keys, signing keys or production tokens.
- Keep server-only secrets out of client-prefixed environment variables and browser bundles.
- Use secret stores; restrict access by workload/environment.
- Prefer short-lived credentials/workload identity where supported.
- Rotate on exposure; deleting a secret from the latest commit does not remove it from history, forks, logs or caches.
- Add secret scanning to local workflows and CI; never print secrets in logs.

## Dependency and build integrity
- Commit lockfiles; review dependency changes and install scripts.
- Track direct/transitive dependencies, maintainers, provenance and package ownership.
- Use vulnerability alerts/scanning, then assess exploitability and reachable code.
- Pin critical CI actions to immutable references where practical.
- Apply least privilege to CI tokens and deployment permissions.
- Generate SBOMs where risk or customer requirements justify it.
- Protect build pipelines, artifacts, signing keys and deployment identity.
- Maintain a patch/mitigate/remove/rebuild response process.

## Threat model
Include package registry, maintainer account, source repo, CI workflow, build runner, artifact store, release signing, deployment identity and runtime dependencies as trust boundaries.

## Sources
- https://cheatsheetseries.owasp.org/cheatsheets/Software_Supply_Chain_Security_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Dependency_Graph_SBOM_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html

## Not tested
No secret scan, dependency scan, SBOM or CI audit was performed.
