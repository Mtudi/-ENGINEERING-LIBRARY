# Developer Tools Discovery — Round 02
## Advanced Frontend & Creative Development

**Status:** PARTIALLY VERIFIED  
**Research date:** 2026-12-07  
**Scope:** Three.js, GSAP, Rive, Lenis, React Bits, React Three Fiber (R3F).  
**Purpose:** Identify where each tool fits, what it costs technically, and how it may support the Lando Norris learning case study.

## Executive findings

| Tool | Primary responsibility | Decision | Reason |
|---|---|---|---|
| Three.js | Imperative 3D scene/rendering | CORE CANDIDATE | Direct control over scene, camera, materials, renderer and lifecycle |
| GSAP | DOM/object animation choreography | CORE CANDIDATE | Timelines, ScrollTrigger, responsive animation contexts |
| Rive | Interactive vector animation/state machines | OPTIONAL | Strong for authored interactive motion; export/shipping limits need checking |
| Lenis | Smooth-scroll orchestration | OPTIONAL / CONDITIONAL | Useful for scroll-linked scenes, but adds input and mobile edge cases |
| React Bits | Copy/customize React motion components | OPTIONAL / FRAMEWORK-DEPENDENT | Not a vanilla HTML/CSS/JS library; inspect each component |
| React Three Fiber | React renderer for Three.js | CONDITIONAL ALTERNATIVE | Use only when the app is already React-based |

## Architecture guidance

- For a modular vanilla JavaScript project, prefer **Three.js + GSAP** as the initial stack. Keep the 3D scene lifecycle separate from DOM choreography.
- Add Lenis only if the interaction design benefits from smoothed scroll and mobile testing demonstrates acceptable touch behavior. Native scrolling is the baseline.
- Add Rive only for a specific authored interactive asset (e.g. an interactive driver/helmet graphic or UI state animation), not as a general-purpose replacement for GSAP.
- React Bits is only directly applicable if the project adopts React. Do not introduce React solely to consume a component library.
- R3F and vanilla Three.js are alternative integration styles, not layers that must both be used. Choose R3F for React declarative composition; choose Three.js directly for a vanilla modular build.

## Key engineering risks

1. **GPU lifecycle:** Three.js geometries, materials and textures require explicit disposal when no longer used. Removing an object from a scene is not sufficient.
2. **Mobile constraints:** High device pixel ratios, large textures, shadows, post-processing and continuous render loops can overwhelm mobile GPUs and battery.
3. **Scroll synchronization:** Lenis + GSAP + a Three.js render loop need a deliberate single timing strategy. Avoid competing requestAnimationFrame loops without a reason.
4. **Mobile viewport changes:** Browser chrome can change viewport height and trigger incorrect ScrollTrigger/camera measurements. Re-test resize/orientation and address-bar transitions.
5. **Motion accessibility:** Respect prefers-reduced-motion; provide a useful non-animated path and avoid scroll hijacking.
6. **Framework mismatch:** React Bits and R3F require React; do not mix them into a plain JS architecture without an explicit framework decision.
7. **License/plan limits:** React Bits uses MIT + Commons Clause; Rive's current pricing distinguishes free authoring from runtime export/shipping. Re-check terms before commercial delivery.

## Community evidence

- A r/webdev studio showcase using Three.js + GSAP received positive reactions but also criticism that excessive effects felt gimmicky; one commenter reported poor mobile touch scrolling and suggested revisiting Lenis settings. This reinforces that visual complexity is not automatically quality: https://www.reddit.com/r/webdev/comments/1rzv7dh/our_new_studio_website_using_threejs_gsaps/
- A r/threejs discussion reports touch-velocity/jitter concerns when using Lenis syncTouch with GSAP/R3F on mobile: https://www.reddit.com/r/threejs/comments/1ilhn4n
- A separate r/threejs report highlights ScrollTrigger issues during mobile browser address-bar viewport changes and resize: https://www.reddit.com/r/threejs/comments/1nmx3xg
- These are individual experiences, not controlled benchmarks or universal findings.

## Suggested Lando Norris learning sequence

1. Build a minimal Three.js scene: renderer, scene, camera, lighting, responsive resize, render loop.
2. Add a single GLTF/GLB asset and learn loading, texture sizing, disposal, and fallback behavior.
3. Animate DOM and 3D object properties with GSAP timelines; keep scroll control out until basic motion is stable.
4. Add ScrollTrigger for one scroll-driven sequence and test resize, orientation, anchor navigation, and reduced motion.
5. Evaluate Lenis only after native scroll works correctly; compare native vs smoothed input on real mobile hardware.
6. Prototype one Rive asset only if state-driven vector interaction adds value.
7. Evaluate React Bits/R3F only if a deliberate React migration is chosen.

## Acceptance checklist for a future implementation

- [ ] Scene and renderer have deterministic init/resize/dispose lifecycle.
- [ ] Render loop pauses when hidden or when the scene is static, where feasible.
- [ ] Device pixel ratio is capped based on device capability.
- [ ] Textures and geometry budgets are documented.
- [ ] ScrollTrigger refresh and cleanup are correct.
- [ ] Reduced-motion path is implemented.
- [ ] Touch scrolling is tested on a physical phone.
- [ ] WebGL unavailable/context-loss fallback exists.
- [ ] Performance measured on a low/mid-range Android device, not inferred from desktop.
- [ ] No claim of production readiness before browser/E2E and accessibility checks.

## Sources

### Official documentation
- Three.js scene fundamentals: https://threejs.org/manual/pages/creating-a-scene.html
- Three.js disposal: https://threejs.org/manual/pages/how-to-dispose-of-objects.html
- Three.js cleanup and texture memory: https://threejs.org/manual/pages/cleanup.html
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer.html
- GSAP installation and plugin availability: https://gsap.com/docs/v3/Installation/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Rive state machines: https://github.com/rive-app/help-center/blob/master/runtimes/state-machines.md
- Rive pricing: https://www.rive.app/pricing
- Lenis integration and limitations: https://www.npmjs.com/package/lenis
- React Bits introduction and license: https://www.reactbits.dev/get-started/introduction
- React Three Fiber repository/docs: https://github.com/pmndrs/react-three-fiber

### Community
- https://www.reddit.com/r/webdev/comments/1rzv7dh/our_new_studio_website_using_threejs_gsaps/
- https://www.reddit.com/r/threejs/comments/1ilhn4n
- https://www.reddit.com/r/threejs/comments/1nmx3xg

## Validation boundary

This is a documentation/source-level research round. No package was installed, no code was executed, no benchmark was run, and no mobile device/browser QA was performed. Pricing and license terms can change; verify them at implementation time.
