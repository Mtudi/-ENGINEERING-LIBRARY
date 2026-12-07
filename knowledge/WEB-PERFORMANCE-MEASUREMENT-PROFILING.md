# Web Performance Measurement & Profiling

**Status:** PARTIALLY VERIFIED

## Measure the user journey
Record a repeatable scenario: initial navigation, first meaningful render, key interaction, scroll/animation, route change, and teardown. Specify browser/version, physical device, viewport, network profile, CPU throttling, cache state, and build configuration.

## Lab vs field
- **Lab:** controlled Lighthouse/DevTools traces; useful for diagnosis and pre-release regression.
- **Field/RUM:** real users, devices, network and interaction distributions; required to understand actual experience.
- Lab TBT is a diagnostic proxy for main-thread blocking, not a direct measurement of field INP.
- Evaluate Core Web Vitals at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 for a good rating.

## Chrome DevTools workflow
1. Record a Performance trace around the exact slow interaction.
2. Inspect Main thread flame chart for scripting, style recalculation, layout, paint and long tasks.
3. Inspect Frames and rendering stats for dropped frames and frame-time spikes.
4. Use Network panel to identify critical requests, payload sizes, waterfalls and cache behavior.
5. Use Memory panel heap snapshots, allocation timeline/sampling and detached elements to investigate retention.
6. Repeat after the fix under identical conditions.

## Avoid misleading measurements
- Do not benchmark only in DevTools with heavy instrumentation enabled.
- Do not compare cold-cache against warm-cache runs.
- Do not infer GPU performance from JavaScript CPU time alone.
- Do not use a single FPS average to hide frame spikes.
- Do not assume Lighthouse score is a universal product-quality score.
- Separate development-server results from production build results.

## Reporting template
- Device / browser:
- Build / commit:
- Scenario:
- Network / cache:
- Baseline runs and median:
- Key trace evidence:
- Bottleneck classification:
- Change:
- After runs and median:
- Variability / regressions:
- Remaining unknowns:

## Sources
- [web.dev — Web Vitals](https://web.dev/articles/vitals)
- [Chrome DevTools — Performance panel](https://developer.chrome.com/docs/devtools/performance/overview/)
- [Chrome DevTools — Rendering performance](https://developer.chrome.com/docs/devtools/rendering/performance)
- [Chrome DevTools — Memory panel](https://developer.chrome.com/docs/devtools/memory)

## Gaps
No Lighthouse report, RUM dataset, trace, or benchmark has been collected for the library's projects.
