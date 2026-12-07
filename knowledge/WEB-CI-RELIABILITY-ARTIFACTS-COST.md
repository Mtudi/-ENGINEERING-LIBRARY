# CI Reliability, Artifacts & Cost Control

**Status:** PARTIALLY VERIFIED

## Reliability
- Make jobs deterministic and independent where possible.
- Set explicit timeouts for jobs and external operations.
- Avoid arbitrary sleeps; wait for observable readiness conditions.
- Isolate test data and prevent shared-environment mutation.
- Keep retries low and visible; track retry rate as a flakiness signal.
- Separate product failures from infrastructure failures.
- Preserve logs and diagnostics needed to reproduce failures.
- Do not allow failed required jobs to be ignored by branch protection.

## Artifacts
Useful artifacts include Playwright HTML reports, trace ZIPs for failed/retried tests, diagnostic screenshots, build output, test reports and coverage reports. Do not upload secrets, production database dumps, personal data or unrestricted browser profiles. Set retention based on diagnostic value and sensitivity.

Playwright recommends trace collection on first retry rather than every test because always-on tracing is performance-heavy:
https://playwright.dev/docs/best-practices

## Caching
Cache package downloads rather than blindly caching generated outputs. Include lockfile/runtime/platform inputs in keys where relevant. A cache miss must not break correctness; clean installation and build must still work.

## Metrics
Track queue time, setup/install duration, test duration by suite, failure/retry rate, artifact size/retention, cache hit rate and minutes consumed where billing applies.

## Optimization order
1. Remove redundant work.
2. Make tests deterministic and parallelize independent suites within runner limits.
3. Cache safe dependency downloads.
4. Split slow suites by risk and trigger.
5. Only then consider larger runners or complex matrices.

More parallelism is not automatically faster; CPU/RAM contention can increase timeouts and flaky outcomes.

## Mobile and 3D limitation
Headless browser CI can validate DOM behavior and loading states, but cannot certify real mobile GPU performance, thermals, battery, touch ergonomics or device-specific rendering. Keep a manual device QA record for Three.js and animation-heavy projects.

## Verification
No pipeline metrics or cost measurements were collected. PARTIALLY VERIFIED.
