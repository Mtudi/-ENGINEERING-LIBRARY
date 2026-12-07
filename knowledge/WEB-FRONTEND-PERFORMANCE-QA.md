# Frontend Performance & Architecture QA

**Status:** PARTIALLY VERIFIED  
**Role:** CORE checklist before a project is considered ready for release.

## Architecture review
- [ ] Each feature has a clear responsibility and public interface.
- [ ] Dependency direction is understood; no accidental circular imports.
- [ ] Shared code is genuinely cross-feature and framework-neutral where practical.
- [ ] State has a clear owner and no unnecessary duplication.
- [ ] API, storage, analytics, and third-party integrations are isolated behind service boundaries.
- [ ] Configuration and secrets are not committed to source control.

## Build and delivery
- [ ] Production build completes without warnings/errors that indicate real risk.
- [ ] Inspect entry bundle and largest lazy chunks.
- [ ] Verify dynamic imports actually defer optional features.
- [ ] Check asset paths, caching headers, compression, and source maps policy.
- [ ] Test direct navigation/deep links and refresh on deployed routes.
- [ ] Confirm errors have useful fallback UI.

## Runtime performance
- [ ] Record LCP, INP, CLS where field data exists.
- [ ] Use Lighthouse/DevTools for lab diagnosis, not as a substitute for field data.
- [ ] Test on a real low/mid-range Android device.
- [ ] Inspect long tasks, layout shifts, memory growth, and event-listener cleanup.
- [ ] Check large images, fonts, video, third-party scripts, and unused code.
- [ ] Verify reduced-motion behavior and keyboard interaction.

## Regression testing
- [ ] Unit tests cover pure domain logic.
- [ ] Integration tests cover feature boundaries and API states.
- [ ] Playwright E2E covers critical user journeys.
- [ ] Test loading, empty, error, offline/slow network, and retry states.
- [ ] Test responsive layouts and touch behavior.
- [ ] Run accessibility checks and manual keyboard review.

## Performance budget policy
Do not impose arbitrary universal KB/FPS targets without understanding the product. Establish a baseline for the project's critical route and target device/network, set budgets from measured needs, and fail CI on meaningful regressions rather than noisy fluctuations.

## Sources
- Core Web Vitals: https://web.dev/articles/vitals
- Vite performance: https://vite.dev/guide/performance
- Chrome performance: https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance
- Playwright docs: https://playwright.dev/docs/intro

## Verification
Checklist is research-derived. No code review, build, Lighthouse, Playwright, accessibility, or device QA was executed. **PARTIALLY VERIFIED.**