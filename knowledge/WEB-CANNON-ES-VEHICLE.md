# cannon-es — RaycastVehicle

**Status:** PARTIALLY VERIFIED  
**Role:** OPTIONAL comparison / legacy-compatible JavaScript physics candidate.

## Overview
cannon-es is a TypeScript/JavaScript fork of cannon.js for modern module workflows. Its RaycastVehicle helper casts rays from wheel positions toward the ground and applies suspension/friction behavior to a chassis body. The API exposes wheel setup, steering, engine force, braking, and wheel transforms.

## When to consider it
- Small educational prototypes where a pure JS API is useful.
- A project that specifically benefits from the built-in RaycastVehicle helper.
- A controlled comparison against Rapier for a narrow vehicle use case.

## Cautions
RaycastVehicle does not guarantee realistic handling without tuning. Test stability, collision edge cases, debugging, and frame-time cost. Three.js's physics guide describes cannon-es as lightweight but raises maintenance concerns; inspect current repository activity before adoption. Community debugging reports are anecdotal but justify a prototype before committing.

## Decision
For new general-purpose interactive 3D physics, evaluate Rapier first. Keep cannon-es as a comparison candidate when its vehicle helper or pure-JS workflow offers a concrete advantage. Do not choose based on popularity or a single demo.

## Sources
- cannon-es repository: https://github.com/pmndrs/cannon-es
- RaycastVehicle API: https://pmndrs.github.io/cannon-es/docs/classes/RaycastVehicle.html
- Vehicle example: https://github.com/pmndrs/cannon-es/blob/master/examples/raycast_vehicle.html
- Three.js physics guide: https://threejs.org/manual/pages/physics.html
- Community discussion: https://www.reddit.com/r/threejs/comments/1ux2qpo/physics_engine_complaints_and_more_progress/

## Verification
Repository/docs/API inspected. No package install, vehicle setup, simulation, or comparative benchmark performed. **PARTIALLY VERIFIED.**