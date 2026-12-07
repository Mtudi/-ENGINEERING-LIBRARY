# Audio UX — Autoplay, User Activation & Latency

**Status:** PARTIALLY VERIFIED — browser guidance reviewed; no browser/device matrix tested.

## User activation is a hard requirement
Browsers commonly block audible autoplay. Create or resume AudioContext in response to a clear user action such as pressing Play or Enable Sound. Treat resume() and mediaElement.play() as asynchronous operations that can fail. Update UI only after success; show a recoverable state if blocked.

## UX contract
- No unexpected audible playback on page load.
- Provide visible play/pause and mute controls.
- Show loading, playing, paused, blocked and error states.
- Preserve user volume choice within the app's permitted persistence model.
- Do not make sound the only way to communicate status.
- Avoid loud UI sounds and rapid repeated triggers.
- Respect operating-system volume and silent-mode expectations; do not attempt to bypass them.
- Provide captions/transcripts for meaningful speech or audio-only information.
- Ensure controls are keyboard accessible and have accessible names.

## Latency
- AudioContext latencyHint is a request, not a guarantee.
- baseLatency estimates processing latency from the audio graph to the host audio subsystem.
- outputLatency is a separate estimate and has newer browser support; feature-detect it.
- Bluetooth devices can add substantial external latency not fully represented by browser values.
- Interactive instruments and rhythm-critical interactions need device testing; background playback can tolerate more latency.

## Mobile considerations
- Test real iOS and Android devices, not only desktop emulation.
- Check first-tap behavior, screen lock, tab switching, route changes, headphones/Bluetooth, low battery and incoming-call interruption.
- Avoid repeated context creation; share one context where practical.
- Consider data usage for streaming and download size for decoded samples.
- Never assume background timers or audio behavior are identical across browsers.

## Sources
- https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- https://developer.chrome.com/blog/autoplay
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/baseLatency
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/outputLatency

## Gaps
No iOS/Android browser test, Bluetooth test, screen-reader test or latency measurement was performed. Browser policies can change; retest current target versions.
