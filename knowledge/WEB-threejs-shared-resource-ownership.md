# Shared GPU Resource Ownership with Reference Counting

- **Category:** WEB / LIB
- **Status:** Reviewed implementation pattern; browser validation pending
- **Evidence:** PARTIALLY VERIFIED — source-level ownership logic reviewed; runtime behavior not yet tested
- **Created:** 2026-12-07
- **Applies to:** Three.js 0.180.0 experiment; adapt API details to the installed version.

## Problem

A resource such as a texture may be consumed by multiple meshes, components, or scenes. Disposing it when one consumer is removed can break every remaining consumer. Never equate scene-graph reachability with exclusive ownership.

## Ownership model

Use three distinct ownership responsibilities:

1. **Shared-resource manager:** owns the actual shared texture and its lifetime.
2. **Consumer/payload:** owns its geometry and material, but only holds a reference to the shared texture.
3. **Release protocol:** each successful acquire must be matched by exactly one release.

For a single shared texture, the lifecycle is:

`unallocated → allocated(refs = 1) → allocated(refs = N) → allocated(refs = 1) → disposed(refs = 0)`

The manager disposes the texture only on the transition from one reference to zero, then clears its pointer. A later acquire creates a fresh texture.

## Minimal pattern

```js
let texture = null;
let references = 0;

function acquire() {
  if (!texture) texture = createTexture();
  references += 1;
  return texture;
}

function release() {
  if (references <= 0) {
    throw new Error("Reference count underflow");
  }

  references -= 1;
  if (references === 0) {
    texture.dispose();
    texture = null;
  }
}
```

This is a teaching pattern, not a production-ready asset manager. Real systems should consider idempotent ownership tokens, asynchronous loading races, cancellation, cache keys, exception-safe acquisition, and shutdown behavior.

## Invariants

- (references \ge 0)
- Every successful acquire maps to exactly one release.
- Shared resource disposal occurs if and only if its managed reference count reaches zero.
- A consumer must not directly dispose a shared resource.
- Geometry/material disposal remains separate from texture disposal.

## Failure analysis

| Failure | Consequence | Mitigation |
|---|---|---|
| Missing release | Resource remains retained | Explicit owner lifecycle and leak diagnostics |
| Double release | Premature disposal / negative count | Underflow guard; per-consumer released flag |
| Consumer disposes shared texture | Other consumers lose valid resource | Manager-only disposal authority |
| Acquire fails halfway | Count/resource mismatch | Roll back already-acquired resources |
| Reuse after final release | Stale disposed reference | Clear manager pointer on final release |

## Diagnostics

Track both application-level ownership counts and Three.js renderer counters. They answer different questions:

- Manager reference count: how many active consumers currently own a lease.
- `renderer.info.memory.textures`: renderer-side texture diagnostic count.
- Neither is a direct measurement of GPU bytes or proof that the driver physically reclaimed memory immediately.

Test repeated acquire/release cycles and compare stable baselines. Inspect browser memory/GPU tooling for stronger evidence.

## Verification

- **Reviewed:** manager ownership, final-release disposal, underflow guard, per-consumer release flag, and separation of geometry/material/texture cleanup in the companion lab.
- **Not tested:** browser runtime, WebGL, GPU memory, mobile devices, async loading, cache eviction, and E2E.
- **Do not claim:** that reference counting alone is sufficient for all Three.js assets or that renderer counters measure physical GPU memory.

## References

- [Three.js — How to dispose of objects](https://threejs.org/manual/pages/how-to-dispose-of-objects.html)
- [Three.js — Cleanup](https://threejs.org/manual/pages/cleanup.html)
- [Three.js — Texture API](https://threejs.org/docs/pages/Texture.html)
- [Three.js — Material API](https://threejs.org/docs/pages/Material.html)

## Reuse

Apply the ownership distinction to shared textures, cached GLTF assets, environment maps, render targets, and reusable scene modules. Before integrating, define who acquires, who releases, and who has disposal authority.
