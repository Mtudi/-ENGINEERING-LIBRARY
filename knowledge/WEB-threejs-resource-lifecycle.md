# Three.js Resource Lifecycle and GPU Disposal

- **Category:** WEB / LIB
- **Status:** Reviewed (documentation-based; implementation example not runtime-tested)
- **Evidence:** VERIFIED against current official Three.js documentation for the documented API behavior
- **Created:** 2026-12-07
- **Last verified:** 2026-12-07
- **Tools / versions:** Three.js documentation accessed 2026-12-07; exact package version for our future project is not selected yet.

## Problem or question

How should a Three.js application release GPU-side resources when a scene, model, or interactive experience is no longer needed?

## Core concept

Removing an Object3D from a Scene only changes the scene graph. It does not automatically free the GPU resources associated with its geometry, material, or textures.

Three.js deliberately leaves resource lifetime management to the application because resources may be shared and the engine cannot infer when the application is truly finished with them.

## Resource disposal map

| Resource | Cleanup API | Important detail |
|---|---|---|
| BufferGeometry | `geometry.dispose()` | Releases renderer-side geometry buffers |
| Material | `material.dispose()` | Releases material-related GPU resources; does not dispose its textures |
| Texture | `texture.dispose()` | Dispose separately; textures may be shared |
| WebGLRenderTarget | `renderTarget.dispose()` | Releases target textures and framebuffer-related resources |
| Skeleton | `skeleton.dispose()` | Only when no active skinned mesh still uses it |
| WebGLRenderer | `renderer.dispose()` | Call when the renderer instance is permanently no longer used |
| ImageBitmap source | `imageBitmap.close()` | Application-level CPU-side cleanup where ownership permits |
| Controls / post-processing passes | Class-specific `dispose()` | Check the API for event listeners and internal targets |

## Lifecycle pattern

A scene module should expose an explicit lifecycle:

1. `init(container)` — create renderer, scene, camera, resources, listeners.
2. `start()` — begin rendering or animation.
3. `stop()` — stop the animation loop and suspend active work.
4. `dispose()` — remove listeners, detach scene objects, release owned resources, and dispose the renderer if the module owns it.

Do not conflate `stop()` with `dispose()`: a scene may be paused and resumed, while a disposed renderer instance should not be reused.

## Minimal illustrative cleanup

```js
function disposeMaterial(material, disposedTextures = new Set()) {
  const materials = Array.isArray(material) ? material : [material];

  for (const item of materials) {
    if (!item) continue;

    // Textures are independent resources and may be shared.
    for (const value of Object.values(item)) {
      if (value?.isTexture && !disposedTextures.has(value)) {
        disposedTextures.add(value);
        value.dispose();
      }
    }

    item.dispose();
  }
}

function disposeOwnedSceneResources(root) {
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  root.traverse((object) => {
    if (object.geometry) geometries.add(object.geometry);

    const list = Array.isArray(object.material)
      ? object.material
      : object.material ? [object.material] : [];

    for (const material of list) {
      materials.add(material);
      for (const value of Object.values(material)) {
        if (value?.isTexture) textures.add(value);
      }
    }

    if (object.skeleton) {
      // Only dispose if this scene owns the skeleton and no other
      // live skinned mesh uses it.
    }
  });

  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) material.dispose();
  for (const texture of textures) texture.dispose();
}
```

This is an illustrative ownership pattern, not a universal drop-in disposer. Production cleanup must account for nested uniforms, shader materials, render targets, loader caches, shared assets, ImageBitmap ownership, skeleton sharing, and addon-specific resources.

## Ownership rule — critical

A resource should be disposed by the system that owns its lifetime.

If two scenes share one texture, disposing it while either scene still uses it can break rendering. Use explicit ownership, reference counting, or a central asset manager for shared resources. Do not blindly dispose every resource reachable from a scene graph.

## Diagnostics

Use `renderer.info` to inspect renderer-side counts such as geometries, textures, and shader programs while repeatedly loading and unloading scenes.

Interpret the values carefully: Three.js may retain internal reusable resources, so a non-zero count after cleanup is not automatically proof of a leak. Compare repeated cycles and investigate whether counts grow without returning to a stable baseline.

## When to use

- Switching between 3D scenes or product models
- Opening and closing 3D modals or configurators
- Replacing loaded GLTF/GLB assets
- Tearing down a route or component that owns a renderer
- Releasing post-processing pipelines and render targets

## When not to use

- Do not dispose shared cached resources just because one consumer unmounts.
- Do not destroy a renderer if the same module is only being paused.
- Do not call cleanup indiscriminately every frame or during ordinary object visibility changes.

## Edge cases and failure modes

- Removing a mesh without disposing owned geometry/material/texture can retain GPU allocations.
- Disposing a material does not dispose its maps.
- Shared geometry, materials, textures, and skeletons require ownership coordination.
- ImageBitmap may retain CPU-side memory after the texture is disposed unless closed by its owner.
- Controls and post-processing passes may own event listeners or render targets.
- Disposing then reusing a renderer or controls instance is not a valid lifecycle strategy.
- Renderer counters can include internal resources that are expected to persist.

## Security, accessibility, and performance

- **Performance:** correct disposal limits unnecessary GPU memory retention and reduces risk of context loss on constrained devices.
- **Mobile:** repeated scene transitions should be profiled on real target devices; desktop success is insufficient.
- **Accessibility:** a WebGL scene must not be the only way to access essential information or controls.
- **Security:** no direct security issue in disposal itself; asset loading and external resource origins need separate review.

## Verification

- **What was checked:** official Three.js manual and API documentation for disposal behavior and renderer diagnostics.
- **Environment:** documentation review only.
- **Result:** documented disposal responsibilities and APIs confirmed from official references.
- **Not tested:** no executable implementation, memory profile, browser test, mobile-device test, or benchmark has been run.

## References

- [Three.js — How to dispose of objects](https://threejs.org/manual/pages/how-to-dispose-of-objects.html)
- [Three.js — Cleanup](https://threejs.org/manual/pages/cleanup.html)
- [Three.js — WebGLRenderer API](https://threejs.org/docs/pages/WebGLRenderer.html)
- [Three.js — Material API](https://threejs.org/docs/pages/Material.html)
- [Three.js — Texture API](https://threejs.org/docs/pages/Texture.html)

## Reuse notes

Apply this pattern to the Lando-inspired 3D hero and any future MATUDI product configurator, portfolio scene, or interactive 3D project. Before implementation, define which module owns each geometry, material, texture, render target, control, and renderer.
