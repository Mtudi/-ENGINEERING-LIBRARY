# Motion Systems Lab — Experiment 003

- Status: interactive prototype committed; browser/runtime validation pending
- Evidence: PARTIALLY VERIFIED — source review only
- Dependency: Three.js 0.180.0 via jsDelivr import map
- Purpose: compare five motion models in one controlled 3D scene.

## Learning objectives
1. Distinguish local rotation, periodic floating, orbital motion, travelling waves, and scroll-driven motion.
2. Understand elapsed-time animation and frame-delta clamping.
3. Compare continuous animation loops with event-driven rendering.
4. Control motion speed, pause/resume, and reset.
5. Respect reduced-motion preferences and clean up GPU resources.

## Five models

| Model | Mathematical idea | Rendering behavior |
|---|---|---|
| Rotation | angle = angular velocity × elapsed time | Continuous loop |
| Float | y(t) = baseY + A sin(ωt + φ) | Continuous loop |
| Orbit | x = r cos(θ), z = r sin(θ) | Continuous loop |
| Wave | yᵢ(t) = A sin(ωt − kxᵢ + φ) | Continuous loop |
| Scroll-driven | transform from normalized page scroll | Scroll-event driven |

## Controls
- Select one of five motion modes.
- Change speed from 0.2× to 2.5×.
- Pause/resume continuous motion.
- Reset elapsed time and scroll position.
- Select Scroll-driven, then scroll the page to move the objects.

## Architecture
- One renderer, scene, camera, lighting setup, and bounded set of five meshes.
- Geometry and materials are allocated once and reused for all mode changes.
- Motion functions update transforms only; they do not allocate GPU resources per frame.
- The animation loop accumulates a capped frame delta (maximum 50 ms) to reduce large jumps after a stalled frame.
- Scroll mode stops the continuous loop and renders on scroll input.
- Reduced-motion preference starts the lab paused; Play is an explicit opt-in.
- pagehide cleanup stops the loop, disconnects observers/listeners, disposes owned geometries/materials, and disposes the renderer.

## Controlled experiment
1. Compare each mode at 1.0×.
2. Set speed to 0.2×, then 2.5×.
3. Pause and confirm the scene stops updating.
4. Select Scroll-driven; scroll down and up.
5. Enable the operating-system reduced-motion setting and reload; the lab should start paused.
6. Repeat on a mobile device and observe frame drops, thermal load, and scroll responsiveness.

## Known limitations
- Procedural primitives only; no imported GLTF assets.
- Scroll progress is normalized to the whole document; production sites may map a specific section's start/end range.
- No physics engine, skeletal animation, or pointer picking.
- WebGL fallback exists but has not been runtime-tested.
- No FPS, GPU time, memory snapshot, or mobile thermal measurement recorded.

## Validation status
- Static source review: completed; automated source assertions passed for five modes, delta-time update, no per-frame resource allocation, event-driven scroll mode, reduced-motion handling, responsive camera framing, and teardown.
- JavaScript parser check: pending; no local Node/browser execution was available in this pass.
- Browser / WebGL / E2E: NOT RUN.
- Accessibility: native buttons, range input, pressed states, and live status are present; keyboard and screen-reader behavior need verification.
- Performance: NOT MEASURED.

## Reuse guidance
Use these models as starting patterns, not a drop-in animation framework. Production work should use section-scoped scroll progress, shared animation clocks, reduced-motion alternatives, visibility-aware loop suspension, and profiling on target devices.

## References
- https://threejs.org/docs/pages/WebGLRenderer.html
- https://threejs.org/manual/en/introduction/Creating-a-scene.html
- https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
