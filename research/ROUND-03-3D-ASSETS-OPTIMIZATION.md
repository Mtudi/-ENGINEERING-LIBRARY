# Developer Tools Discovery — Round 03
## 3D Assets & Optimization

**Status:** PARTIALLY VERIFIED  
**Research date:** 2026-12-07  
**Pipeline:** Blender → glTF/GLB → glTF Transform → Three.js GLTFLoader

## Executive summary

A web-ready 3D asset pipeline must optimize three distinct cost centers:

1. Geometry payload and decode cost — vertex/index data, animation tracks and morph targets.
2. Texture download and GPU memory — image dimensions, formats, mipmaps and GPU-supported compressed formats.
3. Scene/runtime cost — draw calls, material count, shader complexity, transparency, shadows, post-processing and render resolution.

No single compression algorithm solves all three.

## Recommended baseline

- Author and clean models in Blender.
- Export glTF 2.0 as GLB for convenient single-file delivery unless separate resources or streaming justify glTF.
- Inspect the export before optimizing.
- Run a controlled optimization pass with glTF Transform.
- Choose Meshopt or Draco for geometry compression after comparing size, decode behavior, compatibility and visual fidelity.
- Use KTX2/Basis Universal for GPU texture delivery when the runtime supports it; resize textures to actual on-screen needs.
- Load through Three.js GLTFLoader with only the decoders required by that asset.
- Keep original source assets and optimized runtime artifacts separately.

## Technique comparison

| Technique | Primary target | Benefit | Trade-off |
|---|---|---|---|
| Draco | Mesh geometry | Strong geometry compression | Runtime decode overhead; requires DRACOLoader |
| Meshopt | Geometry, morph targets, animation buffers | Efficient compressed buffers and fast decode | Requires Meshopt decoder |
| KTX2 + BasisU | Textures | Smaller transfer and GPU-compressed texture memory | Runtime transcoding and quality tuning |
| WebP / AVIF | Texture transfer | Smaller network payload | Does not provide the same GPU-memory benefit as KTX2 |
| Simplification | Mesh topology | Fewer triangles | Lossy; silhouette/detail can change |
| Resize | Texture dimensions | Lower download and VRAM cost | Visible detail loss at close camera distances |
| Join / Instancing | Scene organization | Lower draw-call overhead | May reduce per-object transform/material flexibility |

## Tool decisions

### Blender
Use as the authoring and cleanup environment. Current Blender documentation describes glTF export for meshes, materials, textures, cameras, lights, extensions and animation. The current manual also documents Draco and Meshopt compression settings.

### glTF Transform
Recommended first optimization tool to evaluate. It offers inspection, pruning, deduplication, simplification, geometry compression and texture transforms via CLI or JavaScript API. Its optimize command uses defaults that may not fit every scene; inspect first and select transformations deliberately.

### Three.js loaders
Three.js GLTFLoader supports Draco, KTX2/BasisU and Meshopt through explicit loader configuration. Only configure a decoder if the asset actually uses that extension.

## Practical pipeline

1. Preserve source .blend and unoptimized .glb.
2. Remove hidden/unneeded objects, duplicate materials, unused animations and excess geometry.
3. Confirm scale, origin, orientation, normals, UVs, material appearance and animation clips.
4. Export GLB.
5. Inspect payload: texture dimensions/bytes, mesh counts, material count, animation tracks and extensions.
6. Make a copy for optimization.
7. Optimize one class of data at a time so regressions can be attributed.
8. Validate in an independent glTF viewer and in the actual Three.js application.
9. Compare before/after file size, scene structure, image quality, visual fidelity, load time, memory estimate, draw calls and frame time.
10. Test a low/mid-range Android device and a desktop browser.

## Blender export cautions

- Blender quads and n-gons are triangulated during glTF export.
- UV seams and flat-shaded edges can increase exported vertex counts.
- Curves and other non-mesh data may need conversion to mesh.
- Blender's node material system is not identical to glTF PBR; inspect exported materials in the target viewer.
- Animation actions/NLA tracks and skinning must be deliberately configured.
- If using Draco or Meshopt export, verify the actual extension and target runtime decoder support.

## Community observations

A recent r/threejs Blender-to-Three.js pipeline discussion recommends reducing polygons, baking textures, exporting GLB and optimizing with glTF Transform; it also emphasizes testing on phones rather than assuming desktop performance: https://www.reddit.com/r/threejs/comments/1xls420/what_does_your_blender_threejs_pipeline_look_like/

A mobile optimization thread reports that geometry and texture compression can reduce payload and memory, but also describes decoder setup and node naming/transform changes as practical gotchas: https://www.reddit.com/r/threejs/comments/xfi5pq

A separate report found that transmission/blending material behavior, rather than geometry compression, caused a major frame-rate issue in one scene: https://www.reddit.com/r/threejs/comments/1d6ey22

These are practitioner reports, not controlled benchmarks.

## Suggested Lando Norris case-study sequence

1. Build or obtain one legally usable vehicle asset and record provenance/license.
2. Import into Blender; inspect scale, axes, materials, topology and textures.
3. Export a baseline GLB with no lossy compression.
4. Optimize one variable at a time: texture size, Meshopt, Draco, KTX2, simplification.
5. Record before/after output sizes and visual differences.
6. Load baseline and optimized variants in Three.js.
7. Test camera movement, lighting, transparency, reflections, animation and resize.
8. Compare real-device performance and choose the best trade-off.

Do not assume a downloaded F1 car model is licensed for reuse merely because it is publicly accessible. Check explicit license and any trademark/photographic restrictions.

## Acceptance criteria

- [ ] Original editable source retained.
- [ ] Asset license/provenance recorded.
- [ ] No missing textures or material regressions.
- [ ] Correct scale/orientation/pivot and animation clips.
- [ ] Geometry/texture extensions match runtime loaders.
- [ ] Scene hierarchy and names preserved where application code depends on them.
- [ ] No unacceptable silhouette, UV, normal or animation artifacts.
- [ ] Load and render performance measured on target devices.
- [ ] WebGL failure/fallback path considered.
- [ ] Results and test environment recorded.

## Official references

- Blender glTF export manual: https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html
- Blender 5.4 export compression options: https://docs.blender.org/manual/nb/5.4/addons/scene_gltf2.html
- glTF 2.0 / GLB specification: https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.pdf
- Khronos extension registry: https://github.com/KhronosGroup/glTF/blob/main/extensions/README.md
- Three.js GLTFLoader: https://threejs.org/docs/pages/GLTFLoader.html
- glTF Transform CLI: https://gltf-transform.dev/cli
- Meshoptimizer glTF guide: https://meshoptimizer.org/gltf/
- Khronos KTX overview: https://www.khronos.org/ktx/
- KHR_texture_basisu: https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_texture_basisu/README.md
- KHR_draco_mesh_compression: https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_draco_mesh_compression/README.md
- EXT_meshopt_compression: https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Vendor/EXT_meshopt_compression/README.md

## Validation boundary

Research is based on official documentation/specifications and selected Reddit practitioner reports. No Blender export, glTF Transform command, decoder setup, Three.js runtime, benchmark, mobile test or license review of a specific model was performed.
