# 3D Mathematics — Transforms, Camera & Coordinate Spaces

**Status:** PARTIALLY VERIFIED

## Coordinate spaces
- **Local space:** coordinates relative to an object's own origin.
- **World space:** coordinates after parent hierarchy transforms.
- **View/camera space:** coordinates relative to camera orientation and position.
- **Clip space:** homogeneous coordinates after projection; clipping and perspective division follow.
- **Screen/viewport space:** normalized/device pixel coordinates after projection and viewport mapping.

A common debugging error is mixing vectors from different spaces without applying the correct transform.

## Transform composition
An Object3D transform combines translation, rotation and scale into a matrix. Parent transforms affect child world transforms. Three.js stores rotations internally as quaternions; Euler angles are a convenient interface but can suffer gimbal lock.

## Camera
- Perspective camera models perspective projection; FOV, aspect, near and far affect visible volume and depth precision.
- Orthographic camera preserves apparent size independent of depth.
- Frustum culling removes objects outside the camera's visible volume.
- Depth buffer precision is non-linear with perspective projection; avoid unnecessarily tiny near planes and huge far/near ratios.

## Vectors and quaternions
Use vectors for direction, position and scale-aware calculations. Use quaternions for robust 3D orientation interpolation and composition. Normalize direction/quaternion inputs when required and be explicit about coordinate space.

## Performance
Static objects may avoid repeated matrix recomputation when matrixAutoUpdate is disabled and matrices are updated manually after edits. Do this only when transform ownership is clear; stale matrices create hard-to-debug rendering errors.

## Sources
- [Three.js Matrix Transformations](https://threejs.org/manual/pages/matrix-transformations.html)
- [Three.js Camera docs](https://threejs.org/docs/pages/Camera.html)
- [Three.js Frustum docs](https://threejs.org/docs/pages/Frustum.html)

## Gaps
No math exercises, camera rig, frustum test, or transform benchmark was implemented.
