# 3D Camera Choreography & Animation

**Status:** PARTIALLY VERIFIED

## Camera as a designed system
A camera rig should define:
- Base path or target transform.
- Look-at target and orientation strategy.
- Lens/FOV and framing constraints.
- User interaction offsets.
- Scroll/story progress input.
- Reduced-motion and mobile alternatives.

Keep the camera rig separate from the animated subject hierarchy. Use a parent rig/pivot for orbit or dolly composition and a child camera for local framing when appropriate.

## Motion techniques
- Use a single master timeline for authored cinematic sequences.
- Use camera path/keyframe clips for repeatable authored shots.
- Use quaternion interpolation for 3D orientation where Euler interpolation causes undesirable rotations.
- Use damping/spring response for user-controlled camera movement.
- Blend authored camera motion with user input through explicit additive offsets or controlled state transitions; do not let both systems overwrite the same transform.

## Scroll choreography
Map normalized story progress to camera/scene states. Avoid tying camera movement to raw pixel distances that break across viewport sizes. Recalculate section boundaries after responsive layout changes.

## Comfort and usability
Avoid aggressive FOV changes, rapid camera roll, prolonged forced motion, and motion that obscures reading. Give users control over navigation and provide a reduced-motion path that replaces long camera travel with direct state changes or short fades.

## Performance
Camera movement itself is often cheaper than heavy scene rendering, but it can expose more geometry, trigger shadow changes and increase visible workload. Profile the complete scene, not just camera update code.

## Sources
- [Three.js Matrix Transformations](https://threejs.org/manual/pages/matrix-transformations.html)
- [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/)
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

## Gaps
No camera rail, path, scroll mapping or mobile comfort test was implemented.
