# GPU Compute, Particles & Simulation

**Status:** PARTIALLY VERIFIED

## When GPU compute helps
GPU compute is suited to large parallel workloads where many independent elements perform similar operations: particle position/velocity updates, procedural fields, fluid-like approximations, and data-parallel transforms.

It is not automatically a better choice for small particle counts or logic requiring frequent CPU access. CPU-to-GPU upload and GPU-to-CPU readback can erase the benefit.

## Approaches
- CPU simulation + Points/InstancedMesh: easiest to debug and often sufficient for modest counts.
- GPU vertex shader animation: useful when motion can be derived from static attributes and time.
- WebGL GPGPU techniques: render-to-texture/ping-pong approaches can update state on GPU, with format and extension constraints.
- WebGPU compute: explicit compute pipelines/storage buffers/textures; more flexible for general GPU workloads but has a more demanding support and implementation path.
- Three.js TSL compute: higher-level way to express compute in the WebGPU ecosystem; check version-specific capabilities/examples.

## Data design
Keep simulation state in compact typed arrays or GPU buffers. Separate immutable particle attributes (seed, lifetime, color) from changing state (position, velocity). Minimize data transferred per frame. Prefer deterministic seeds for reproducible debugging.

## Failure modes
- Too many particles still create fill-rate/overdraw bottlenecks.
- Large transparent sprites cause fragment workload to dominate.
- Readback stalls the pipeline.
- Unsupported float formats or limits break a technique on some devices.
- Unbounded particle spawning grows memory.
- GPU simulation may complicate interaction, collision and deterministic replay.

## Learning path
Start with CPU points; measure. Move motion to vertex shader if it is a closed-form function. Use GPU compute only when the workload is large and parallel, and benchmark against the CPU baseline.

## Sources
- [Three.js GPU compute examples](https://threejs.org/examples/?q=gpg)
- [Three.js WebGPU docs](https://threejs.org/docs/pages/WebGPU.html)
- [MDN WebGPU API](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)

## Gaps
No particle-count crossover benchmark, GPU compute shader, or cross-device capability test was performed.
