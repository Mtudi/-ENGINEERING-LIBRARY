# Three.js Motion Systems: Time-Based, Periodic, Orbital, Wave, and Scroll-Driven Motion

**Status:** PARTIALLY VERIFIED — engineering note and prototype source review; runtime behavior not yet tested.

## Core model
A motion system maps an input (elapsed time or user progress) to object transforms: T = f(t, u, p), where t is elapsed time, u is user input such as normalized scroll progress, and p is a parameter set (amplitude, frequency, phase, radius, speed).

Separate motion calculation from rendering. A motion function should update transforms; a renderer should draw the resulting scene. Avoid allocating geometries, materials, textures, or event listeners inside the per-frame path.

## Five reusable patterns

### 1. Rotation
angle(t) = angularVelocity × t. Use elapsed seconds, not a fixed per-frame increment, so speed does not depend on display refresh rate.

### 2. Floating
y(t) = baseY + A × sin(ωt + φ). Amplitude A controls travel distance, angular frequency ω controls speed, and phase φ staggers multiple objects.

### 3. Orbit
x(t) = cx + r cos(ωt + φ); z(t) = cz + r sin(ωt + φ). Different X and Z radii produce elliptical paths.

### 4. Wave
yᵢ(t) = baseY + A sin(ωt − kxᵢ + φ). The spatial term kxᵢ creates phase differences so the wave travels instead of all objects moving together.

### 5. Scroll-driven
progress = clamp(scrollY / maxScroll, 0, 1). Map progress to transforms. Scroll is an input signal, not a clock; event-driven rendering can replace a continuously running loop. Production sites should normalize progress to a specific section with explicit start/end boundaries.

## Frame-rate independence
Accumulate elapsed time from frame timestamps:
- deltaSeconds = min((timestamp - previousTimestamp) / 1000, maxDelta)
- elapsed += deltaSeconds

A delta cap avoids a large jump after a background tab resumes or a frame stalls. It does not guarantee a fixed frame rate.

## Continuous vs event-driven rendering
- Continuous loop: transforms change autonomously over time.
- Event-driven: transforms change after input/state changes (scroll, resize, selection).
- Paused: stop the loop; render a final frame after state changes.
- Production: consider pausing when the page is hidden, then reset the previous timestamp on resume.

## Reduced motion
Respect prefers-reduced-motion. A safe default is to start paused when the preference is active and provide an explicit user-controlled opt-in if required. Provide a comprehensible static state too.

## Performance and lifecycle
- Do not allocate Three.js resources inside the animation loop.
- Reuse geometry/materials where possible.
- Update DOM text only when state changes, not every frame.
- Cap device pixel ratio according to measured device performance.
- Bound object counts and avoid unnecessary shadows/post-processing on mobile.
- Disconnect observers and event listeners during teardown.
- Dispose only resources owned by the component; shared resources require explicit ownership rules.
- Profile on target devices. FPS alone does not reveal GPU memory or thermal behavior.

## Prototype
See [Motion Systems Lab — Experiment 003](../experiments/threejs-motion-systems/README.md).

## References
- https://threejs.org/docs/pages/WebGLRenderer.html
- https://threejs.org/manual/en/introduction/Creating-a-scene.html
- https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
