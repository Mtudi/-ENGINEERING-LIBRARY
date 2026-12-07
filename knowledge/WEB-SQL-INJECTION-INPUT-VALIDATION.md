# Injection Prevention & Input Validation

**Status:** PARTIALLY VERIFIED

Keep data separate from executable instructions. Use parameterized SQL or safe ORM APIs; never concatenate untrusted values into SQL or shell commands. Dynamic identifiers require strict server-side allow-lists. Validate server-side types, bounds, formats, canonicalization and business semantics. Validate uploaded files by size, extension, actual content/signature, storage isolation and processing pipeline. Treat external API responses, webhooks, files and imports as untrusted. Avoid shell execution; if unavoidable, use a fixed executable and structured arguments without shell interpolation.

## Sources
- https://cheatsheetseries.owasp.org/cheatsheets/Injection_Prevention_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html

## Not tested
No application code or database queries were reviewed.
