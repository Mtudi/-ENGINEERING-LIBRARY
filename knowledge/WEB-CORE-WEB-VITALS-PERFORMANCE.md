# Core Web Vitals — Frontend Performance

**Status:** PARTIALLY VERIFIED  
**Role:** CORE user-experience performance standard.

## Current Core Web Vitals
| Metric | Measures | Good threshold |
|---|---|---:|
| LCP | Loading / largest visible content | ≤ 2.5 s |
| INP | Responsiveness to user interactions | ≤ 200 ms |
| CLS | Unexpected visual layout shifts | ≤ 0.1 |

Assess the 75th percentile and segment mobile and desktop. These thresholds describe field experience, not a guaranteed Lighthouse score.

## Practical optimization map

### LCP
- Identify the actual LCP element.
- Prioritize its resource (often hero image/text block).
- Avoid lazy-loading the LCP image.
- Use responsive image sizes and modern formats.
- Reduce render-blocking CSS and unnecessary critical JavaScript.
- Check server response and resource discovery timing.

### INP
- Find long tasks and expensive event handlers.
- Reduce synchronous work on the main thread.
- Break large tasks into smaller units.
- Defer noncritical work and lazy-load expensive features.
- Use Web Workers for suitable CPU-heavy calculations.
- Avoid excessive rerenders and expensive DOM/layout work.

### CLS
- Reserve image/video/ad/embed dimensions.
- Avoid inserting content above existing content after load.
- Use stable font loading/fallback metrics.
- Animate transforms/opacity rather than layout-affecting properties where possible.
- Ensure overlays and banners do not unexpectedly shift document flow.

## Measurement strategy
- **Lab:** Lighthouse and Chrome DevTools to reproduce and diagnose regressions.
- **Field:** real-user monitoring/CrUX where available to assess actual visitors.
- Lighthouse cannot measure field INP without real interaction; Total Blocking Time is a lab diagnostic/proxy, not the INP metric itself.
- Test mobile and desktop separately; device/network differences materially affect results.

## Sources
- Core Web Vitals: https://web.dev/articles/vitals
- Threshold methodology: https://web.dev/articles/defining-core-web-vitals-thresholds
- Getting started with measurement: https://web.dev/articles/vitals-measurement-getting-started
- Chrome performance guidance: https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance

## Verification
Current metric names and thresholds verified against web.dev documentation. No site measurements or Lighthouse runs were performed. **PARTIALLY VERIFIED.**