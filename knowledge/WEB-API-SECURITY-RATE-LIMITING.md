# API Security & Rate Limiting

**Status:** PARTIALLY VERIFIED — threat guidance reviewed; no penetration or rate-limit test performed.

## Threat model
Use OWASP API Security Top 10 (2023) as a baseline:
- Broken Object Level Authorization (BOLA)
- Broken Authentication
- Broken Object Property Level Authorization
- Unrestricted Resource Consumption
- Broken Function Level Authorization
- Unrestricted access to sensitive business flows
- SSRF
- Security misconfiguration
- Improper inventory management
- Unsafe consumption of APIs

## Practical controls
- Enforce object-level and function-level authorization server-side.
- Validate and bound inputs: array sizes, strings, numeric ranges, filters and uploaded files.
- Use parameterized SQL; never concatenate untrusted input into SQL.
- Allowlist sortable/filterable fields.
- Set request body, upload, execution and pagination limits.
- Apply outbound timeouts and protect against SSRF with destination allowlists and network controls.
- Keep secrets server-side; rotate exposed credentials.
- Use HTTPS, secure session handling, least-privilege database roles and structured security logs.
- Never return internal stack traces, SQL statements or secret values.

## Rate limiting
Choose keys and policies based on operation:
- IP address for anonymous abuse protection (beware shared NAT)
- User/account for authenticated quotas
- Tenant/API key for customer plans
- Endpoint-specific limits for expensive operations
- Global concurrency/queue limits for costly background work

Token bucket is a common model: it permits a configured burst while enforcing a sustained refill rate. Fixed and sliding windows are alternatives with different boundary behavior.

Return HTTP 429 when a caller exceeds a limit. Include Retry-After when retry time is known. Clients should use bounded exponential backoff with jitter and avoid retry storms. Rate limiting is not authorization and does not replace business-flow controls.

## Supabase Auth
Supabase publishes endpoint-specific Auth limits; some are configurable and some fixed. Values depend on provider and configuration and can change. Recheck live documentation during implementation instead of hardcoding current limits in long-lived design docs.

## Abuse observability
Log request ID, actor/tenant identifier where safe, route, outcome, latency, rate-limit decision and security events. Do not log passwords, access tokens, secret keys or unnecessary personal data. Alert on anomalous patterns and repeated authorization failures.

## Sources
- https://owasp.org/www-project-api-security/
- https://api-security.owasp.org/editions/2023/en/0x11-t10/
- https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/
- https://supabase.com/docs/guides/security/product-security
- https://supabase.com/docs/guides/auth/rate-limits
- https://www.rfc-editor.org/rfc/rfc6585.html

## QA
- [ ] BOLA tested with two separate users
- [ ] Property-level and function-level permissions tested
- [ ] Payload, pagination and upload limits enforced
- [ ] SQL and filter injection reviewed
- [ ] 429 and Retry-After behavior verified
- [ ] Retry/backoff behavior bounded
- [ ] Secrets and personal data excluded from logs
- [ ] SSRF and outbound integrations reviewed