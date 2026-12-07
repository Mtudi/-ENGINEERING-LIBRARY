# Developer Tools Discovery — Round 01

- **Checked:** 2026-12-07 (UTC)
- **Status:** REVIEWED; no tools installed or executed
- **Strategy:** Free-first, source-first, project relevance over popularity
- **Evidence:** PARTIALLY VERIFIED

## Discovery method

Reddit was used for developer experience and discovery leads; GitHub and official documentation were used to verify capabilities and licensing. Search did not surface a strong directly relevant thread from r/ProgrammingTools in this pass, so adjacent developer communities were included rather than misattributing their posts.

Reddit leads:
- r/webdev discussion of open-source tools: https://www.reddit.com/r/webdev/comments/1snyukl/best_open_source_web_developement_tools_that/
- r/webdev hidden-gem tools discussion mentioning Archify: https://www.reddit.com/r/webdev/comments/1w4v40e/what_are_the_best_tools_youve_discovered_over_the/
- r/opensource workflow tools discussion: https://www.reddit.com/r/opensource/comments/1reildc/what_are_some_open_source_toolsprojects_that/

## Shortlist

| Tool | Category | Verified facts | Proposed use | Decision |
|---|---|---|---|---|
| Archify | Architecture visualization / agent skill | Public GitHub project; repository identifies Apache-2.0 and MIT license files; supports codebase/system diagrams and architecture diagnosis | Map MATUDI project architecture and explain unfamiliar repositories | **TRIAL CANDIDATE** |
| Playwright | Browser automation / E2E testing | Official docs cover Chromium, Firefox, WebKit; test runner, assertions, isolation, parallelism, HTML reports; Apache-2.0 | MATUDI PES browser/E2E QA gate | **RECOMMENDED FOR FUTURE QA** |
| Hoppscotch | API client / API testing | Public GitHub project; MIT license; web, desktop and CLI options; REST/GraphQL/HTTP and related API workflows | Inspect and manually test APIs used by Xi or future backend projects | **OPTIONAL TOOL** |

## Engineering assessment

### 1. Archify
- Official repository: https://github.com/tt-a1i/archify
- Official site: https://archify.si/
- Documentation/source claims: interactive diagrams, architecture diagnosis, codebase analysis and agent integrations.
- License: repository surfaces Apache-2.0 and MIT license files. Inspect the exact component/license before redistributing code.
- Caution: agent skills and npm-based installation execute third-party code or instructions in a development environment. Inspect source, pin a reviewed version, and trial in a disposable project before global installation.
- Verdict: promising for learning and architecture communication, but generated diagrams must be checked against source code. A diagram is not proof of architectural correctness.

### 2. Playwright
- Official docs: https://playwright.dev/docs/intro
- Source: https://github.com/microsoft/playwright
- License: Apache-2.0.
- Supports Chromium, Firefox and WebKit; browser binaries are installed as part of setup.
- Verdict: strong fit for automated browser/E2E testing. Add only when a project has a runnable web app and repeatable critical user journeys. Browser binaries and parallel workers have disk, RAM and CPU costs; choose a small browser matrix for constrained environments.

### 3. Hoppscotch
- Official app: https://hoppscotch.io/
- Source: https://github.com/hoppscotch/hoppscotch
- License: MIT.
- Offers web, desktop and CLI API-development workflows; source describes it as an open-source API development ecosystem.
- Verdict: useful when an API exists. It does not replace automated integration tests, server-side validation, or security review. Do not send secrets or production personal data to a hosted client without reviewing its data-handling model; prefer local/self-hosted options where appropriate.

## Prioritization for MATUDI

1. **Playwright** — highest direct value for the existing QA standard; adopt on the next suitable web project, not retroactively without source access.
2. **Archify** — run a controlled trial on a non-sensitive sample repository; compare its diagrams with manually inspected imports and module boundaries.
3. **Hoppscotch** — keep as an optional API utility; no need to add it to static HTML/CSS/JS projects.

## What has and has not been verified

- Verified against official/public sources: stated high-level capabilities, public repository presence, and the licenses listed above.
- Not tested: installation, runtime behavior, generated diagram accuracy, API request behavior, performance, accessibility, security, or compatibility with a specific MATUDI codebase.
- Not established: long-term maintenance quality, full transitive dependency risk, privacy guarantees of hosted services, or exact free-tier limits for every deployment mode.

## Next experiment

Use Archify on a disposable sample project and compare the generated map with the actual source tree. Separately, prepare a tiny Playwright smoke test for a local static website. Record commands, versions, environment, outputs, and failures before changing any status to TESTED.
