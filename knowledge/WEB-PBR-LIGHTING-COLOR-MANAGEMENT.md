# PBR, Lighting & Color Management

**Status:** PARTIALLY VERIFIED

## Metallic-roughness workflow
Three.js MeshStandardMaterial uses a physically based metallic-roughness model. Roughness controls micro-surface scattering; metalness controls whether the surface behaves like a conductor or dielectric. These parameters must be supported by plausible lighting and correctly authored texture maps.

## Environment lighting
PBR materials generally need an environment map for convincing reflections and indirect illumination. PMREMGenerator creates a prefiltered, mipmapped radiance environment map for image-based lighting. Environment quality and resolution affect both visual fidelity and memory/cost.

## Color pipeline
Three.js uses Linear-sRGB as its working space for lighting and rendering. Typical color textures (PNG/JPEG base color/emissive) should be tagged as SRGBColorSpace. Non-color data maps (normal, roughness, metalness, AO) generally use NoColorSpace. Linear/HDR environment data needs the appropriate linear assignment.

The output stage converts from the working space to display output. When post-processing is used, the final OutputPass is important for tone mapping/output color conversion. Custom shaders must handle output color conversion correctly.

## Common visual defects
- Base color looks too dark/bright due to missing or duplicate color conversion.
- Metallic objects appear black/flat because environment illumination is absent.
- Roughness/normal maps are mistakenly tagged as sRGB color.
- Excessive exposure or bloom clips highlights.
- Uncalibrated scale/light intensity makes results inconsistent.

## Practical QA
- Inspect each texture's semantic role and colorSpace.
- Compare material under a neutral HDR environment and final scene lighting.
- Check highlights, shadow detail and roughness range.
- Compare direct canvas output against post-processing output.
- Validate on mobile displays with different brightness and gamut behavior.

## Sources
- [Three.js Color Management](https://threejs.org/manual/pages/color-management.html)
- [Three.js Materials](https://threejs.org/manual/pages/materials.html)
- [MeshStandardMaterial](https://threejs.org/docs/pages/MeshStandardMaterial.html)
- [PMREMGenerator](https://threejs.org/docs/pages/PMREMGenerator.html)

## Gaps
No material calibration scene or texture audit was run. Visual consistency across displays remains untested.
