# CPU & Main-Thread Performance

**Status:** PARTIALLY VERIFIED

## Symptoms
- Delayed click/keyboard response.
- Long tasks and poor INP.
- Stuttering while parsing, compiling or executing JavaScript.
- Layout/style recalculation or paint dominating the trace.
- Repeated allocations causing garbage-collection pauses.

## Diagnosis
Use Chrome DevTools Performance flame charts. Determine whether time is spent in JavaScript, style, layout, paint, or another browser task. A task longer than 50 ms is classified as a long task in the cited web.dev guidance; this is a diagnostic threshold, not a universal target for every task.

## Optimization options
- Ship less startup JavaScript; code-split non-critical features.
- Defer non-critical work until after the initial interaction or when near viewport.
- Break large tasks into smaller chunks so the browser can process input and rendering.
- Use Web Workers for CPU-heavy independent work where transfer/copy overhead is justified.
- Avoid repeated forced synchronous layout: batch DOM reads, then writes.
- Avoid unnecessary event handlers and expensive work on every scroll/pointer event.
- Cache expensive derived results only when profiling proves repeated computation is costly.
- Avoid per-frame object allocation in animation loops; reuse temporary objects when practical.

## Animation guidance
- Prefer animating transform/opacity where appropriate; confirm actual compositing behavior in DevTools.
- Avoid repeatedly animating layout-affecting properties such as width/height/top/left when transform can express the same motion.
- Keep requestAnimationFrame work bounded and stop loops when the scene is not visible or active.
- Avoid running multiple independent loops that update the same visual state.

## Sources
- [web.dev — Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
- [Chrome DevTools — Performance](https://developer.chrome.com/docs/devtools/performance)
- [MDN — Web Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)

## Gaps
No CPU trace or interaction latency test was run. Worker use and animation changes must be benchmarked in the target browser/device.
