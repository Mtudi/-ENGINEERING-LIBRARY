# CI Security & Quality Gates

**Status:** PARTIALLY VERIFIED

## Minimum viable gates
For a typical JS web project:
1. Secret scanning and credential leak prevention.
2. Dependency vulnerability review (SCA).
3. Lint and type checks where configured.
4. Unit/component tests.
5. Production build.
6. Playwright smoke tests for critical flows.
7. SAST/code scanning where supported by language and repository eligibility.

OWASP recommends progressive adoption; its overview prioritizes secrets scanning, SCA and branch protection/SAST before more advanced controls.

References:
- https://owasp.github.io/DevSecOpsGuideline/0-Intro/0-2-Overview/
- https://owasp.org/projects/devsecops-guideline
- https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-code-scanning

## Secure the workflow itself
- Least-privilege token permissions.
- Full-SHA pinning or approved dependency lockfiles for actions.
- No secrets in logs, artifacts or traces.
- Separate untrusted PR validation from privileged deployment.
- Review third-party actions as executable supply-chain dependencies.
- Keep runner images and tools maintained.
- Restrict artifact access and retention.

## Severity policy
Define a project-specific policy. Block confirmed critical issues and exploitable high-severity findings in production paths. Review medium findings and record accepted risk with owner and expiry. Tune false positives without suppressing meaningful issues. Every suppression needs rationale, scope and review date.

## SAST, SCA and DAST
SAST analyzes source or compiled code without a running app. SCA identifies known dependency vulnerabilities and license risks. DAST tests a running app externally and needs a controlled environment. They are complementary; none proves an app secure.

## CodeQL eligibility caveat
Availability depends on repository visibility/ownership and product entitlements. Confirm current eligibility before making CodeQL a required gate. Public repositories are generally eligible; private repositories may require qualifying GitHub Code Security plans.

## References
- OWASP DevSecOps maturity: https://owasp.github.io/DevSecOpsGuideline/about/
- GitHub CodeQL: https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-code-scanning
- GitHub secure use: https://docs.github.com/en/actions/reference/security/secure-use

## Verification
No security tool was enabled and no repository scan was performed. PARTIALLY VERIFIED.
