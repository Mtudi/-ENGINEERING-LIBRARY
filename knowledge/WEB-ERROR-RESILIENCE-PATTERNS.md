# Error Handling & Resilience Patterns

**Status:** PARTIALLY VERIFIED

## First principle: classify failures
- Validation/business errors: expected outcomes; return actionable, safe feedback.
- Authentication/authorization errors: deny safely; do not leak sensitive details.
- Transient dependency errors: may recover; bounded retry can be appropriate.
- Permanent/configuration/programming errors: fail fast and alert; retries usually worsen noise.

## Remote-call baseline
1. Set a timeout/deadline for every outbound call.
2. Bound attempts and total elapsed time.
3. Retry only failures classified as transient.
4. Use exponential backoff with jitter; respect Retry-After.
5. Ensure operations are idempotent or use idempotency keys before retrying side effects.
6. Avoid retries at multiple nested layers; retry counts multiply.
7. Log correlation IDs and dependency context without secrets or personal data.

## Patterns
- **Retry with backoff:** temporary fault, bounded attempts, safe repeat.
- **Circuit breaker:** repeated failures indicate a dependency is unhealthy; stop calls temporarily. Typical states: closed, open, half-open.
- **Bulkhead:** isolate resource pools or workloads so one failing dependency does not exhaust all capacity.
- **Fallback / graceful degradation:** provide a safe reduced function only when the fallback is semantically correct; stale or fabricated data can be worse than an explicit error.
- **Dead-letter queue:** preserve messages that cannot be processed after bounded attempts for investigation/replay.

## Important distinction
Retry attempts to make a transient operation succeed. Circuit breaker prevents repeated calls to a dependency likely to keep failing. They solve different problems and may be combined carefully.

## Anti-patterns
- Infinite retries or immediate retry loops.
- Retrying non-idempotent writes without deduplication.
- Nested retry policies with multiplicative traffic.
- Timeouts longer than the caller's useful deadline.
- Circuit breakers around every local function.
- Swallowing errors and returning success-shaped defaults.

## Sources
- [Microsoft — Transient Fault Handling](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)
- [Microsoft — Circuit Breaker](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
- [AWS — Retry with Backoff](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/retry-backoff.html)
- [AWS — Circuit Breaker](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html)
- [Microsoft — Retry Storm Antipattern](https://learn.microsoft.com/en-us/azure/architecture/antipatterns/retry-storm/)

## Gaps
No fault injection, load test, retry policy, circuit breaker, or queue was implemented. Exact timeout and retry values must be derived from each service's latency SLO and operation semantics.
