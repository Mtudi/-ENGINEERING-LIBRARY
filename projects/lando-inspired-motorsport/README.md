# Lando-Inspired Motorsport Experience — Learning Case Study

- **Status:** Planning
- **Evidence:** PARTIALLY VERIFIED
- **Date:** 2026-12-07
- **Implementation:** Not started
- **Original reference:** https://landonorris.com/

## Objective

Build an original, premium motorsport-inspired web experience as a structured learning project. The purpose is to develop reusable engineering skills and extract patterns for this library, not to reproduce a real driver's protected identity, branding, photography, or proprietary assets.

## Confirmed project choices

- **Stack direction:** Three.js + GSAP + Rive
- **Project format:** Structured HTML/CSS/JavaScript modules
- **Planning requirement:** Architecture, asset strategy, and implementation plan before coding
- **Constraint:** Do not modify the reference website or use its protected assets without permission.

## Proposed architecture — not yet implemented

- Vite as a development/build tool
- HTML, CSS, and JavaScript ES modules
- Three.js for a focused 3D scene
- GSAP / ScrollTrigger for coordinated motion
- Rive for interactive vector UI, only where it adds value
- Native scrolling initially; add a separate smooth-scroll library only if justified

Potential modules: core/app, core/asset-loader, scenes, animation, interactions, components, utils, and styles.

## Asset strategy

Prefer original or properly licensed GLB/GLTF models, responsive AVIF/WebP images, licensed fonts, and authored Rive files. Record source, license, attribution, dimensions, and payload size for every shipped asset.

## Engineering risks to investigate

- Mobile GPU, memory, thermal, and battery constraints
- WebGL availability and graceful fallback
- 3D asset payload and texture memory
- Animation lifecycle and duplicate scroll control
- Correct disposal of geometries, materials, textures, renderers, and event listeners
- Reduced-motion and keyboard-accessible alternatives

## Validation status

No implementation, browser profiling, Lighthouse run, device test, or E2E test has been performed for this project yet. The architecture above is a planning proposal, not a validated implementation.

## Knowledge to extract during implementation

- Three.js scene lifecycle and resource disposal
- GLB/GLTF loading and asset optimization
- GSAP timeline and ScrollTrigger patterns
- Rive integration and state-machine control
- Responsive WebGL quality scaling and fallback design
- Performance profiling and accessibility for motion-heavy interfaces

## Next milestone

Choose the visual direction and first 3D hero subject, then create the foundation without touching the original reference site.


## First engineering knowledge entry

- [Three.js Resource Lifecycle and GPU Disposal](../../knowledge/WEB-threejs-resource-lifecycle.md)
- **Evidence:** official documentation reviewed; no project implementation or runtime profiling yet.
- **Learning objective:** implement explicit scene ownership and cleanup before adding complex 3D interactions.
