# Blender — Animation & Rigging

**Status:** PARTIALLY VERIFIED  
**Role:** CORE authoring tool for reusable 3D motion.

## Core concepts
- **Keyframes:** store property values at selected frames; interpolation and F-curves define motion between them.
- **Actions:** named animation data blocks; separate semantically distinct clips (Idle, Drive, Brake, DoorOpen).
- **Constraints:** express relationships between objects/bones.
- **Drivers:** connect properties through controlled expressions; useful for linked mechanical controls.
- **Armatures:** skeletal deformation; not required for every mechanical object.
- **Camera rigs:** use target/boom/orbit hierarchies rather than tangled direct transforms.

## Vehicle rig recommendations
Create a clean hierarchy with one vehicle root. Keep chassis, wheel pivots, steering pivots, brake calipers, and optional suspension elements separately named. Set origins deliberately before animation.

For a non-physics cinematic vehicle, animate the root along a path; derive wheel rotation from distance traveled; animate steering pivots separately; add restrained body pitch/roll; keep camera motion independent.

For a physics vehicle, export the visual model and pivots; physics owns the chassis transform at runtime. Do not export a competing chassis movement action that overwrites the simulated pose.

## Export handoff
- Verify scale, orientation, and coordinate convention.
- Give objects and clips stable names.
- Remove unused objects, hidden duplicates, and unnecessary scene elements.
- Check pivots, normals, UVs, materials, and animation range.
- Export GLB and inspect it in a separate viewer/runtime.
- Test the exported GLB in Three.js; source-scene correctness does not prove export correctness.

## Common problems
Wheel origins cause wobble; unapplied/negative scale complicates rotations; duplicate action names create ambiguity; local/world-space confusion changes trajectories; parent transforms create unwanted camera motion. Bake constraints/drivers when the target runtime cannot reproduce source rig logic.

## Sources
- Blender Animation & Rigging: https://docs.blender.org/manual/en/latest/animation/
- Blender Action constraint: https://docs.blender.org/manual/en/5.4/animation/constraints/relationship/action.html
- Blender Actions: https://docs.blender.org/manual/en/3.1/animation/actions.html

## Verification
Documentation reviewed. No Blender file, rig, animation, bake, or GLB export was executed. **PARTIALLY VERIFIED.**