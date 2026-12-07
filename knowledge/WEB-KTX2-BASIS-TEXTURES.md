# KTX2 + Basis Universal — GPU Texture Delivery

**Status:** PARTIALLY VERIFIED  
**Category:** Texture compression / GPU memory

## Why it matters
PNG/JPEG/WebP are useful network formats, but conventional raster images are typically decoded to pixel data before GPU use. KTX2 with Basis Universal allows runtime transcoding into GPU-supported compressed texture formats, reducing transfer and texture-memory costs where supported.

## Three layers to distinguish
1. Container: KTX2 stores metadata and encoded texture payloads.
2. Transmission codec: Basis Universal ETC1S or UASTC.
3. GPU format: Runtime transcodes to a format supported by the device, such as ASTC, BCn, ETC or PVRTC variants.

Do not confuse file size with GPU memory footprint.

## ETC1S vs UASTC
- ETC1S: generally smaller transmission/memory footprint, more aggressive compression; suitable for many color textures.
- UASTC: higher quality and typically better for data maps such as normal/roughness/metallic; larger than ETC1S, but still supports GPU compression.
- Quality is asset-dependent. Inspect gradients, glossy surfaces, alpha edges, normal-map shading and fine detail.

Khronos guidance gives ETC1S as a general rule for color textures and UASTC for non-color data textures, but validate visual quality on the actual material.

## Texture budget rules
- Start with the lowest resolution that holds up at maximum expected screen coverage.
- Avoid exporting 4K maps for small objects or distant camera shots.
- Use mipmaps for minified textures.
- Pack compatible material channels only when shader and color-space interpretation match.
- Treat base-color/emissive as sRGB color data; normal/roughness/metalness/AO as linear data.
- Check alpha requirements before selecting RGB vs RGBA.
- Test on devices with different GPU compression capabilities.

## Three.js integration
KTX2 assets require KTX2Loader, a transcoder path and detectSupport(renderer) before loading. Connect it to GLTFLoader.setKTX2Loader(). Keep transcoder assets version-matched to the Three.js package.

## Sources
- Khronos KTX: https://www.khronos.org/ktx/
- KHR_texture_basisu: https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_texture_basisu/README.md
- Khronos KTX developer guide: https://github.com/KhronosGroup/3D-Formats-Guidelines/blob/main/KTXDeveloperGuide.md
- Three.js GLTFLoader: https://threejs.org/docs/pages/GLTFLoader.html

**Validation:** Khronos/Three.js documentation reviewed. No KTX2 asset transcoded or visually tested.
