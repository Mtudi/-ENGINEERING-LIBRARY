# Real-Time Rendering Pipeline & Post-Processing

**Status:** PARTIALLY VERIFIED

## Simplified frame pipeline
1. Update input, animation, simulation and scene transforms.
2. Cull objects outside the camera view where possible.
3. Submit geometry/material work to the GPU.
4. Rasterize primitives and run fragment shading/depth/blending.
5. Optionally render intermediate targets and post-processing passes.
6. Apply tone mapping and output color-space conversion.
7. Present the final frame.

Actual renderer internals and pass order vary; this is a conceptual model for reasoning about cost.

## EffectComposer (WebGL)
The Three.js post-processing stack uses render targets and passes. A typical chain includes RenderPass, one or more effects, and OutputPass at the end. Examples include UnrealBloomPass, SMAAPass, SSAO/GTAO and custom ShaderPass.

## Cost model
Each pass may require another fullscreen draw and reads/writes render targets. Multiple high-resolution passes increase bandwidth and memory. Half/quarter-resolution effects can reduce cost when visual quality permits. Bloom, SSAO, SSR, depth of field and temporal effects can be particularly expensive.

## Rules
- Start with the smallest effect chain that meets the art direction.
- Profile each pass by disabling it individually.
- Clamp composer pixel ratio/render-target resolution on mobile.
- Avoid duplicating tone mapping or color conversion.
- Resize and dispose render targets correctly.
- Avoid unnecessary effects that do not materially improve the image.
- Keep a reduced-effects path for constrained hardware.

## WebGPU distinction
WebGPURenderer has a newer node-based post-processing pipeline; do not assume WebGL EffectComposer passes are compatible. Rebuild effects in the supported node/TSL system.

## Sources
- [Three.js PostProcessing docs](https://threejs.org/docs/pages/PostProcessing.html)
- [Three.js WebGPURenderer manual](https://threejs.org/manual/pages/webgpurenderer.html)
- [Three.js Color Management](https://threejs.org/manual/pages/color-management.html)

## Gaps
No pass-by-pass GPU timing or render-target memory measurement was collected. Effect cost is scene/device dependent.
