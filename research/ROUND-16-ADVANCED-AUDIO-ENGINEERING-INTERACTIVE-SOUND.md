# Round 16 — Advanced Audio Engineering & Interactive Sound

**Status:** PARTIALLY VERIFIED — research and documentation only  
**Scope:** Browser audio architecture, scheduling, analysis, spatial audio, interaction, lifecycle and performance.

## Objective
Build a reusable mental model for adding sound to interactive websites and Three.js experiences without treating audio as an afterthought. This round documents architecture and failure modes; it does not implement or benchmark an audio system.

## Core architecture
1. **Source:** HTMLMediaElement for streamed/long-form media; AudioBufferSourceNode for decoded short samples; oscillators/noise for procedural sound.
2. **Graph:** source → gain → optional filters/effects → analyser or spatial panner → destination. Branches may feed both audible output and analysis.
3. **Control:** one audio service owns context lifecycle, user activation, master gain, mute state and teardown.
4. **Timing:** schedule against AudioContext.currentTime, not setTimeout or animation-frame timestamps.
5. **Presentation:** UI and Three.js consume low-rate analysis features; audio rendering remains independent from visual frame rate.
6. **Lifecycle:** suspend when inactive where appropriate; disconnect nodes and release references; close contexts only when the owning application is actually finished.

## Key engineering decisions
- Use native Web Audio first. Add Tone.js when musical sequencing, instruments or effects abstractions justify a dependency.
- Use AudioWorklet for custom real-time DSP; do not use deprecated ScriptProcessorNode for new work.
- Use AnalyserNode for visual features, not as a complete beat/music-understanding engine.
- Use Three.js AudioListener + PositionalAudio only when sound location in 3D space matters.
- Require explicit user activation before audible playback. Always provide mute, volume and playback state.
- Separate audio time from render time. A 60 FPS render loop is not an accurate audio scheduler.

## Audio-reactive pipeline
Media source → analyser → selected frequency/time-domain features → normalization → smoothing/envelope → visual parameters. Avoid mapping every FFT bin directly to thousands of objects. Aggregate into a small number of meaningful bands and update visuals at a bounded rate.

## Failure modes
- AudioContext remains suspended because resume was not triggered by a user gesture.
- play() rejects and UI falsely reports playback.
- Main-thread work causes visual stutter while audio continues.
- Timer-based scheduling drifts under load/background throttling.
- Unbounded node creation or retained references cause leaks.
- Over-reactive visuals flicker because raw FFT values are not normalized or smoothed.
- A visual beat detector mistakes transients or bass energy for musical beat structure.
- Mobile output latency, Bluetooth latency and browser policy differ from desktop.

## Decision matrix
| Need | Starting point |
|---|---|
| Background music / long track | HTMLAudioElement, optionally routed into Web Audio |
| Short UI sound | decoded AudioBufferSourceNode |
| Synth / sequencer / musical clock | Web Audio scheduling; consider Tone.js |
| Frequency-reactive visualizer | AnalyserNode |
| Custom DSP | AudioWorklet |
| 3D positioned sound | Three.js PositionalAudio |
| Simple click/hover feedback | small, optional sample; respect mute and reduced-sound preference |

## MATUDI implementation sequence
1. Create a single AudioController with lazy context creation/resume on a deliberate user action.
2. Add explicit states: idle, loading, ready, playing, paused, error, muted.
3. Add master gain and per-category gain; never scatter volume logic across components.
4. Add analyser only when visuals need it; reuse typed arrays.
5. Integrate spatial audio only after camera/listener coordinate conventions are fixed.
6. Add cleanup and mobile/browser test cases before visual polish.

## Sources
- MDN Web Audio API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- MDN best practices: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- W3C Web Audio API: https://www.w3.org/TR/webaudio/
- MDN autoplay guide: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
- Three.js AudioListener: https://threejs.org/docs/pages/AudioListener.html

## Not performed
No audio app implemented; no media assets generated or licensed; no device/browser matrix run; no latency, CPU, memory, battery or audio quality benchmark; no assistive-technology test.
