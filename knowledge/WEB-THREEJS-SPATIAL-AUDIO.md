# Three.js Spatial Audio

**Status:** PARTIALLY VERIFIED — official API documentation reviewed; no 3D audio scene tested.

## Core objects
- AudioListener represents the listener and is usually attached to the active camera.
- Audio is non-positional audio routed through the listener.
- PositionalAudio uses a spatial panner so perceived direction/level respond to source and listener transforms.
- AudioLoader can load audio assets into buffers.

## Integration model
1. Create one AudioListener for the active camera.
2. Add it to the camera so camera transform defines listener position/orientation.
3. Create PositionalAudio with that listener.
4. Attach the sound object to the scene object that emits it.
5. Configure reference distance, distance model, rolloff and optional directional cone.
6. Start/resume audio only after user activation and handle context state.
7. Dispose/disconnect sounds when the owning object or scene is removed.

## Coordinate and scene design
- Confirm the scene's unit scale before choosing refDistance and maxDistance.
- Keep listener and sound emitters in the same world coordinate system.
- Parent the listener to the camera only once; avoid duplicate listeners after camera replacement.
- If the camera is animated, positional audio follows its transform; verify orientation and perceived panning with headphones.
- Do not use spatial audio for every UI sound. Use it only when source location conveys meaningful information.

## Distance models
The Web Audio PannerNode supports distance attenuation models. Three.js exposes configuration methods such as setDistanceModel(), setRefDistance(), setRolloffFactor() and setDirectionalCone(). Values must be tuned to scene scale and artistic intent; no universal values fit all scenes.

## Integration hazards
- Multiple listeners or stale listeners after camera swaps.
- Audio source attached to a moving object but not cleaned up when removed.
- Scene coordinates in centimeters/meters mixed without conversion.
- Excessive positional sources on mobile.
- Assuming headphones are present or stereo positioning is perceptually exact.
- Autoplay restrictions ignored because a 3D scene starts audio during initialization.

## Sources
- https://threejs.org/docs/pages/AudioListener.html
- https://threejs.org/docs/pages/PositionalAudio.html
- https://threejs.org/docs/pages/Audio.html
- https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API

## Gaps
No spatial scene, headphone listening test, source-count profiling or Android test was performed. Verify API details against the Three.js version pinned by each project.
