# Three.js — Rendering, Reflections & Motion QA

**Status:** PARTIALLY VERIFIED  
**Role:** CORE delivery and performance discipline for browser 3D.

## Rendering cost model
A geometry-light scene can still run poorly. Common dominant costs:
- High device pixel ratio and large render targets.
- Many draw calls/material groups.
- Dynamic shadow maps and many shadow-casting lights.
- MeshPhysicalMaterial transmission and screen-space reflection passes.
- Large HDR environment maps and texture memory.
- Expensive post-processing and overdraw.
- Shader compilation stalls and CPU-side scene traversal.

## Reflection strategy
Prefer an environment map/HDRI for stable product reflections. Use real-time reflection techniques only when they materially improve the scene and the target device can sustain the cost. Start mobile with baked/static environment lighting, restrained material complexity, limited dynamic shadows, and reduced render resolution. Add costly effects one at a time and measure.

## Frame-loop rules
- Use delta time for authored animation.
- Step physics at a fixed timestep, not arbitrary render delta.
- Update physics before copying body transforms to visual meshes.
- Update AnimationMixer exactly once per frame.
- Render once per frame through a coordinated loop.
- Pause/reduce work when page is hidden; recover cleanly on visibility restoration.
- Dispose geometries, materials, textures, render targets, and listeners when scenes are removed.

## QA checklist
### Asset and animation
- [ ] GLB loads without console/network errors.
- [ ] Expected clip names and durations exist.
- [ ] Wheel pivots rotate around correct axes/origins.
- [ ] No scale, axis, or parent-transform mismatch.
- [ ] Reverse/loop/crossfade behavior is correct.
- [ ] Camera target and clipping planes remain valid.

### Scroll and interaction
- [ ] Scroll forward and backward.
- [ ] Resize and orientation change.
- [ ] Touch input and mobile browser behavior.
- [ ] Reduced-motion preference.
- [ ] Refresh/deep link/page restore.
- [ ] Cleanup when leaving the scene.

### Physics
- [ ] Fixed timestep and catch-up cap.
- [ ] No transform has competing owners.
- [ ] Collision shapes match visual scale.
- [ ] No tunneling at expected speeds.
- [ ] Sleep/wake and removal behavior.
- [ ] Stable behavior under variable render FPS.

### Performance and resilience
- [ ] Measure FPS/frame time on desktop and real low/mid Android.
- [ ] Inspect draw calls and triangle count.
- [ ] Inspect texture/GPU memory where tooling permits.
- [ ] Test low-power mode/thermal throttling.
- [ ] Test WebGL context loss/recovery or graceful fallback.
- [ ] Verify loading, error, and static fallback states.

## Sources
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer.html
- Three.js physics: https://threejs.org/manual/pages/physics.html
- Three.js manual: https://threejs.org/manual/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/

## Verification
Research-derived QA checklist. No profiling, device test, browser test, or context-loss test was performed. **PARTIALLY VERIFIED.**