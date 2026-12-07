# CDN, DNS, HTTPS & Cache Strategy

**Status:** PARTIALLY VERIFIED

## Responsibilities
- DNS maps names to destinations.
- Proxy/CDN routes web traffic through an edge network when enabled.
- TLS encrypts connections and authenticates endpoints.
- Cache policy controls which responses can be reused and for how long.

## Cache strategy
Good candidates: fingerprinted JS/CSS, versioned images/fonts/GLB/KTX2 assets and public immutable downloads.

Use conservative or bypass caching for authenticated/personalized responses, session-cookie responses, private user data and frequently changing APIs. A common approach is long-lived immutable caching for content-hashed assets and short/no-cache behavior for HTML entry points. Keep old asset versions available long enough for clients with cached HTML.

## 3D asset delivery
Version URLs, set correct MIME types, optimize before upload, lazy-load noncritical scenes, cache public immutable assets and test cold-load behavior on target networks.

## DNS and proxying
Proxied web records route traffic through the CDN. DNS-only records resolve directly and bypass the CDN proxy. Keep mail and verification records configured according to record type and provider instructions.

## TLS
Secure both visitor-to-edge and edge-to-origin connections. If using Cloudflare Origin CA, configure the origin and use Full (strict) mode only when the origin certificate is trusted by Cloudflare. Origin CA is not a browser-facing certificate when traffic bypasses Cloudflare. Avoid treating Flexible TLS as a substitute for securing the origin.

## Failure cases
- Caching private HTML/API responses can leak data.
- Aggressive HTML caching can reference deleted assets.
- Incorrect proxy status can expose the origin or bypass CDN protections.
- Edge TLS can work while origin TLS is misconfigured.
- Stale cache can hide newly deployed assets.

## Sources
- Cloudflare cache overview: https://developers.cloudflare.com/cache/get-started/
- Cache Rules: https://developers.cloudflare.com/cache/how-to/cache-rules/
- Proxy status: https://developers.cloudflare.com/dns/proxy-status/
- SSL/TLS: https://developers.cloudflare.com/ssl/
- Origin CA: https://developers.cloudflare.com/ssl/origin-configuration/origin-ca/

No DNS, CDN or certificate settings were modified.
