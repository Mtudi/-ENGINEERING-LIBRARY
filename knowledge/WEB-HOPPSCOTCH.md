# Hoppscotch — API Development and Testing Client

- **Category:** WEB / LIB
- **Status:** Reviewed; optional
- **Evidence:** PARTIALLY VERIFIED
- **Checked:** 2026-12-07 UTC
- **Official app:** https://hoppscotch.io/
- **Source:** https://github.com/hoppscotch/hoppscotch
- **License:** MIT

## Purpose
An open-source API development ecosystem with web, desktop, and CLI options.

## Potential MATUDI use
- Manually inspect REST and GraphQL endpoints.
- Send requests with headers, query parameters, and bodies.
- Inspect status codes and response payloads during backend integration.
- Keep API exploration separate from application UI code.

## Limitations and cautions
- An API client does not replace automated integration tests or server-side validation.
- Hosted, desktop, and self-hosted modes have different data-handling implications; inspect the mode and its privacy model before use.
- Never paste production credentials or personal data into an unreviewed hosted tool.
- Confirm exact free-tier and deployment limits from current official documentation before relying on them.

## Verification
- **Confirmed:** public repository, MIT license, and documented API-client ecosystem.
- **Not tested:** requests, authentication flows, local deployment, or privacy/security behavior.
- **Decision:** optional utility; no reason to add it to static-only projects.
