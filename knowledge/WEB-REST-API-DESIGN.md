# REST API Design

**Status:** PARTIALLY VERIFIED — standards and vendor guidance reviewed; no implementation tested.

## Contract first
Define resource URIs, methods, request/response schemas, validation, status codes, authentication, authorization, pagination, versioning, retry behavior and rate limits. Use OpenAPI when a machine-readable contract benefits documentation, client generation or contract tests.

## HTTP method semantics
| Method | Intended use | Safe | Idempotent |
|---|---|---:|---:|
| GET | Retrieve | Yes | Yes |
| HEAD | Retrieve headers | Yes | Yes |
| POST | Create or invoke operation | No | Not inherently |
| PUT | Replace/create target representation | No | Yes |
| PATCH | Partial modification | No | Not inherently |
| DELETE | Remove resource | No | Yes |

Idempotency means repeating a request has the same intended server effect; response codes need not be identical. For payments, orders and other non-idempotent operations, use a scoped idempotency key or equivalent persisted deduplication.

## Resource and response design
- Prefer resource nouns and standard methods.
- Return stable representations, not arbitrary database internals.
- Use status codes appropriately: 200, 201, 202, 204, 400, 401, 403, 404, 409, 422, 429 and 5xx.
- Distinguish unauthenticated (401) from authenticated-but-forbidden (403). Consider 404 when revealing resource existence creates an enumeration risk.
- Validate types, lengths, ranges, formats and allowed values at the boundary. Database constraints remain the final integrity guard.

## Pagination
Offset/limit is simple for small lists, but large offsets can be costly and concurrent writes can shift page boundaries. Cursor/keyset pagination is often more stable for large feeds. Use deterministic ordering with a unique tie-breaker (for example created_at plus id), cap page size, and allowlist sort fields. Never concatenate arbitrary client input into SQL.

## Versioning and reliability
Prefer additive backward-compatible changes. Version only when breaking changes cannot be avoided. Apply timeouts and bounded retries; retry transient failures only, use exponential backoff with jitter, and respect Retry-After. Do not blindly retry non-idempotent writes. Add request IDs and structured server-side logs.

## Sources
- https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design
- https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-implementation
- https://www.rfc-editor.org/rfc/rfc9110.html
- https://spec.openapis.org/oas/latest.html

## QA
- [ ] Method semantics and status codes are correct
- [ ] Input is schema-validated and bounded
- [ ] Pagination has deterministic ordering and maximum page size
- [ ] Authorization is checked for every resource and operation
- [ ] Retries cannot duplicate business effects
- [ ] Errors are stable and reveal no internals
- [ ] Contract tests cover success, validation, unauthorized, forbidden, not-found and conflict cases