# Round 05 — 3D Animation & Physics

**Status:** PARTIALLY VERIFIED  
**Research date:** 2026-12-07

## Objective
Create reusable knowledge for interactive 3D scenes, including a cinematic vehicle showcase: author motion, export it, orchestrate it in Three.js, simulate physics only when required, and profile the browser experience.

## Recommended architecture
1. **Blender — authoring:** named actions, wheel pivots, camera paths, clean hierarchy.
2. **glTF/GLB — interchange:** export required meshes, materials, and clips; validate the exported asset.
3. **Three.js — runtime:** GLTFLoader plus AnimationMixer/AnimationAction for authored clips.
4. **GSAP ScrollTrigger — choreography:** map scroll progress to camera and presentation properties.
5. **Rapier — optional physics:** add only for collisions, forces, joints, or interactive rigid-body behavior.
6. **Renderer/performance:** profile draw calls, triangles, texture memory, shadows, transmission, shader compilation, and frame pacing.

## Authored motion vs physics
Use authored animation for product reveals, camera orbits, wheel spin, door opening, and tightly art-directed motion. It is deterministic, easier to synchronize with scroll, and generally simpler to tune.

Use physics for user-driven movement, collisions, suspension-like response, falling objects, or interactions whose outcomes depend on forces and contacts. A physics world is separate from the Three.js scene; render meshes must be synchronized from physics bodies.

**Ownership rule:** never let two systems write the same transform. If Rapier owns the chassis pose, GSAP or AnimationMixer must not also animate that chassis transform. They may control the camera or visual-only child parts.

## Tool decisions
| Technology | Decision | Intended use |
|---|---|---|
| Blender animation/rigging | CORE | Author actions, constraints, drivers, pivots |
| Three.js AnimationMixer | CORE | Play and blend imported clips |
| GSAP ScrollTrigger | RECOMMENDED | Scroll-scrubbed camera and scene choreography |
| Rapier JS/WASM | RECOMMENDED physics candidate | Modern rigid-body simulation |
| cannon-es | OPTIONAL comparison | JS physics and RaycastVehicle; validate maintenance/debugging |

## Vehicle scene decomposition
- Chassis/body: one stable root; one authoritative transform owner.
- Wheels: four independent pivots; spin derived from distance/speed or physics.
- Steering: front wheel pivots rotate around steering axes.
- Suspension: use physics only when required; otherwise use controlled visual compression.
- Camera: independent rig (target + orbit/rail/boom), not blindly parented to the car.
- Environment: separate lighting/HDRI and reflection strategy; avoid expensive real-time reflections by default on mobile.

## Failure modes and edge cases
- Exported clip names, axes, scale, and pivots differ from the Blender source.
- Missing animation clips cannot be fixed by AnimationMixer.
- Scroll animation must handle reverse scroll, resize/refresh, touch, reduced motion, and page navigation.
- Large frame deltas destabilize simulation; use a fixed timestep accumulator and cap catch-up steps.
- Physics and visual meshes drift if synchronized in the wrong order.
- Shadows, transmission, reflections, and high DPR can dominate GPU cost even with optimized geometry.
- Mobile browsers may throttle background tabs or lose WebGL context.

## Performance strategy
Start with authored animation and no physics. Use delta-time-based rendering. If physics is needed, use a fixed timestep (1/60 s is a reasonable initial value), accumulate elapsed time, cap substeps, and consider interpolation. Reduce pixel ratio on mobile. Disable static shadow-map updates when lighting is static. Add expensive effects one at a time and measure on a real low/mid Android device.

## Sources
- Three.js animation: https://threejs.org/manual/pages/animation-system.html
- Three.js physics: https://threejs.org/manual/pages/physics.html
- Three.js renderer: https://threejs.org/docs/pages/WebGLRenderer.html
- Blender animation/rigging: https://docs.blender.org/manual/en/latest/animation/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Rapier rigid bodies: https://www.rapier.rs/docs/user_guides/javascript/rigid_bodies/
- Rapier integration: https://rapier.rs/docs/user_guides/javascript/integration_parameters/
- cannon-es RaycastVehicle: https://pmndrs.github.io/cannon-es/docs/classes/RaycastVehicle.html
- cannon-es repository: https://github.com/pmndrs/cannon-es

## Community evidence
- r/threejs physics engine complaints/comparison: https://www.reddit.com/r/threejs/comments/1ux2qpo/physics_engine_complaints_and_more_progress/
- r/threejs physics engine discussion: https://www.reddit.com/r/threejs/comments/1fukuko
Community reports are anecdotal, not controlled benchmarks.

## Verification record
**Documentation verified:** AnimationMixer model; Blender animation/rigging concepts; ScrollTrigger scrub/pin/refresh; Rapier rigid bodies/colliders/fixed timestep; cannon-es RaycastVehicle; Three.js physics-world synchronization.

**Not tested:** Blender export, vehicle rig, runtime integration, WASM bundling, physics simulation, mobile FPS/memory/thermal behavior, browser/E2E tests.

**Conclusion:** PARTIALLY VERIFIED — researched architecture, not a tested implementation.