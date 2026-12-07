# Motion System Architecture

**Status:** PARTIALLY VERIFIED

## Build a motion system, not isolated effects
Create a small motion specification before implementing a large animated experience:
- Motion tokens: fast/normal/slow durations, easing curves, distance scale, stagger interval.
- Semantic intent: enter, exit, emphasis, feedback, navigation, ambient.
- Ownership: which engine owns each element/property.
- Lifecycle: initialize, play, interrupt, pause, resume, dispose.
- Accessibility: reduced motion and pause controls.
- Performance tier: full, reduced, static fallback.

## Layer responsibilities
- CSS: simple state transitions and layout-independent visual changes.
- Web Animations API: imperative control of browser-native DOM animations.
- GSAP: coordinated timelines and scroll choreography.
- Rive: authored interactive vector/character state machines.
- Three.js: 3D scene, imported clips and camera/object transforms.
- Spring solver: physical response where velocity and settling are meaningful.

Avoid a universal animation abstraction that hides engine-specific lifecycle and performance controls. Share tokens and intent, not necessarily the implementation.

## Single-writer rule
For every animated property, define one active writer. If ownership changes (e.g. GSAP to drag input), explicitly kill/pause the previous writer and set the new start state. This prevents jitter and transform fights.

## Route/component lifecycle
- Scope GSAP animations to a component/context and revert on teardown.
- Remove ticker callbacks and event listeners.
- Destroy or clean up Rive runtime instances when the view is removed.
- Stop Three.js loops and dispose resources when a scene is no longer used.
- Respect page visibility and reduced-motion settings.

## Sources
- [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/)
- [GSAP ticker](https://gsap.com/docs/v3/GSAP/gsap.ticker/)
- [Rive state machines](https://github.com/rive-app/help-center/blob/master/runtimes/state-machines.md)
- [MDN Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)

## Gaps
No shared motion-token package or cross-framework lifecycle abstraction has been implemented.
