# Rapier — JavaScript/WASM Physics

**Status:** PARTIALLY VERIFIED  
**Role:** RECOMMENDED physics candidate for future interactive 3D scenes.

## Capabilities
Rapier is a Rust-based physics engine with JavaScript bindings for browser use. Its model includes dynamic/fixed/kinematic rigid bodies, colliders, joints, forces, impulses, linear/angular velocity, and configurable integration parameters.

Three.js also documents a Rapier physics addon. Choose the addon or direct API based on required control and integration complexity.

## Integration architecture
1. Initialize Rapier asynchronously and create a physics world.
2. Create rigid bodies/colliders with deliberate dimensions, mass, friction, and collision groups.
3. Map physics handles to Three.js visual objects.
4. Step physics using a fixed timestep.
5. Copy/interpolate body transforms into render meshes.
6. Dispose bodies, colliders, world resources, and event queues during teardown.

## Fixed timestep
A common starting point is dt = 1/60 s. Accumulate real elapsed time, run fixed steps while the accumulator allows, and cap catch-up steps. This prevents simulation behavior from depending directly on variable render frame rates. For smooth visuals, interpolate between previous/current physics transforms.

## Vehicle caution
A generic rigid body and box collider do not make a realistic car. Vehicle dynamics require wheel-ground contact, suspension, steering, traction, and braking. For a product page, authored animation is usually more appropriate. For a driving prototype, use a dedicated vehicle controller and validate handling.

## Failure modes
No collider means no contacts; collider density can change mass/inertia; teleporting dynamic bodies creates unrealistic motion; variable timestep harms stability; WASM initialization/build configuration can fail; physics/render scale and axes can diverge; event handles are identifiers, not application entities.

## Sources
- Rapier rigid bodies: https://www.rapier.rs/docs/user_guides/javascript/rigid_bodies/
- Rapier colliders: https://rapier.rs/docs/user_guides/javascript/colliders/
- Rapier integration parameters: https://rapier.rs/docs/user_guides/javascript/integration_parameters/
- Three.js physics guide: https://threejs.org/manual/pages/physics.html
- Three.js RapierPhysics addon: https://threejs.org/docs/pages/RapierPhysics.html

## Verification
Official docs reviewed. No Rapier install, WASM bundling, simulation, benchmark, or browser test was performed. **PARTIALLY VERIFIED.**