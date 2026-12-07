# SSRF, IDOR & Broken Access Control

**Status:** PARTIALLY VERIFIED

## Broken access control / IDOR / BOLA
Authorization must be enforced server-side for every resource and action; hidden UI controls are not access control.
- Derive actor identity from a verified session/token, not request body.
- Check ownership, tenant membership, role and action permission on every request.
- Apply checks to read, create, update, delete, export, search, nested resources and bulk endpoints.
- Deny by default and use least privilege.
- Add regression tests with at least two users and tenants.

## SSRF
- Prefer fixed destinations or strict host allow-lists.
- Allow only required schemes, normally HTTPS.
- Resolve DNS and validate all IPv4/IPv6 results against loopback, private, link-local, multicast and reserved ranges.
- Revalidate after redirects; disable redirects for untrusted destinations where possible.
- Defend against DNS rebinding and alternate IP encodings.
- Enforce network egress restrictions and isolate fetch workers.
- URL parsing alone is insufficient.

## Sources
- https://top10.owasp.org/
- https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html

## Not tested
No live endpoints or authorization policies were tested.
