# Three.js Shared Resource Ownership Lab

- **Status:** Implemented prototype; runtime validation pending
- **Evidence:** PARTIALLY VERIFIED — source implementation and static review only
- **Purpose:** Demonstrate safe disposal of one texture shared by multiple independent Three.js payloads.
- **Dependency:** Three.js 0.180.0 via jsDelivr import map.

## Run

Serve this directory over HTTP:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` and use the controls. An internet connection is required for the pinned Three.js CDN module.

## Experiment design

- **Create consumer:** creates one geometry and one material, then acquires the shared texture.
- **Create 5 consumers:** creates five independent geometries/materials that all reference the same texture object.
- **Dispose all:** disposes each consumer's geometry and material, then releases its texture reference.
- **Final release:** the shared texture is disposed and its manager reference is cleared only when the reference count reaches zero.

The texture manager owns the shared texture lifetime. Payloads own their geometry and material. A payload releases its acquired texture reference exactly once.

## Expected behavior (hypothesis, not a runtime result)

| Action | Payloads | Shared texture refs | Shared texture lifetime |
|---|---:|---:|---|
| Initial | 0 | 0 | Not allocated |
| Create one | 1 | 1 | Allocated |
| Create five more | 6 | 6 | Same texture remains allocated |
| Dispose all | 0 | 0 | Disposed after final release |
| Create again | 1 | 1 | New texture allocated |

The renderer texture count should increase by one for the shared texture, not once per consumer. Renderer internals may affect absolute counts; compare deltas and repeated cycles rather than expecting zero.

## Controlled validation

1. Record the initial geometry, texture, and shared-reference counters.
2. Create one consumer; verify references = 1.
3. Create five more; verify references = 6 and only one shared texture is owned by the manager.
4. Dispose all; verify references = 0.
5. Repeat at least 10 cycles and watch for unbounded counter growth.
6. Create one consumer again to verify the manager can allocate a fresh texture after the previous one was disposed.

Record browser/version, OS/device, GPU if known, and WebGL status. For stronger evidence, inspect browser memory tooling; renderer counters are not physical GPU byte measurements.

## Invariants

- Reference count never becomes negative.
- Every successful acquire has exactly one matching release.
- A shared texture is disposed only at reference count zero.
- Geometry and material lifetimes remain local to each payload.
- The manager clears its texture pointer after disposal so a later acquire creates a fresh texture.

## Failure modes and limitations

- A missing release causes a retained texture and a positive reference count.
- A double release triggers an explicit underflow error.
- Disposing the shared texture from an individual material/payload would break other consumers; this implementation deliberately does not do that.
- This is a focused example, not a general asset manager. Production systems may need cache keys, async-load cancellation, ownership tokens, failure-safe transactions, and explicit handling for textures nested in shader uniforms, render targets, GLTF assets, and ImageBitmap sources.
- No automated browser, WebGL, GPU-memory, mobile-device, or E2E test has been performed yet.

## Validation log

- **Source review:** completed for this experiment's ownership model and release paths.
- **JavaScript syntax:** pending local parser check after commit.
- **Browser / WebGL interaction:** NOT RUN.
- **GPU profiling / memory snapshots:** NOT RUN.
- **Accessibility:** static controls use native buttons and a live status region; full keyboard/screen-reader verification NOT RUN.

## References

- https://threejs.org/manual/pages/how-to-dispose-of-objects.html
- https://threejs.org/manual/pages/cleanup.html
- https://threejs.org/docs/pages/Texture.html
- https://threejs.org/docs/pages/Material.html
- https://threejs.org/docs/pages/WebGLRenderer.html
