# Web Audio Scheduling & Animation Synchronization

**Status:** PARTIALLY VERIFIED — API behavior documented; no timing benchmark performed.

## Two clocks, two responsibilities
- AudioContext.currentTime is the audio rendering timeline and is the authoritative clock for scheduling audio events.
- requestAnimationFrame / GSAP / Three.js render clocks drive visual presentation and may pause, throttle or vary with frame rate.

Never schedule precision audio using setTimeout or frame callbacks. Use a look-ahead scheduler: a lightweight timer checks periodically for events inside a short future horizon, then schedules those events against currentTime. The timer only submits events; the audio engine performs the timing.

## Look-ahead pattern
1. Maintain musical/event positions in application data.
2. On each scheduler tick, inspect events due before currentTime + scheduleAhead.
3. Schedule each source/AudioParam event using absolute AudioContext time.
4. Advance the event cursor; avoid duplicate scheduling.
5. On pause, seek or tempo change, rebuild the future schedule deliberately.

Example concept:
```js
const startAt = context.currentTime + 0.08;
source.start(startAt);
gain.gain.setValueAtTime(0, startAt);
gain.gain.linearRampToValueAtTime(1, startAt + 0.015);
```
The lead time is an illustrative value, not a universal setting. Measure on target hardware.

## Syncing visuals to sound
- Schedule audio first; derive visual state from the audio timeline or known event timestamps.
- For a media element, use its playback position for coarse progress; account for buffering, seeking and playback-rate changes.
- For Web Audio generated events, keep an event timeline in context-time coordinates and translate to visual time using a measured offset.
- Use AudioContext.getOutputTimestamp() where supported for mapping audio context time to performance time; feature-detect it and provide a fallback.
- Visual response is allowed to lag slightly; audible timing must not depend on visual frame delivery.

## Pause, resume, seek and background tabs
- Handle context state changes explicitly.
- A suspended context stops its audio timeline advancing.
- On visibility changes, decide whether to pause, suspend or continue audio based on product intent; do not assume timers continue reliably in background.
- On resume, reconcile event cursor and playback position to prevent missed or duplicated events.
- On seek, cancel or replace scheduled sources/automation that belong to the old timeline.

## Common timing mistakes
- Using Date.now() as an audio clock.
- Triggering each note from requestAnimationFrame.
- Scheduling only at the exact instant an event should occur.
- Failing to rebuild future events after tempo/seek changes.
- Assuming animation and audio clocks have zero output latency.
- Treating Bluetooth/headphone output latency as identical across devices.

## Sources
- https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/currentTime
- https://developer.mozilla.org/en-US/docs/Web/API/AudioBufferSourceNode/start
- https://www.w3.org/TR/webaudio/
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/baseLatency
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/outputLatency

## Gaps
No drift, latency or synchronization test was run. Browser/device output timing and getOutputTimestamp availability must be verified at implementation time.
