# Shader Fundamentals — GLSL, ShaderMaterial & TSL

**Status:** PARTIALLY VERIFIED

## Pipeline basics
- **Vertex shader:** transforms vertex attributes (position, normal, UV, color) and writes clip-space position.
- **Fragment shader:** computes the output for covered fragments, commonly sampling textures and evaluating material/light effects.
- **Uniforms:** values shared across shader invocations for a draw (time, matrices, colors, parameters).
- **Attributes:** per-vertex/per-instance data supplied by geometry buffers.
- **Varyings:** values interpolated from vertices to fragments.

## Three.js WebGL path
ShaderMaterial provides a custom GLSL shader and named uniforms. Built-in attributes/uniforms are supplied by Three.js; RawShaderMaterial gives more direct control. ShaderMaterial is documented for WebGLRenderer, so do not assume it is portable to WebGPURenderer.

## WebGPU path
Three.js uses TSL/node materials to describe shader logic that can be transpiled to WGSL or GLSL for its supported backends. Treat TSL as a separate migration and learning path, not a syntax-compatible drop-in for GLSL.

## Learning sequence
1. Coordinate spaces and matrix transforms.
2. Vertex/fragment pipeline and interpolated varyings.
3. Uniforms, attributes, textures and UV mapping.
4. Normals, lighting and normal transforms.
5. Time-based deformation and procedural noise.
6. Instancing and per-instance attributes.
7. Render targets, depth, screen-space effects.
8. TSL and WebGPU compute when fundamentals are understood.

## Performance and correctness
- Avoid expensive per-fragment loops and repeated texture fetches without profiling.
- Minimize divergent branches in hot shader paths where practical.
- Use appropriate precision and texture formats.
- Avoid CPU readback/synchronous GPU waits in frame loops.
- Test shader compilation and precision on multiple GPU vendors; desktop success does not guarantee mobile success.
- Keep shader inputs and color-space conversions explicit.

## Sources
- [Three.js ShaderMaterial](https://threejs.org/docs/pages/ShaderMaterial.html)
- [Khronos WebGL 2.0 specification](https://registry.khronos.org/webgl/specs/2.0/)
- [Three.js WebGPURenderer manual](https://threejs.org/manual/pages/webgpurenderer.html)

## Gaps
No GLSL/TSL shader was authored or compiled in this round. Examples should be tested in the exact Three.js version and device matrix before reuse.
