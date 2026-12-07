# GitHub Actions — CI Architecture

**Status:** PARTIALLY VERIFIED

## Role
GitHub Actions runs repository automation from workflow files in .github/workflows/. Use it for PR validation, main-branch checks, scheduled scans and artifact production.

Official docs:
- Workflow syntax: https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions
- Security hardening: https://docs.github.com/en/actions/reference/security/secure-use
- Playwright CI: https://playwright.dev/docs/ci

## Recommended workflow split
1. Pull-request workflow: fast required checks; no deployment secrets.
2. Main workflow: full validation and build after merge.
3. Scheduled workflow: dependency and security checks where supported.
4. Release/deploy workflow: separate protected workflow, only when explicitly needed.

Avoid one enormous workflow with unrelated permissions and failure policies.

## Triggers and concurrency
Use pull_request for PR validation and push for main verification. Consider workflow_dispatch for controlled manual runs and schedule for periodic checks. Cancel superseded PR runs when safe. Do not cancel release or migration workflows without understanding side effects.

## Deterministic builds
Commit the correct lockfile. Use clean/frozen installation (npm ci for npm projects). Pin runtime versions intentionally. Build from a clean checkout. Record useful outputs as artifacts. Never rely on untracked local machine state.

## Permissions and untrusted code
Declare minimum GITHUB_TOKEN permissions. Most test workflows need read-only repository access. Do not grant write-all by default. Never expose secrets to untrusted fork PR code. Be especially careful with pull_request_target because it runs in a privileged context. Do not interpolate untrusted event fields directly into shell commands.

## Action supply chain
Prefer supported workflow dependency lockfiles. Otherwise pin third-party actions to verified full commit SHAs and document the upstream release. Tags are mutable. Keep pins current through a reviewed update process.

Reference: https://docs.github.com/en/actions/reference/security/secure-use

## Cache safety
Cache package-manager downloads where useful. Do not treat caches as trusted build artifacts. Avoid cache keys that let untrusted workflows poison data later consumed by privileged workflows. A cache miss must not break correctness.

## Billing
Actions minutes and storage depend on account, repository visibility and plan. Check current limits before adding large matrices or frequent schedules.

## Verification
No workflow was created, run or enabled. No settings, permissions, branch rules or secrets were changed. PARTIALLY VERIFIED.
