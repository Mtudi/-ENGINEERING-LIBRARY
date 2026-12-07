# Shared Resource Ownership Lab — Version 2

- **Status:** Redesigned prototype; browser validation pending
- **Evidence:** PARTIALLY VERIFIED — source-level review only
- **Dependency:** Three.js 0.180.0 via jsDelivr import map
- **Purpose:** Make shared texture ownership observable through a 3D scene, ownership map, runtime counters, and event trace.

## What changed in V2

- Rebuilt the interface as an engineering instrument rather than a generic dashboard.
- Added a bounded scene (maximum eight consumers) so the 3D layout remains legible.
- Added a live ownership map and event trace for Acquire / Release / final Dispose.
- Added individual release and release-all operations.
- Added per-consumer creation rollback and batch rollback that preserves pre-existing consumers.
- Added a graceful WebGL-construction fallback that disables unavailable 3D controls.
- Changed the batch action label to accurately state that it creates up to five consumers.
- Removed the static `innerHTML` sink from the ownership map and build its nodes with DOM APIs.
- Changed release-all to remove each consumer only after its release succeeds.
- Moved renderer diagnostics refresh out of the animation frame loop.
- Added per-consumer idempotency guard so one lease cannot be released twice.
- Kept geometry and material consumer-owned; the shared texture remains manager-owned.
- Preserved reduced-motion support, ResizeObserver cleanup, and renderer teardown.

## Ownership contract

- Every successfully created consumer acquires exactly one shared texture lease.
- Every consumer releases that lease at most once.
- A consumer disposes only its own geometry and material.
- The shared texture is disposed only when the manager reference count reaches zero.
- The manager clears its texture pointer after final disposal; the next consumer creates a fresh texture.

## Controlled validation procedure

1. Create one consumer; refs should become 1.
2. Create five consumers; refs should become 6, while the manager still owns one texture object.
3. Release one; refs should become 5 and the remaining consumers should still render.
4. Release all; refs should become 0 and the manager should dispose the texture.
5. Create a new consumer; refs should return to 1 with a newly allocated texture.
6. Repeat at least ten cycles and compare renderer counters after each cycle.

The expected values are hypotheses derived from the code path, not measured browser results. Batch rollback is source-level implemented but still requires an injected-failure browser test.

## Known limitations

- The experiment demonstrates one shared CanvasTexture, not a general-purpose asset cache.
- The reference count is a simple integer and assumes synchronous acquire/release; asynchronous loading needs cancellation and lease tokens.
- A production asset manager should define ownership for textures nested in shader uniforms, render targets, GLTF caches, ImageBitmap sources, and addon-specific resources.
- Renderer counters are not GPU bytes and can include internal resources.
- No browser runtime, WebGL, E2E, GPU profiling, mobile-device, or screen-reader test has been performed.

## Validation status

- **Static source review:** performed; QA fixes committed.
- **JavaScript parser check:** pending.
- **Browser / WebGL:** NOT RUN; the fallback path is source-reviewed but not exercised.
- **Performance profiling:** NOT RUN.
- **Accessibility audit:** NOT RUN; native buttons, visible focus, and live status/event regions are present but require verification.

## References

- https://threejs.org/manual/pages/how-to-dispose-of-objects.html
- https://threejs.org/manual/pages/cleanup.html
- https://threejs.org/docs/pages/Texture.html
- https://threejs.org/docs/pages/Material.html
- https://threejs.org/docs/pages/WebGLRenderer.html
