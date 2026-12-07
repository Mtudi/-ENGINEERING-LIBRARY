# GPU & Three.js Rendering Optimization

**Status:** PARTIALLY VERIFIED

## Instrument first
Inspect `renderer.info.render.calls`, `triangles`, `points`, `lines`, `renderer.info.memory.geometries`, and `textures`. These are useful resource/count indicators, not exact GPU memory bytes or proof of a GPU bottleneck. With multiple render passes, configure/reset info counters intentionally.

## Common cost drivers
- Too many draw calls / material changes.
- Excessive triangles or vertex processing.
- High pixel ratio and large render targets (pixel cost grows approximately with pixel count).
- Expensive fragment shaders, transparency, overdraw and post-processing.
- Large shadow maps, many shadow-casting lights, expensive shadow updates.
- High-resolution textures and too many simultaneously resident assets.
- Unnecessary rendering while scene is static or hidden.

## Optimization sequence
1. Profile on target hardware and identify CPU vs GPU pressure.
2. Reduce unnecessary objects and material variants.
3. Use InstancedMesh for many repeated geometries/materials where object-level behavior permits.
4. Merge static geometry selectively; preserve culling and independent update needs.
5. Use LOD or simpler representations for distant objects.
6. Reduce shadow map resolution/casters and update shadows only when needed.
7. Clamp device pixel ratio based on measured quality/performance; test dynamic resolution only when complexity warrants it.
8. Reduce or selectively disable expensive post-processing on constrained devices.
9. Stop or reduce rendering when offscreen/hidden; resume cleanly on visibility change.
10. Dispose unused geometries, materials, textures and render targets.

## Important caveats
- Instancing reduces draw calls but does not automatically reduce triangle count or fragment cost.
- Merging can reduce calls but hurt culling and increase work for objects that are not visible.
- Lower pixel ratio reduces fragment workload but can soften UI/visuals.
- Shadows/reflections/transmission may dominate even when triangle count is low.
- Do not set high-performance GPU preference by default; it is only a hint and may reduce mobile battery life.
- Handle WebGL context lost/restored events and rebuild GPU resources as needed.

## Sources
- [Three.js — WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html)
- [Khronos — WebGL Specification](https://registry.khronos.org/webgl/specs/latest/1.0/)
- [Chrome DevTools — Rendering performance](https://developer.chrome.com/docs/devtools/rendering/performance)

## Gaps
No Three.js scene was instrumented. No device-specific draw-call, frame-time, GPU-memory, thermal or battery measurements were collected.
