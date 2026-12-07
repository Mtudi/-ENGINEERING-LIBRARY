# Lando Norris-Inspired Motorsport Experience — Project Case Study

- **Status:** In Progress — isolated prototype enhanced with a contextual 3D guide and opt-in browser voice; production build verified
- **Evidence:** PARTIALLY VERIFIED — isolated source updates committed on `feat/apex-text-only-guide`; GitHub Actions production build passed for voice-enabled commit `691dccf` (run `47783221783`), including dependency installation, Vite build, and artifact upload. Browser, device, accessibility, security, and performance validation remain unverified.
- **Date:** 2026-12-07
- **Repository / demo:** `Mtudi/MAT-STUDIO`, branch `feat/apex-text-only-guide`, path `projects/lando-norris-experience/`. No deployed demo.

## 1. Objective and constraints

Build an advanced, independent motorsport storytelling experience as a learning project. The subject is Lando Norris and the visual language of modern motorsport, but the product must not imply official affiliation, sponsorship, or endorsement.

**Learning objectives**
- Build a maintainable HTML/CSS/JavaScript ES-module application.
- Use Three.js for a meaningful real-time 3D scene.
- Use GSAP for carefully scoped motion choreography and scroll-linked storytelling where justified.
- Evaluate Rive for a small interactive vector element only if export rights, runtime terms, and project budget are confirmed.
- Extract reusable patterns and evidence into the MATUDI Engineering Library.

**Hard constraints**
- Do not modify any existing live website or unrelated project.
- Use original assets or assets with explicit compatible licenses and attribution requirements.
- Do not copy Lando Norris photography, personal helmet artwork, F1/team logos, sponsor marks, or other protected assets without permission.
- Do not present the concept as an official Lando Norris, McLaren, or Formula 1 product.
- Prefer free tooling and avoid dependencies that introduce unexpected recurring costs.

## 2. Requirements and success criteria

### Product experience
- Editorial motorsport art direction, distinct from MATUDI Digital Chaos and Design #2.
- A strong opening scene with clear subject, concise copy, and a meaningful 3D focal point.
- Structured storytelling sections: Driver / Story, On Track, Helmet & Design, Beyond Racing, Gallery, Credits.
- Responsive behavior from mobile to desktop.
- Motion that feels controlled and comfortable, not continuously animated for decoration.
- A contextual guide orb anchored above the 3D helmet, with project-only messages and optional user-activated speech.
- A contextual guide orb anchored above the 3D object, with project-only messages and optional user-activated speech.
- A usable non-WebGL fallback and a reduced-motion experience.

### Learning outcomes
- Understand scene lifecycle, asset loading, render scheduling, resize handling, and GPU resource disposal.
- Build reusable GSAP timelines with lifecycle cleanup and responsive variants.
- Evaluate Rive based on an actual interaction need, not because it is in the requested stack.
- Document implementation decisions, failures, measurements, and reusable patterns.

### Acceptance criteria
- [ ] Project architecture and dependency versions are recorded.
- [ ] All assets have documented provenance, license, and attribution.
- [ ] 3D scene has loading, failure, resize, context-loss, and fallback handling.
- [ ] Rendering pauses or reduces work when the page is hidden or the scene is static.
- [ ] GPU resources are disposed correctly without disposing shared resources prematurely.
- [ ] Motion respects `prefers-reduced-motion` and has a functional no-motion path.
- [ ] Guide dialogue remains limited to project content; voice is opt-in and stopped when the document is hidden.
- [ ] Guide dialogue remains limited to project content; voice is opt-in, muted on hidden documents, and gracefully unavailable when browser speech synthesis is unsupported.
- [ ] Mobile performance is measured on a real target device before release.
- [ ] Critical navigation and content remain usable without 3D or animation.
- [ ] Five MATUDI PES QA gates have evidence recorded before any production claim.

## 3. Architecture proposal

**Proposed stack:** Vite + native HTML/CSS/JavaScript ES modules + Three.js + GSAP. Rive remains conditional.

```text
motorsport-experience/
├── index.html
├── public/
│   ├── models/
│   ├── textures/
│   ├── rive/
│   └── fonts/
├── src/
│   ├── app.js
│   ├── core/
│   │   ├── App.js
│   │   ├── Renderer.js
│   │   ├── AssetManager.js
│   │   └── Lifecycle.js
│   ├── scenes/
│   │   └── HelmetScene.js
│   ├── animation/
│   │   ├── intro.js
│   │   └── scrollStory.js
│   ├── interactions/
│   ├── components/
│   ├── utils/
│   └── styles/
│       ├── tokens.css
│       ├── base.css
│       ├── layout.css
│       └── motion.css
├── docs/
│   ├── ASSET-REGISTER.md
│   └── PERFORMANCE-LOG.md
├── package.json
└── README.md
```

### Runtime boundaries
- **Three.js:** scene, camera, model, materials, lighting, rendering, resize and disposal.
- **GSAP:** DOM and scene choreography; no duplicate animation systems for the same property.
- **Rive:** optional isolated vector interaction; remove it if no clear requirement or if shipping/export terms are unsuitable.
- **HTML/CSS:** semantic content, navigation, layout, focus states, responsive presentation, and fallbacks.
- **Guide dialogue:** section-aware messages, timed rotation paused on hover/focus/hidden documents, and optional browser-native `SpeechSynthesis` activated by the visitor. No external voice API or key is required.
- **3D anchor:** project a stable point above the helmet into canvas coordinates and move a zero-size DOM wrapper with `translate3d`; keep the orb's GSAP scale/fade animation on its child to avoid per-frame layout reads.
- **Guide dialogue:** section-aware messages, a timed cycle that pauses on hover/focus/hidden documents, and optional browser-native `SpeechSynthesis` activated by the visitor. No external voice API or key is required.
- **3D anchor:** project a stable point above the helmet into canvas coordinates and move a zero-size DOM wrapper with `translate3d`; keep the orb's GSAP scale/fade animation on its child to avoid competing transform writes and per-frame layout reads.
- **App lifecycle:** one owner for initialization, visibility changes, reduced-motion mode, teardown, and error recovery.

### Rendering strategy
Start with demand-driven rendering where possible. Enable a controlled animation loop only while the scene has active motion. Cap device pixel ratio, avoid expensive post-processing by default, and pause rendering when the document is hidden. Profile before raising quality settings.

## 4. Visual and motion direction

**Art direction proposal:** Precision Motorsport Editorial.

- Palette: carbon graphite, warm off-white, titanium, and a restrained signal-lime accent.
- Typography: condensed display face for racing/editorial headings paired with a highly legible neutral sans-serif for body copy.
- Layout: asymmetric editorial grids, strong numeric labels, technical captions, large imagery, and generous negative space.
- 3D focal asset: an original fictional racing helmet or abstract aerodynamic object. It must not reproduce a real driver's personal helmet design.
- Photography: only original, licensed, or appropriately licensed editorial assets; record attribution and usage scope.

This direction is a proposal to be validated in a visual prototype, not a finished design.

### Motion principles
- Effortless Experience: motion supports comprehension and feedback.
- Use restrained easing and short, purposeful transitions.
- Use scroll-linked motion only where it strengthens the narrative.
- Avoid scroll hijacking, excessive pinning, constant parallax, and motion that blocks reading.
- Respect reduced motion by replacing long choreography with immediate, stable states.

## 5. Asset and dependency strategy

| Asset / dependency | Planned role | Gate |
|---|---|---|
| Original Blender model | Hero 3D object | Prefer original creation; document source files and export settings |
| glTF / GLB | Web delivery format | Validate geometry, materials, textures, and file size |
| Three.js | Real-time 3D | Required only for the hero experience; provide fallback |
| GSAP | Sequenced motion | Use only for complex choreography; CSS for simple state changes |
| Rive | Small interactive vector element | Optional; verify current export/shipping terms before adoption |
| Fonts | Editorial hierarchy | Use open-license fonts and record license |
| Photography | Motorsport context | Original or licensed only; log source and attribution |

Do not download or reuse random images from search results as production assets. Asset provenance is a release requirement.

## 6. Implementation sequence

1. **Discovery and architecture:** confirm audience, content scope, devices, asset rights, and dependency versions.
2. **Static content skeleton:** semantic sections, navigation, responsive layout, and fallback content before adding 3D.
3. **3D proof of concept:** load one optimized original GLB, validate camera framing, resize, context loss, disposal, and fallback.
4. **Motion layer:** add GSAP timelines after the static flow works; implement reduced-motion and cleanup.
5. **Rive decision:** prototype only if a clear vector interaction exists and shipping/export terms are acceptable.
6. **Optimization:** inspect bundle and asset sizes, texture memory, draw calls, frame time, and mobile thermal behavior.
7. **QA and review:** complete MATUDI PES checks with evidence; do not publish until critical failures are resolved.

## 7. Technology decisions

| Decision | Alternatives | Rationale | Trade-offs |
|---|---|---|---|
| Vite + native ES modules | Single HTML file, framework app | Structured modules suit a multi-system learning project without framework overhead | Requires build tooling and dependency management |
| Three.js | CSS/SVG/video | Real-time 3D is a stated learning objective and can add meaningful focal storytelling | GPU cost, asset pipeline, browser compatibility, lifecycle complexity |
| GSAP | CSS transitions, Web Animations API | Useful for coordinated timelines and scroll choreography | Additional dependency; must manage cleanup and reduced motion |
| Rive conditional | Lottie, SVG/CSS, no vector animation | Only justified for stateful interactive vector art | Free authoring does not guarantee free production export/shipping |
| GLB | OBJ, FBX, runtime procedural geometry | Compact web-oriented delivery with a defined asset pipeline | Requires optimization and material validation |

## 8. Problems and root causes

Initial scaffold exists. Record implementation defects and regression checks here as runtime validation begins:
| Symptom | Root cause | Fix | Regression check |
|---|---|---|---|

## 9. Performance and accessibility

**Targets, not measured results**
- Maintain responsive interaction on the target mobile device.
- Avoid continuous rendering while the scene is idle.
- Keep critical text and navigation independent of WebGL.
- Respect reduced motion, keyboard navigation, visible focus, and readable contrast.
- Set budgets for initial JS, model/texture payload, and scene frame time after the first baseline measurement.

No performance benchmark has been run. The rendering lifecycle and pixel-ratio cap are implementation intentions, not measured results.

## 10. MATUDI PES readiness audit

| Layer | Classification | Reason / planned control |
|---|---|---|
| UI/UX | Required | Responsive editorial interface, interaction states, fallback and reduced motion |
| Database | Not Applicable | Static learning experience; no user data persistence planned |
| Authentication | Not Applicable | No accounts or sign-in planned |
| Authorization | Not Applicable | No protected user resources planned |
| Secrets | Required | No private keys in client code or repository; avoid secret-bearing integrations |
| Hosting | Required | Needed for public preview/release; select after static prototype |
| HTTPS | Required | Required for public hosted release |
| Rate limiting | Not Applicable | No custom public API or expensive backend endpoint planned |
| Logging | Optional | Development diagnostics; avoid collecting personal data |
| Backups | Required | Git history and remote repository; verify recoverability |
| Recovery | Required | Document rollback to known-good commit and graceful 3D failure path |
| Monitoring | Optional | Lightweight availability/error checks if publicly hosted |
| Compliance & Privacy | Required | Minimal data collection; disclose any analytics or third-party embeds |
| Deployment | Required | Reproducible build, preview validation, and rollback before public release |

Reassess this matrix if accounts, analytics, APIs, uploads, payments, or backend services enter scope.

## 11. QA results

| Gate | Status | Evidence | Remaining work |
|---|---|---|---|
| Debugging | Partially Verified | Dependency installation and Vite production build passed for `feat/apex-text-only-guide` in GitHub Actions run `47783826943` | Browser runtime, failure-path, and regression checks remain outstanding |
| Code Review | Not Run | Initial source scaffold | Review module boundaries, failure paths and lifecycle cleanup |
| Security | Not Run | No deployed system | Review dependencies, external font request, asset sources, embeds, and data flows |
| Accessibility | Not Run | Static interface source only | Verify keyboard, focus, semantics, contrast and reduced-motion behavior in browser |
| Browser / E2E | Not Run | No running build | Test critical flows on target browsers and mobile devices |

## 12. Known limitations and untested areas

- Dependency installation and the Vite production build passed in GitHub Actions for the isolated text-only guide branch; browser/runtime validation is still outstanding.
- The current visual is a procedural geometric helmet-inspired study, not a production-quality 3D model. No Rive file exists.
- The proposed palette, layout, and section sequence are not user-tested.
- Dependency versions and current licenses must be checked at implementation time.
- No build, browser test, accessibility audit, security review, or performance measurement has been run.

## 13. Reusable knowledge to extract

After implementation and validation, extract separate library notes for:
- Three.js demand-driven rendering and visibility lifecycle.
- GLB asset budget and mobile optimization workflow.
- GPU resource ownership and disposal.
- GSAP timeline cleanup and reduced-motion strategy.
- Context-aware guide dialogue with optional speech synthesis and a user-controlled voice lifecycle.
- Compositor-friendly DOM anchoring to a projected Three.js world point without per-frame layout measurement.
- Context-aware guide dialogue with optional speech synthesis and a user-controlled voice lifecycle.
- Compositor-friendly DOM anchoring to a projected Three.js world point without per-frame layout measurement.
- ScrollTrigger mobile and resize QA.
- WebGL fallback and context-loss recovery.
- Evidence-based mobile profiling for 3D scenes.

Only promote a pattern to **Reusable** after its assumptions, limitations, and validation evidence are documented.


## 14. Implemented APEX character guide — 2026-12-07

The initial helmet form has been extended into a restrained **Living Guide** interaction. This is a UI/3D engineering pattern, not a conversational AI agent.

### Interaction architecture
- A circular HTML button is positioned from a 3D anchor point projected through the active Three.js camera into canvas-local screen coordinates.
- The dialogue remains HTML/CSS rather than being rendered inside WebGL. This keeps text selectable, accessible to assistive technology, and independent of the GPU render pipeline.
- A dedicated dialogue module selects short, authored messages for the hero, project, manifesto, and closing sections using IntersectionObserver.
- Messages advance automatically about every 10.5 seconds and advance immediately on click.
- Hover and keyboard focus pause the automatic cycle; document visibility pauses it when the page is backgrounded.
- GSAP handles the short message crossfade. The module owns and disposes its observers, listeners, timer, and active tweens.
- The 3D object uses a nested character group for subtle mouse response, separate from the parent group's idle rotation.
- Reduced-motion mode disables continuous and pointer-driven character motion and removes dialogue transition animation.

### Deliberate scope boundary
- Text only. No speech synthesis, voice control, audio playback, chatbot, external API, or off-topic dialogue.
- Dialogue is authored specifically about APEX / 04 and its design/engineering content.
- The guide remains attached to the hero 3D object; it is not a persistent floating assistant across every page section.

### Reusable pattern
**3D-to-DOM anchor + contextual microcopy:** keep the visual subject in Three.js, project a stable world-space anchor into the DOM, and keep interaction text in accessible HTML. This separates GPU rendering from content, allows keyboard interaction, and avoids implementing speech or a backend conversation system.

### Validation status
Source-level integration has been reviewed. A successful production build for the final text-only commit and all browser/mobile/E2E, accessibility, security, and real-device performance checks remain unverified. Do not promote this pattern to production-ready until those gates have evidence.
