# Round 13 — Advanced Performance Engineering

**Status:** PARTIALLY VERIFIED  
**Scope:** measurement, CPU/main thread, GPU/rendering, memory, network/assets, mobile constraints, and regression budgets.

## Objective
Build a repeatable performance workflow. Optimize the measured bottleneck, not the most visible code or the metric that is easiest to improve.

## Core principles

1. **Measure before changing code.** Record device, browser, viewport, network, build mode, scenario, warm/cold cache, and repeated runs.
2. **Separate loading from runtime.** A page can load quickly but animate poorly; it can also render smoothly after a very slow startup.
3. **Find the constrained resource.** Main-thread CPU, GPU fill/shader cost, memory pressure, network latency/bandwidth, storage/decode, and thermal/power limits require different remedies.
4. **Use field and lab evidence.** Lab traces help diagnose controlled scenarios; field metrics reveal real user conditions. Lighthouse/TBT does not directly measure field INP.
5. **Optimize the weakest target device.** Desktop success does not prove mid-range Android performance.
6. **Retest after each meaningful change.** Preserve the same test scenario and compare medians and variability, not one lucky run.

## Metric framework

- Core Web Vitals good thresholds: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile.
- Frame budget: 16.67 ms at 60 Hz, 8.33 ms at 120 Hz, 33.33 ms at 30 Hz. Actual device refresh and rendering pipeline matter.
- Track startup, interaction latency, frame-time distribution/dropped frames, JS heap trend, GPU/resource counts, transferred bytes, and asset decode time.
- FPS averages can hide spikes; inspect frame-time percentiles and long frames.
- Three.js renderer.info provides counts (calls, triangles, geometries, textures), not exact GPU byte usage.

## Workflow

1. Define user-critical journeys and performance acceptance criteria.
2. Capture baseline: Web Vitals, DevTools Performance trace, memory profile, network waterfall, and Three.js counters if applicable.
3. Classify the bottleneck: CPU, GPU, memory, network, layout/paint, or device thermal/power.
4. Form one hypothesis and make one controlled change.
5. Repeat the exact workload and compare.
6. Test on at least one constrained physical mobile device.
7. Add a budget/regression check and document remaining limitations.

## Decision summary
- Static/content site: prioritize critical path, images/fonts, CSS/JS payload, caching and layout stability.
- Interactive app: additionally profile event handlers, long tasks, state churn, rendering and memory lifecycle.
- Three.js experience: instrument draw calls/triangles/geometries/textures; inspect shadows, overdraw, pixel ratio, post-processing, transparency and shader cost.
- Mobile: optimize for thermal stability, memory, battery and network variability—not only peak FPS.

## Sources
- [web.dev — Web Vitals](https://web.dev/articles/vitals)
- [Chrome DevTools — Performance](https://developer.chrome.com/docs/devtools/performance)
- [Chrome DevTools — Rendering performance](https://developer.chrome.com/docs/devtools/rendering/performance)
- [Three.js — WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- [MDN — Web Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)
- [Khronos — WebGL Specification](https://registry.khronos.org/webgl/specs/latest/1.0/)

## Gaps
No user project was profiled, no device measurements were captured, and no performance budget was enforced. This is a research guide, not proof that any existing project meets the thresholds.
