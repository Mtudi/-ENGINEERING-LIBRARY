# Three.js — 3D Rendering on the Web

**Status:** PARTIALLY VERIFIED  
**Category:** 3D / WebGL / Rendering  
**Recommended use:** Interactive product scenes, 3D portfolios, scroll-linked 3D storytelling.

## What it is
Three.js is a JavaScript 3D library. A basic scene needs a scene graph, camera and renderer; geometry and materials define renderable objects.

## When to use
- The design requires real-time 3D geometry, camera movement, lighting, materials or interaction.
- A 3D model or scene contributes meaningful information or storytelling.

Avoid it for decorative effects that CSS/SVG/video can achieve more cheaply.

## Core lifecycle
1. Create renderer, scene, camera.
2. Load/create geometry, materials, textures and models.
3. Update dimensions and camera projection on resize.
4. Render only as frequently as the experience requires.
5. Dispose GPU-backed resources when the scene/asset is no longer needed.

## Performance rules
- Cap renderer pixel ratio; rendering cost rises with pixel count.
- Prefer compressed, appropriately sized textures and geometry.
- Avoid unnecessary dynamic shadows and expensive post-processing.
- Reuse geometry/materials where appropriate.
- Pause or reduce rendering when the page is hidden or scene is static.
- Handle WebGL context loss and provide a non-WebGL fallback.
- Profile on target mobile hardware; desktop performance is not a proxy.

## Memory trap
Removing a mesh from a scene does not automatically free its GPU allocations. Dispose obsolete geometries, materials and textures. Texture disposal is separate from material disposal. Be careful when resources are shared: do not dispose a resource still used elsewhere.

A 1024×1024 texture may occupy several megabytes after GPU upload even when its compressed file is much smaller. See official cleanup guide.

## Minimal conceptual structure
```js
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(width, height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

function render() {
  renderer.render(scene, camera);
}
```
This is a structural sketch, not a complete production implementation.

## Decision
**Required** only for a project whose core experience genuinely needs 3D. Otherwise use CSS transforms, SVG, canvas 2D or pre-rendered video.

## Sources
- https://threejs.org/manual/pages/creating-a-scene.html
- https://threejs.org/manual/pages/how-to-dispose-of-objects.html
- https://threejs.org/manual/pages/cleanup.html
- https://threejs.org/docs/pages/WebGLRenderer.html

**Validation:** Official documentation reviewed. No sample was executed or benchmarked.
