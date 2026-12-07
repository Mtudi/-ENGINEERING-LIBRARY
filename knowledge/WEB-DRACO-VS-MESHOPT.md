# Draco vs Meshopt — glTF Geometry Compression

**Status:** PARTIALLY VERIFIED  
**Category:** Geometry payload / decode pipeline

## Draco
- glTF extension: KHR_draco_mesh_compression.
- Focuses on mesh geometry compression.
- Requires a Draco decoder configured in Three.js via DRACOLoader.
- Compression level/quantization settings trade output size against encode/decode time and precision.

## Meshopt
- glTF extensions: EXT_meshopt_compression and Khronos KHR_meshopt_compression variants.
- Compresses glTF buffer data, including geometry, morph target data and animation tracks.
- Requires a Meshopt decoder configured through GLTFLoader.setMeshoptDecoder().
- Meshoptimizer documentation emphasizes fast decoding; compression is commonly combined with gzip/Brotli for transport.

## Decision matrix

| Criterion | Draco | Meshopt |
|---|---|---|
| Mesh geometry | Yes | Yes |
| Morph targets / animation buffers | Not its primary scope | Supported |
| Three.js integration | DRACOLoader | setMeshoptDecoder |
| Decode overhead | Must measure | Designed for fast decode; still measure |
| Output size | Often compact geometry | Strong compression with a decode-speed focus |
| Candidate use | Benchmark when geometry payload dominates | Strong first candidate for web delivery, especially animation data |

Neither is universally best. Compare on the actual asset and target hardware.

## Important extension behavior
A glTF asset declares extensions in extensionsUsed and extensionsRequired. If a required compression extension has no uncompressed fallback, a loader without its decoder cannot load that asset. Validate decoder support and fallback policy before shipping.

## Three.js loader integration (conceptual)
Import GLTFLoader, DRACOLoader and MeshoptDecoder from the matching installed Three.js package. Configure DRACOLoader with the correct decoder path, call GLTFLoader.setDRACOLoader(), then call GLTFLoader.setMeshoptDecoder(MeshoptDecoder) if the asset uses Meshopt. Paths and module imports must match the installed Three.js version.

## Benchmark protocol
For each candidate:
1. Keep the same source GLB.
2. Generate baseline, Draco and Meshopt outputs.
3. Compare bytes transferred, decoder startup, parse/decode duration, memory and visual fidelity.
4. Test animation and morph targets where present.
5. Load on a low/mid-range Android device.
6. Record browser, OS, GPU, Three.js version and network conditions.

## Sources
- https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_draco_mesh_compression/README.md
- https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Vendor/EXT_meshopt_compression/README.md
- https://threejs.org/docs/pages/GLTFLoader.html
- https://meshoptimizer.org/gltf/

**Validation:** Specifications and official loader docs reviewed. No compression benchmark performed.
