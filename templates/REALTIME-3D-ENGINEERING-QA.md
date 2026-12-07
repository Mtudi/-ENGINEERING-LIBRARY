# Real-Time 3D Engineering QA Checklist

## Platform and renderer
- [ ] Browser/device support matrix recorded
- [ ] WebGL2 baseline tested
- [ ] WebGPU path capability-checked if used
- [ ] Fallback/error state tested
- [ ] Secure context requirement satisfied for WebGPU

## Assets and materials
- [ ] glTF/GLB assets inspected for scale, pivots, normals and texture roles
- [ ] Color textures tagged sRGB; data textures tagged appropriately
- [ ] Environment lighting validated for PBR materials
- [ ] Texture dimensions/formats and GPU memory pressure reviewed
- [ ] Unused resources disposed

## Shaders and rendering
- [ ] Shader compilation tested on more than one GPU/browser
- [ ] Coordinate spaces documented for custom attributes/uniforms
- [ ] Output color conversion/tone mapping correct
- [ ] Post-processing passes justified and individually profiled
- [ ] Render-target dimensions constrained on mobile
- [ ] Context/device loss and restore behavior considered

## Runtime and performance
- [ ] CPU/GPU bottleneck classified with evidence
- [ ] Draw calls, triangles, texture/geometry counts recorded
- [ ] Frame-time distribution measured, not only average FPS
- [ ] Particle count and overdraw bounded
- [ ] CPU/GPU readback avoided in hot frame loop
- [ ] Hidden/offscreen scene pauses or reduces work
- [ ] Physical mid/low-range mobile test completed
- [ ] Sustained thermal/battery behavior considered

## Accessibility and graceful degradation
- [ ] Core content remains available without WebGL/WebGPU
- [ ] Reduced-motion preference respected
- [ ] Keyboard/touch interaction works
- [ ] Motion/flash effects are not harmful
- [ ] Loading and context-loss states are understandable

## Evidence
- Device/browser/build:
- Scene and test scenario:
- Trace/benchmark:
- Known limitations:
- Reviewer:
- Date:
