# Round 15 — Advanced Animation & Motion Engineering

**Status:** PARTIALLY VERIFIED  
**Scope:** motion architecture, GSAP timelines/ScrollTrigger, spring dynamics, state machines, Rive, camera choreography, synchronization, frame pacing, accessibility and lifecycle.

## Objective
Create motion systems that are intentional, coherent, interruptible, responsive and measurable. Animation is a product behavior and a runtime workload—not decoration layered on top of a UI.

## Motion architecture
Separate motion by responsibility:
1. **Presentation:** CSS/Web Animations API for straightforward DOM transitions.
2. **Sequencing/orchestration:** GSAP timelines for multi-step sequences, choreography and scroll-linked scenes.
3. **Interactive authored character/UI motion:** Rive state machines for designer-authored states and inputs.
4. **3D scene motion:** Three.js animation clips, camera rigs and a single clear transform owner per object.
5. **Physical response:** spring/damping simulation for interactions that benefit from velocity, inertia and settling.

Do not let multiple systems write the same transform property concurrently. Define ownership and explicit hand-off between systems.

## Timing and synchronization
- Use a shared timeline or explicit master clock when multiple visual systems must stay synchronized.
- Use requestAnimationFrame timestamps or delta time; never assume every frame is exactly 16.67 ms.
- Clamp unusually large delta values after tab suspension to avoid simulation jumps.
- Pause or reduce work when hidden/offscreen; resume from a known state.
- Distinguish time-driven animation from scroll-driven animation. Scroll progress is input, not elapsed time.
- Make interactions interruptible: a new user action should not wait for a decorative sequence to finish.

## Motion quality
- Define a motion language: duration ranges, easing families, distance, overshoot, stagger, hierarchy and reduced-motion behavior.
- Use anticipation, continuity and clear cause/effect; avoid arbitrary movement.
- Use transform/opacity for DOM animation when suitable, but profile compositing and avoid assuming every transform is free.
- Tune spring stiffness, damping, mass and initial velocity for the component's scale and interaction intent.
- Respect prefers-reduced-motion and provide pause/disable controls for non-essential continuous movement.

## Performance and QA
Measure frame-time distribution, not only average FPS. Inspect long tasks, layout/paint, GPU load and memory lifecycle. Test at the target refresh rate and on constrained physical mobile devices. Stop unused tickers, remove listeners, kill timelines and clean up Rive/Three.js resources on teardown.

## Decision guide
| Requirement | Preferred starting point |
|---|---|
| Simple hover/fade/expand | CSS transitions/animations |
| Programmatic DOM animation | Web Animations API |
| Multi-step choreographed sequence | GSAP Timeline |
| Scroll-linked storytelling | GSAP ScrollTrigger |
| Interactive illustrated character/UI | Rive state machine |
| Imported 3D clips | Three.js AnimationMixer |
| Cinematic camera movement | Dedicated camera rig + GSAP or clip animation |
| Physical drag/settling response | Spring model |
| Always-on ambient motion | Only if essential; visibility and reduced-motion controls |

## Failure modes
- Multiple animation engines writing one property.
- Scroll-jacking or scroll-linked motion that blocks natural navigation.
- Timelines that are not killed/reverted on route changes.
- Rive instances created repeatedly on every event instead of updating inputs.
- Frame-rate-dependent motion.
- Camera and object motion fighting for the same transform.
- Spring overshoot that causes layout overflow or accessibility problems.
- Infinite loops running while hidden.
- Reduced-motion preference ignored.
- Animation performance judged only on desktop.

## Sources
- [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/)
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [GSAP ticker](https://gsap.com/docs/v3/GSAP/gsap.ticker/)
- [Rive State Machines](https://github.com/rive-app/help-center/blob/master/runtimes/state-machines.md)
- [MDN Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)
- [MDN requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [MDN JavaScript performance](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/JavaScript)
- [Apple Core Animation spring damping](https://developer.apple.com/documentation/quartzcore/caspringanimation/damping)

## Gaps
No animation system was implemented in a user project, no Rive file was integrated, no camera rig was authored, and no frame-time/device benchmark was performed.
