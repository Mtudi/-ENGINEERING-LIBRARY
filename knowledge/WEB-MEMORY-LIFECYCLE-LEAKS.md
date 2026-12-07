# Browser Memory, Lifecycle & Leak Detection

**Status:** PARTIALLY VERIFIED

## Memory domains
Browser applications consume more than JavaScript heap: DOM nodes, decoded images, video frames, WebGL buffers/textures, render targets, audio buffers, workers and browser-managed resources also matter. A heap snapshot does not represent all GPU/native memory.

## Diagnose
- Chrome Memory: heap snapshots to inspect retained objects and detached DOM.
- Allocation timeline/sampling: locate allocation-heavy functions and objects retained after an interaction.
- Performance recording with memory counters: inspect growth across repeated journeys.
- Three.js: watch renderer.info geometry/texture counts across scene creation and teardown; counts are not byte-accurate.

## Three.js cleanup
- Call `dispose()` for geometries, materials, textures, render targets and other disposable GPU resources when no longer needed.
- Remove event listeners, observers, animation loops, controls, workers and subscriptions.
- Release references to scene objects and closures after teardown.
- Shared resources require ownership/reference tracking: do not dispose a texture still used by another material/scene.
- Do not assume removing an Object3D from the scene frees its GPU allocations.

## Leak test protocol
1. Capture a baseline after the page settles.
2. Repeat mount → interact → unmount or scene load → dispose several times.
3. Force/allow garbage collection where the profiling tool supports it.
4. Compare retained heap, detached DOM, listener counts, renderer resource counts and trend.
5. Investigate persistent growth; distinguish expected caches from unbounded retention.
6. Repeat on a constrained mobile device.

## Sources
- [Chrome DevTools — Memory panel](https://developer.chrome.com/docs/devtools/memory)
- [Chrome DevTools — Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems)
- [Three.js — WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)

## Gaps
No memory leak reproduction or disposal test was executed. Browser-managed and GPU memory are not fully represented by JavaScript heap snapshots.
