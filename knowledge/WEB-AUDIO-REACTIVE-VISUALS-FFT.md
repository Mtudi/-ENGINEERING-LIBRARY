# Audio-Reactive Visuals — FFT, Envelopes & Beat Detection

**Status:** PARTIALLY VERIFIED — API references reviewed; no visualizer or signal analysis tested.

## Pipeline
Audio source → AnalyserNode → frequency/time-domain arrays → band features → normalization → smoothing/envelope → visual parameters.

## FFT fundamentals
- fftSize is a power of two from 32 to 32768; frequencyBinCount equals fftSize / 2.
- Each frequency bin represents a band from 0 Hz to the Nyquist frequency (sampleRate / 2).
- Larger FFT windows provide finer frequency resolution but represent a longer time window and can make transient response less immediate.
- getByteFrequencyData() returns scaled byte values; getFloatFrequencyData() returns decibel values.
- getByteTimeDomainData() / getFloatTimeDomainData() provide waveform samples.

Approximate bin spacing:
`frequency resolution = sampleRate / fftSize`
This is spacing between FFT bins, not a guarantee of perceptual or musical note accuracy.

## Better visual features
Do not drive every mesh directly from raw FFT bins. Aggregate into perceptually useful bands (e.g. low, mid, high), compute a normalized feature, and smooth it. Consider:
- low-band energy for bass response;
- mid-band energy for body/voice-range response;
- high-band energy for sparkle/transients;
- RMS/time-domain amplitude for overall energy;
- spectral flux or onset heuristics for transient detection.

These are visual control features, not robust semantic music understanding.

## Smoothing
AnalyserNode.smoothingTimeConstant smooths frequency data across analysis frames. Additional attack/release envelope smoothing can make motion intentional:
- fast attack for impacts;
- slower release to avoid jitter;
- clamp and normalize per source/track;
- avoid smoothing twice without understanding the resulting lag.

## Beat detection warning
A threshold crossing in bass energy is not reliable beat tracking. Music may have syncopation, quiet sections, dense percussion or strong non-beat transients. For a designed experience, use authored beat markers or known timeline metadata. For arbitrary tracks, label heuristic beat detection as approximate and test across genres.

## Performance guidance
- Reuse typed arrays; do not allocate arrays every frame.
- Read analyser data once per visual update and share derived features.
- Reduce visual update rate when the scene is static or offscreen.
- Use a small set of aggregate controls rather than per-object JS work for thousands of objects.
- Avoid expensive post-processing solely to make the audio response visible.
- Keep audio running independently if visual updates are throttled.

## Example
```js
const analyser = context.createAnalyser();
analyser.fftSize = 1024;
analyser.smoothingTimeConstant = 0.78;
const bins = new Uint8Array(analyser.frequencyBinCount);

function readFeatures() {
  analyser.getByteFrequencyData(bins);
  // Aggregate selected bin ranges into low/mid/high features.
  // Normalize, clamp, smooth, then expose to the visual layer.
}
```
This is a starting sketch, not a full band mapping or calibrated detector.

## Sources
- https://www.w3.org/TR/webaudio/#AnalyserNode
- https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/fftSize
- https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/frequencyBinCount
- https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/getByteFrequencyData
- https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode/smoothingTimeConstant

## Gaps
No FFT feature extraction, beat detector, mobile GPU test or CPU benchmark was performed. Tune fftSize and smoothing from actual content and target devices.
