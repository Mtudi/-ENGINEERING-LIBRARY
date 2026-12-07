# Round 10 — Testing Automation & CI/CD

**Status:** PARTIALLY VERIFIED  
**Research date:** 2026-12-07

## Objective
Build a reusable, proportionate test and delivery pipeline: fast feedback on every change, browser-level confidence for critical journeys, and secure automation—not maximum tool count.

## Architecture decision
Use layered validation:
1. Static checks: lint, formatting, type checks where applicable.
2. Unit/component tests: Vitest for isolated JS/TS logic and UI behavior.
3. Integration tests: exercise API, persistence and service boundaries with controlled dependencies.
4. Browser E2E: Playwright for a small set of high-value user journeys.
5. Build verification: clean production build and artifact inspection.
6. Security: secret scanning, SCA, SAST where supported, and DAST only against a controlled running environment.

Do not duplicate every unit test as E2E. E2E is slower and more operationally fragile; reserve it for integration and user-visible risks.

## Tool decisions
- GitHub Actions — CORE for repository-native CI, PR checks and scheduled jobs.
- Vitest — RECOMMENDED for JS/TS unit and component tests, especially Vite projects.
- Playwright — RECOMMENDED for browser E2E and cross-browser coverage.
- CodeQL — CONDITIONAL on language support, repository eligibility and current plan.
- Secret scanning and dependency scanning — CORE security controls; select eligible GitHub-native or equivalent tools.
- DAST — LATER / CONDITIONAL; requires a controlled test environment.

## Pipeline stages
**Pull request:** checkout → deterministic dependency install → lint/typecheck → unit tests → production build → dependency/secret checks → targeted Playwright smoke tests → diagnostic artifacts on failure.

**Main branch:** repeat required checks → broader E2E → build immutable artifact. Deployment is outside this round.

**Scheduled:** broader browser matrix, dependency freshness, security scans, accessibility and performance smoke tests where justified.

## Quality gates
- Block merge on required-check failure, broken build, critical test failure or unresolved high-severity security findings under the project's policy.
- Retries diagnose instability; they do not make unreliable tests trustworthy.
- A check skipped due to missing secrets/services is skipped, not passed.
- Use deterministic test data, isolated state and cleanup.
- Keep logs/traces useful without exposing credentials or personal data.

## CI security
- Declare least-privilege GITHUB_TOKEN permissions.
- Treat fork PR code as untrusted; do not expose secrets to it.
- Pin third-party actions to verified full commit SHAs or use an approved workflow dependency lockfile where supported.
- Do not run untrusted PR code in privileged workflows.
- Never interpolate untrusted event fields directly into shell commands.
- Restrict artifact access and retention; separate test and deployment credentials.

## Cost and resource controls
Start with Linux and one browser for PR smoke tests. Add Firefox/WebKit when compatibility risk justifies it. Install only required browser binaries. Cache package downloads carefully. Cancel superseded PR runs when safe. Keep worker count within runner CPU/RAM limits. Avoid full browser matrices on documentation-only changes unless justified.

## MATUDI reuse
For static HTML/CSS/JS: test meaningful logic and critical navigation/forms/audio/menu interactions. For Three.js/GSAP: test pure math/state deterministically, browser loading and interactions with Playwright, and manually profile real devices. Headless CI cannot certify mobile GPU, thermal or battery performance.

## References
- GitHub Actions security: https://docs.github.com/en/actions/reference/security/secure-use
- GitHub workflow syntax: https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions
- Playwright CI: https://playwright.dev/docs/ci
- Playwright best practices: https://playwright.dev/docs/best-practices
- Vitest Browser Mode: https://vitest.dev/guide/browser/
- CodeQL: https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-code-scanning
- OWASP DevSecOps: https://owasp.org/projects/devsecops-guideline
- OWASP overview: https://owasp.github.io/DevSecOpsGuideline/0-Intro/0-2-Overview/
- NIST SP 800-204D: https://csrc.nist.gov/pubs/sp/800/204/d/final

## Community signal
A 2026 Reddit report describes a small Playwright E2E suite catching integration/configuration bugs missed by unit tests. It is anecdotal, not a benchmark: https://www.reddit.com/r/developers/comments/1ul227s/so_this_is_what_it_feels_like_to_have_automated/
Vitest/Jest preference depends on ecosystem and project constraints; community discussion is not technical proof: https://www.reddit.com/r/javascript/comments/1kswpsf/askjs_vitest_or_jest/

## Verification record
Research and documentation only. No workflow was created or executed, no app test suite was added, no security scan was run, no branch protection was changed, and no deployment occurred. PARTIALLY VERIFIED.
