# WebGL vs WebGPU — Renderer Selection

**Status:** PARTIALLY VERIFIED

## WebGL 2
A mature browser graphics API derived from OpenGL ES 3.0. It remains a practical baseline where compatibility, established libraries and known rendering behavior matter.

## WebGPU
A newer graphics and compute API with a more explicit modern GPU programming model. It exposes compute workloads and modern pipeline features, but availability depends on browser, OS, driver and GPU. It requires a secure context (HTTPS or localhost).

## Three.js guidance
Three.js WebGPURenderer is designed as a universal renderer with WebGPU and a WebGL 2 fallback. Initialization is asynchronous; use `await renderer.init()` when initialization must complete before other setup, or use `setAnimationLoop()` as shown in the official manual.

Important migration constraints documented by Three.js:
- WebGL ShaderMaterial, RawShaderMaterial and onBeforeCompile modifications are not supported by WebGPURenderer; port custom materials to node materials/TSL.
- EffectComposer effect passes are not supported; use the WebGPU node-based post-processing system.
- The renderer is still evolving; specific features or performance may differ by scene and version.

## Decision rule
- Choose WebGLRenderer when broad compatibility and an existing WebGL shader/post-processing stack are priorities.
- Evaluate WebGPURenderer when compute or newer rendering features justify migration and target browsers are known.
- If supporting both, build a capability/fallback strategy and test the same visual output on both backends.
- Never assume WebGPU means automatically faster; profile representative scenes on target hardware.

## Sources
- [Three.js WebGPURenderer manual](https://threejs.org/manual/pages/webgpurenderer.html)
- [MDN WebGPU API — availability](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)
- [Khronos WebGL 2.0 specification](https://registry.khronos.org/webgl/specs/2.0/)

## Gaps
No browser support matrix was generated for the project's actual audience and no renderer comparison benchmark was executed.
