# 3D Asset QA — Web Delivery Checklist

**Status:** PARTIALLY VERIFIED  
**Category:** QA / performance / licensing

## Before optimization
- [ ] Record original file size and format.
- [ ] Record triangle/vertex counts and object/material counts.
- [ ] Record texture dimensions, formats and total source bytes.
- [ ] Record animation clips, morph targets and skeleton/bone count.
- [ ] Record object names, hierarchy, pivots, transforms and units.
- [ ] Record asset source, creator, license, attribution and permitted use.

## After optimization
- [ ] File loads with the expected decoders.
- [ ] All materials/textures render correctly.
- [ ] No unexpected missing objects or renamed nodes.
- [ ] No unacceptable silhouette/topology loss.
- [ ] UV seams, normals, tangent space and alpha behave correctly.
- [ ] Animation timing, skinning and morph targets remain correct.
- [ ] Camera framing and model scale remain correct.
- [ ] File size and texture memory estimates recorded.
- [ ] Draw calls, frame time and load/decode time measured.
- [ ] Test on low/mid-range Android, desktop and an alternate browser engine when available.

## Common false assumptions
- A smaller GLB does not guarantee higher FPS.
- Draco/Meshopt reduce payload/decode data, not shader cost or overdraw.
- KTX2 can reduce GPU texture memory, but it does not reduce triangle count.
- Reducing triangles may not help if the scene is fill-rate, transmission, shadow or post-processing bound.
- Desktop emulation is not a substitute for physical mobile GPU testing.
- A public model download is not automatically licensed for commercial reuse.

## Measurements to record
- Original and optimized file bytes.
- Network transfer bytes under stated compression settings.
- Time to first visible model.
- Total load and decode time.
- Peak JS heap and GPU memory estimate, if measurable.
- Draw calls and triangles.
- Median and worst frame time during a repeatable camera path.
- Device model, OS/browser, GPU, viewport, power mode and network.

## Sources
- https://threejs.org/docs/pages/GLTFLoader.html
- https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html
- https://gltf-transform.dev/cli
- https://meshoptimizer.org/gltf/
- Practitioner discussion: https://www.reddit.com/r/threejs/comments/1d6ey22

**Validation:** This is a QA protocol, not a completed test report. No target asset was measured.
