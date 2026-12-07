# Interactive Audio — QA Checklist

Use this checklist for websites, interactive characters, games and Three.js experiences that include sound.

## 1. Product & UX
- [ ] Audio purpose is clear; no surprise autoplay.
- [ ] Play/pause, mute and volume controls are visible and accessible.
- [ ] Loading, playing, paused, blocked and error states are represented correctly.
- [ ] Sound is not the only carrier of important information.
- [ ] Speech has captions/transcript where required.
- [ ] Sound effects are restrained and do not create an irritating feedback loop.

## 2. Browser policy & compatibility
- [ ] AudioContext is created/resumed from deliberate user activation.
- [ ] resume() and HTMLMediaElement.play() rejections are handled.
- [ ] Test target Chromium, Firefox and Safari versions.
- [ ] Test Android and iOS real devices.
- [ ] Test headphones, Bluetooth, silent mode, screen lock and tab visibility.
- [ ] Secure-context requirement for AudioWorklet is satisfied.

## 3. Timing & synchronization
- [ ] Audio events schedule against AudioContext.currentTime.
- [ ] No precision scheduling depends on setTimeout or requestAnimationFrame.
- [ ] Pause, seek, tempo changes and visibility changes reconcile scheduled events.
- [ ] Visuals derive from audio timeline/features, not the other way around.
- [ ] Output latency and external device latency are considered.

## 4. Signal & visual quality
- [ ] FFT size and frequency bands suit the content.
- [ ] Values are normalized, clamped and smoothed.
- [ ] Beat detection is described as heuristic unless using authored/validated beat data.
- [ ] Visual response remains stable on quiet sections and silence.
- [ ] Analysis arrays are reused; no per-frame allocation.
- [ ] Reduced-motion and low-performance fallbacks exist.

## 5. Three.js spatial audio (if applicable)
- [ ] One active AudioListener is attached to the intended camera.
- [ ] Scene units and distance attenuation are calibrated.
- [ ] Emitters follow intended objects and are removed cleanly.
- [ ] Camera swaps do not leave stale listeners.
- [ ] Positional effects are meaningful and tested with headphones.

## 6. Performance & lifecycle
- [ ] Voice/source count is bounded.
- [ ] AudioWorklet is used only where justified.
- [ ] No deprecated ScriptProcessorNode in new code.
- [ ] Contexts are not repeatedly created during component lifecycle.
- [ ] Nodes, listeners, timers, animation loops and buffers are released.
- [ ] CPU, memory and battery are measured on a low/mid-range phone.
- [ ] Repeated route transitions do not leak resources.

## 7. Accessibility & release gate
- [ ] Keyboard operation and accessible labels verified.
- [ ] Non-audio status cues exist.
- [ ] Volume is not forced above user/system settings.
- [ ] Errors are recoverable and understandable.
- [ ] Browser/E2E checks pass; manual device tests are recorded.
- [ ] Known gaps and evidence are documented.

## Evidence record
- Project/build:
- Browser and version:
- Device / OS:
- Audio output device:
- Test date:
- Test cases passed/failed:
- Measured baseLatency / outputLatency (if available):
- CPU / memory / battery observations:
- Open defects:
- Reviewer:
- Status: VERIFIED / PARTIALLY VERIFIED / UNVERIFIED
