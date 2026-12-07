# Three.js Resource Lifecycle Lab

- **Status:** Implemented prototype; runtime validation pending
- **Evidence:** PARTIALLY VERIFIED — source retrieved and refined; browser runtime validation blocked
- **Purpose:** Observe explicit creation and disposal of a small, isolated Three.js scene payload.
- **Dependency:** Three.js 0.180.0 via jsDelivr import map.

## Run

Serve this directory over HTTP (ES modules do not run reliably from `file://`):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` and use the controls.

No bundler or package installation is required. An internet connection is required to load the pinned Three.js module from the CDN.

## Experiment

1. **Create payload** adds one group containing a box geometry, material, and generated canvas texture.
2. **Create 5** creates five independent payloads.
3. **Dispose all** removes every payload and explicitly disposes each geometry, material, and texture map.
4. Observe the renderer diagnostics before and after disposal.

The scene renderer and animation loop are intentionally long-lived during the experiment. Only the generated payload is created and disposed repeatedly. This isolates object lifecycle from renderer teardown.

## What the counters mean

The panel displays `renderer.info.memory.geometries`, `renderer.info.memory.textures`, and `renderer.info.render.calls`. These are renderer-maintained diagnostic counts, **not GPU memory measurements in bytes**. Counts can include internal renderer resources and may not return to zero. A stable count after repeated create/dispose cycles is more useful than expecting zero.

## Hypothesis

After each dispose operation, the counts attributable to the generated payload should stop growing across repeated cycles. This is a hypothesis to test in a browser, not a result claimed by this repository.

## Controlled procedure

- Use the same browser, tab, viewport, and device for each run.
- Record browser/version, OS/device, GPU if known, and whether WebGL is hardware-accelerated.
- Run at least 10 create/dispose cycles.
- Compare baseline, peak, and post-disposal renderer counters.
- For stronger evidence, use browser performance/memory tooling and inspect repeated cycles; do not treat renderer counters as proof of physical GPU reclamation.

## Validation log

- **JavaScript syntax:** PASS — the retrieved `main.js` source was checked with Node.js `--check` (parser-level validation only).
- **Code review refinement:** reduced-motion preference now disables the continuous animation loop; diagnostics update after rendered state changes rather than writing DOM values every animation frame; the media-query listener is explicitly removed during cleanup.
- **Browser availability check:** BLOCKED — Chromium is installed, but a direct request to `raw.githubusercontent.com` failed with `Could not resolve host`; the CDN dependency therefore could not be fetched.
- **Browser / WebGL interaction:** NOT RUN — Chromium was not used to claim an application run because the real Three.js module could not be loaded. No Create/Dispose interaction was executed.
- **GPU memory profiling:** NOT RUN.

This is not a browser-tested or production-ready component. Complete the controlled browser procedure above before drawing conclusions about runtime resource reclamation.

## Limitations

- No application browser run, GPU profiling, memory snapshot, or automated E2E test has been performed yet. Chromium availability alone is not runtime validation.
- This lab does not test GLTFLoader caches, shared assets, render targets, skeletons, shader uniforms, post-processing, or context loss.
- The payload owns its own geometry, material, and texture. Do not copy its disposal logic blindly to shared resources.
- The page requires WebGL and CDN access. It has no production fallback UI.

## References

- https://threejs.org/manual/pages/how-to-dispose-of-objects.html
- https://threejs.org/manual/pages/cleanup.html
- https://threejs.org/docs/pages/WebGLRenderer.html
