# Browser Security — XSS, CSRF, CSP & Trusted Types

**Status:** PARTIALLY VERIFIED

## XSS
XSS occurs when untrusted data is interpreted as executable browser content.
- Prefer text-oriented DOM APIs such as textContent over innerHTML.
- Use framework auto-escaping correctly; avoid unsafe escape hatches.
- Encode output for the exact HTML/attribute/URL/JS/CSS context.
- If users must author HTML, use a maintained sanitizer such as DOMPurify.
- Never assume input validation alone prevents XSS.
- Avoid eval, Function, inline event handlers and unsafe dynamic code.

## CSP
Content-Security-Policy restricts allowed sources and execution behavior. Deploy a policy tailored to the app, ideally starting with Report-Only, reviewing violations, then enforcing. Prefer nonces or hashes for scripts; avoid broad unsafe-inline/unsafe-eval exceptions. CSP is defense-in-depth and does not fix unsafe DOM sinks or server-side injection.

## Trusted Types
Where supported, Trusted Types can constrain covered DOM injection sinks to values produced by trusted policies. It does not sanitize by itself; policy implementation must be safe and browser support must be checked.

## CSRF
- Protect cookie-authenticated state-changing requests with framework CSRF protection or an appropriate token pattern.
- Use SameSite cookies as defense-in-depth, not the only control in every deployment.
- Validate Origin/Referer where suitable.
- Never mutate state through GET.
- CORS controls browser cross-origin access; it is not a CSRF defense.

## Other browser controls
- HTTPS and HSTS after validating deployment and subdomain implications.
- Frame-ancestors / X-Frame-Options strategy to mitigate clickjacking.
- Referrer-Policy and restrictive Permissions-Policy where appropriate.
- Secure, HttpOnly and SameSite cookies.
- Avoid exposing secrets in HTML, JavaScript bundles, source maps, client storage or logs.

## Sources
- OWASP XSS Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- OWASP CSRF Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
- OWASP CSP: https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html
- OWASP HTTP Headers: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html

## Not tested
No browser app, CSP policy, CSP report endpoint, Trusted Types policy or CSRF flow was configured or tested.
