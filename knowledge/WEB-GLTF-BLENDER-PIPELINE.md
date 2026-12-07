# Blender → glTF/GLB Asset Pipeline

**Status:** PARTIALLY VERIFIED  
**Category:** 3D asset authoring / interchange

## Why glTF
glTF 2.0 is designed for efficient transmission and runtime loading of 3D scenes. It supports meshes, PBR materials, textures, cameras, lights and animation. GLB is the binary container variant and can package JSON, buffers and images into one file.

## GLB vs glTF

| Format | Advantages | Trade-offs |
|---|---|---|
| GLB | Convenient single artifact; fewer asset-path mistakes | Less convenient when independently caching/streaming resources |
| glTF + BIN + images | Resources can be managed and cached separately | Multiple files/requests and path integrity must be maintained |

GLB is a container, not an optimization strategy.

## Blender preparation checklist
- Apply/verify transforms and consistent scale.
- Set object origins/pivots intentionally.
- Remove hidden, unused and duplicate objects.
- Remove unused materials, images and animation actions.
- Inspect normals, UV maps, tangents and smoothing.
- Prefer glTF-compatible Principled BSDF material paths.
- Verify color space: base color/emissive are color data; normal/roughness/metalness/AO are data textures.
- Bake complex shader effects that cannot be represented in glTF PBR.
- Reduce texture resolution to the required viewing distance.
- Keep animation clips named and testable.

## Export notes
Blender's glTF exporter triangulates quads and n-gons. UV seams and flat-shaded boundaries may split vertices and increase vertex count. Curves and other non-mesh data may need conversion to mesh. Check the current exporter UI for Draco/Meshopt settings and verify the produced extension in the asset.

## Recommended output strategy
Keep:
- source/model.blend — editable source.
- exports/model-baseline.glb — baseline export.
- exports/model-web.glb — optimized runtime asset.
- reports/asset-report.md — sizes, transformations, visual checks and test results.

## Sources
- https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html
- https://docs.blender.org/manual/nb/5.4/addons/scene_gltf2.html
- https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.pdf

**Validation:** Official Blender/Khronos documentation reviewed. No Blender scene was exported.
