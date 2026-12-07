# Round 14 — Advanced 3D Engineering & Real-Time Graphics

**Status:** PARTIALLY VERIFIED  
**Scope:** WebGL/WebGPU, shaders, rendering pipeline, PBR, color management, post-processing, GPU compute, transforms, and 3D QA.

## Objective
Build a technically grounded reference for real-time browser graphics. Understand the rendering pipeline and choose APIs based on browser/device requirements rather than novelty.

## Architecture decisions

1. **WebGL 2 remains a practical compatibility baseline** for broad browser/device coverage and mature Three.js projects.
2. **WebGPU is the forward-looking API for modern graphics and compute**, but browser availability and hardware support must be checked at runtime. MDN currently labels the API as limited availability and secure-context only.
3. **Three.js WebGPURenderer is evolving.** It can fall back to a WebGL 2 backend, but its documentation still describes migration limitations and an experimental maturity state. It does not support the same custom ShaderMaterial/onBeforeCompile and EffectComposer workflows; TSL/node materials and its new post-processing stack are the migration path.
4. **Use built-in materials first.** Move to custom GLSL/TSL only when the visual requirement cannot be met cleanly or efficiently with built-in materials.
5. **Correct color management is non-negotiable.** Color textures, data textures, linear working space, tone mapping, and output conversion must be assigned deliberately.
6. **PBR needs a coherent lighting environment.** Metallic-roughness parameters alone do not create realism; environment lighting, scale, exposure and texture calibration matter.
7. **Post-processing is a render pipeline, not free decoration.** Every full-screen pass may add bandwidth, render-target memory and GPU work.
8. **GPU compute is conditional.** It is useful for large parallel workloads such as particle simulation, but introduces synchronization, data-layout, debugging and device-support complexity.
9. **Mathematics is foundational.** Understand local/world/view/clip spaces, matrices, quaternions, camera projection, frustum and depth before layering effects.

## Practical stack recommendation

| Need | Starting point | Escalation |
|---|---|---|
| Interactive 3D website | Three.js + WebGLRenderer | WebGPURenderer after capability validation |
| Standard product material | MeshStandardMaterial / MeshPhysicalMaterial | Node/TSL or custom shader |
| Custom surface deformation/effect | ShaderMaterial (WebGL) | TSL/WGSL path for WebGPU |
| Glow/color effects | Small EffectComposer chain | WebGPU node post-processing |
| Large particle simulation | CPU/instancing baseline | GPGPU/WebGPU compute when measured |
| Physical motion | Rapier/cannon-es when needed | GPU simulation only for suitable parallel systems |

## Failure modes to prevent
- WebGPU-only feature with no fallback or user-facing failure state.
- Migrating to WebGPURenderer while assuming all WebGL custom shaders and EffectComposer passes will work.
- Double/missing color-space conversion.
- PBR materials without a suitable environment map.
- Too many post-processing passes at full device pixel ratio.
- CPU/GPU synchronization stalls from frequent readback.
- Transform ownership conflicts between animation, physics and interaction systems.
- GPU resource leaks and missing context/device-loss handling.

## Sources
- [Three.js WebGPURenderer manual](https://threejs.org/manual/pages/webgpurenderer.html)
- [MDN WebGPU API](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)
- [Khronos WebGL 2.0 specification](https://registry.khronos.org/webgl/specs/2.0/)
- [Three.js color management](https://threejs.org/manual/pages/color-management.html)
- [Three.js materials](https://threejs.org/manual/pages/materials.html)
- [Three.js ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)
- [Three.js post-processing](https://threejs.org/docs/pages/PostProcessing.html)
- [Three.js examples — GPU compute](https://threejs.org/examples/?q=gpg)

## Gaps
No renderer migration, shader compilation, GPU compute workload, cross-browser test, or device benchmark was performed. Browser support and Three.js API maturity must be rechecked against the exact version used by a project.
