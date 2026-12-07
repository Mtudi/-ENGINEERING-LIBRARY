# Three.js — AnimationMixer

**Status:** PARTIALLY VERIFIED  
**Role:** CORE runtime playback system for imported animation clips.

## Mental model
- **AnimationClip:** reusable timeline of keyframe tracks.
- **KeyframeTrack:** animates a property path: transform, bone, morph target, or material property.
- **AnimationMixer:** evaluates and updates actions for a root object.
- **AnimationAction:** controls playback, looping, time scale, weight, fades, and crossfades.

A GLB exported with animation exposes clips through GLTFLoader. Create a mixer for the intended root, request actions by stable clip name, play them, and update the mixer once per rendered frame using elapsed seconds.

## Runtime workflow
1. Load GLB and inspect the animation list.
2. Resolve clips by stable names, not array position.
3. Create one mixer for the intended animated root.
4. Configure looping and repetition explicitly.
5. Crossfade between actions rather than abruptly starting competing clips.
6. Update mixer once per frame.
7. On teardown, stop actions and uncache resources as appropriate.

## Transform ownership
AnimationMixer should own only properties included in its tracks. If GSAP or physics also writes the same property, the final value becomes order-dependent and may jitter or snap.

For a vehicle: physics or authored motion owns chassis transform (choose one); wheel pivots own visual spin; GSAP owns camera/presentation; DOM transitions own HTML UI.

## Edge cases
Missing clip/name; wrong mixer root; multiple mixers targeting overlapping properties; frame-delta spikes after backgrounding; axis/scale mismatch; mixer updated more than once per frame.

## Sources
- Three.js Animation System: https://threejs.org/manual/pages/animation-system.html
- AnimationMixer API: https://threejs.org/docs/pages/AnimationMixer.html
- GLTFLoader: https://threejs.org/docs/pages/GLTFLoader.html

## Verification
Official docs reviewed. No GLB was loaded and no mixer code was executed. **PARTIALLY VERIFIED.**