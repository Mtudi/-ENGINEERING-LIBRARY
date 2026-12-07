# Web Audio API — Graph Architecture

**Status:** PARTIALLY VERIFIED — standards and documentation reviewed; no runtime implementation tested.

## Mental model
Web Audio is a directed graph of AudioNodes owned by an AudioContext. Sources feed processing nodes; the final path reaches context.destination. A graph can branch for parallel effects, metering or visualization.

```text
Media / Buffer / Oscillator
          |
      Source Node
          |
       GainNode  <--- master/category controls
          |
   Filter / Effects (optional)
          |
      +---+------------------+
      |                      |
   AnalyserNode          PannerNode
   (read only)               |
      |                   Destination
   Visuals
```

The diagram is conceptual: analysis may be inserted at different points depending on whether the visualization should reflect pre- or post-effects audio.

## Source selection
- **HTMLMediaElement:** convenient for long tracks and streaming; native media controls and buffering remain useful. Route through createMediaElementSource() when Web Audio processing is needed.
- **AudioBufferSourceNode:** decoded buffer playback, ideal for short one-shot effects and tightly scheduled clips. A source node is one-shot; create a new source for each playback.
- **OscillatorNode:** procedural tones and test signals.
- **MediaStreamAudioSourceNode:** live capture/stream input; requires permission and privacy handling.

## Graph ownership rules
- One application-level controller should own AudioContext and shared master gain.
- Components may request sounds through a narrow API, but should not create independent contexts casually.
- Keep graph topology explicit and documented.
- Disconnect temporary nodes after playback; clear references to buffers and nodes when no longer needed.
- Avoid connecting a source twice to audible destinations unintentionally, which can double output level.
- Separate analysis branches from the main signal path where possible.

## Gain staging
Use GainNode for master, category and per-source levels. Prevent clipping by controlling combined signal levels; do not assume the browser will automatically create a safe mix. Apply smooth parameter ramps for audible gain changes rather than abrupt jumps that can click.

## Minimal implementation sketch
```js
const context = new AudioContext();
const master = context.createGain();
master.gain.value = 0.8;
master.connect(context.destination);

function playBuffer(buffer) {
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(master);
  source.start(context.currentTime);
  source.addEventListener("ended", () => source.disconnect(), { once: true });
}
```
This sketch omits loading, user activation, error handling, voice limits and ownership/teardown. Do not copy it as a complete production controller.

## When to add a library
Native Web Audio is sufficient for simple playback, routing, filters, analysers and procedural effects. Consider Tone.js for musical scheduling, instruments and higher-level synthesis. A library does not remove the need to understand context state, browser policy, resource ownership or output latency.

## Sources
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- https://www.w3.org/TR/webaudio/

## Gaps
No code executed. Cross-browser node behavior, memory ownership and real output levels remain to be validated in target browsers/devices.
