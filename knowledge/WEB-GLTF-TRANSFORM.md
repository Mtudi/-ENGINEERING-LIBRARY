# glTF Transform — Asset Inspection and Optimization

**Status:** PARTIALLY VERIFIED  
**Category:** glTF pipeline / CLI

## What it is
glTF Transform is a JavaScript/TypeScript SDK and CLI for inspecting, transforming and optimizing glTF 2.0 assets.

## Why use it
It provides reproducible, scriptable asset transformations after Blender export:
- inspect asset sizes and scene structure;
- remove unused resources (prune);
- deduplicate shared data;
- simplify geometry;
- compress geometry with Draco or Meshopt;
- resize/compress textures;
- optimize scene graph and instancing where appropriate.

## Safe workflow
1. Preserve the original source GLB.
2. Run gltf-transform inspect input.glb.
3. Identify the dominant cost: textures, geometry, materials/draw calls or animation.
4. Apply one class of transformation at a time.
5. Inspect the output and compare it visually in a glTF viewer.
6. Load in the real Three.js app and verify object names, transforms, animations and materials.
7. Record output file size and measured runtime behavior.

## CLI examples
Install:
    npm install --global @gltf-transform/cli

Inspect:
    gltf-transform inspect input.glb

Meshopt:
    gltf-transform meshopt input.glb output-meshopt.glb --level medium

Draco:
    gltf-transform draco input.glb output-draco.glb --method edgebreaker

Resize textures:
    gltf-transform resize input.glb output-1k.glb --width 1024 --height 1024

The exact command options can evolve; check the installed CLI's --help output and official documentation before scripting a production pipeline.

## Do not blindly run optimize defaults
Automatic optimization can join meshes, flatten hierarchy, simplify geometry, prune unused data, or change texture formats. Those changes may break application code that expects individual named nodes/materials, independent transforms, or specific animations. Use individual transforms and preserve node/material names when code depends on them.

## Security and supply-chain
The CLI runs locally and processes downloaded assets. Pin a reviewed version for repeatable builds, inspect package changes, and avoid executing untrusted scripts from model packs. Do not upload proprietary/private assets to online viewers without permission.

## Sources
- https://gltf-transform.dev/cli
- https://github.com/donmccurdy/glTF-Transform
- https://meshoptimizer.org/gltf/

**Validation:** Official project docs/repository reviewed. CLI was not installed or executed in this round.
