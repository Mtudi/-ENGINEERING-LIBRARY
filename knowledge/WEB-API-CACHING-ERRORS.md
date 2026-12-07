# API Caching & Error Handling

**Status:** PARTIALLY VERIFIED — standards reviewed; no cache configuration or error contract tested.

## Caching is a correctness and privacy decision
Caching reduces latency, bandwidth and origin load, but a wrong cache key or scope can expose one user's response to another. Consider browser/private cache, shared proxy/CDN cache, application cache and database/query cache separately.

For each response define freshness, validation, invalidation and whether it may be stored at all.

## HTTP cache controls
Understand Cache-Control directives (max-age, s-maxage, no-cache, no-store, private, public, must-revalidate), validators (ETag, Last-Modified), conditional requests and Vary.

No-cache does not mean "do not store"; it requires revalidation. No-store is intended to prevent storage.

Authenticated and tenant-specific responses need special care. A shared cache must not reuse an authenticated response across users unless protocol requirements and explicit response directives permit it. For sensitive personal data, default to private/no-store unless a reviewed design says otherwise.

## Invalidation
- TTL: simple, but stale data remains until expiry.
- Explicit invalidation: fresher, but invalidation paths can be missed.
- Versioned keys: useful for immutable or generation-based content.
- ETags/conditional requests: reduce transfer when a representation has not changed.

Document acceptable staleness and which events invalidate each cache.

## Error contract
RFC 9457 Problem Details is a standard machine-readable HTTP API error format. It defines fields such as type, title, status, detail and instance, with extension fields for application-specific codes or validation information.

Illustrative JSON response:

    {
      "type": "https://api.example.com/problems/validation",
      "title": "Request validation failed",
      "status": 422,
      "detail": "One or more fields are invalid.",
      "code": "VALIDATION_FAILED",
      "requestId": "req_..."
    }

Keep client-facing errors stable and safe; keep diagnostics in protected logs. Never expose stack traces, database credentials, raw SQL or tokens. Distinguish validation, unauthenticated, forbidden, missing, conflict, rate-limited and unexpected server failures.

## Sources
- https://www.rfc-editor.org/rfc/rfc9111.html
- https://www.rfc-editor.org/rfc/rfc9457.html
- https://www.rfc-editor.org/rfc/rfc9110.html

## QA
- [ ] Cache key includes all representation dimensions
- [ ] Private data cannot enter a shared cache accidentally
- [ ] Cache-Control and Vary are tested
- [ ] ETag/conditional request behavior is correct where used
- [ ] Invalidation and acceptable staleness documented
- [ ] Error shape and codes are consistent
- [ ] Client errors reveal no internal secrets or stack traces