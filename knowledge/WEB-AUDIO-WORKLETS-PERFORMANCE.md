# AudioWorklet, Performance & Resource Lifecycle

**Status:** PARTIALLY VERIFIED — platform documentation reviewed; no DSP processor or profiling executed.

## When AudioWorklet is justified
Use AudioWorklet when custom audio processing must run on the audio rendering thread, such as custom DSP, synthesis or low-latency processing. It avoids the main-thread execution model of deprecated ScriptProcessorNode. It is not automatically faster for every task and introduces processor code, message passing and lifecycle complexity.

## Constraints
- AudioWorklet modules require a secure context (HTTPS in supported browsers).
- Keep process() deterministic and bounded; avoid allocations and blocking operations in the audio render path.
- Avoid expensive work or synchronous messaging.
- Use MessagePort for control/telemetry, but do not flood it with per-sample or per-frame messages.
- Return the correct processor lifetime signal; do not keep silent processors alive unnecessarily.
- Feature-detect support and define fallback behavior.

## Performance strategy
- Reuse AudioNodes where appropriate; do not construct complex graphs on every interaction.
- Limit simultaneous voices and short-sound overlap.
- Decode/cache frequently reused short samples; release unused buffers.
- Suspend contexts when audio is not needed to reduce CPU and battery usage.
- Avoid running FFT analysis at unnecessarily high rates.
- Keep rendering and audio processing responsibilities separate.
- Profile on low/mid-range phones; desktop CPU results do not predict mobile thermals or battery.

## Lifecycle checklist
- Create context lazily from user action.
- Handle statechange and rejected resume/play promises.
- Stop active sources during teardown.
- Disconnect nodes and remove event listeners.
- Cancel animation/scheduler loops owned by the audio feature.
- Release references to buffers and processor nodes.
- Close context only when the application no longer needs it; close() releases system audio resources but does not itself erase every JavaScript reference.
- Test repeated mount/unmount and route transitions for leaks.

## Sources
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet
- https://developer.mozilla.org/en-US/docs/Web/API/AudioWorkletNode
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/suspend
- https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/close
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API

## Gaps
No AudioWorklet implementation, memory profile, CPU/battery benchmark or stress test was performed.
