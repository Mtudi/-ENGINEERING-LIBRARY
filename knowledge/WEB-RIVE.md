# Rive — Interactive Vector Animation

**Status:** PARTIALLY VERIFIED  
**Category:** Interactive animation / state machines

## What it is
Rive is an authoring/runtime workflow for interactive vector animations. State machines expose inputs such as booleans, numeric values and triggers, allowing application code to drive transitions.

## Good use cases
- Interactive character/mascot motion.
- Small stateful UI illustrations.
- Animated assets that need explicit interaction states.
- Vector animation that should react to user input rather than merely play a video.

## Not a replacement for
- GSAP timeline choreography across arbitrary DOM elements.
- Three.js real-time 3D rendering.
- CSS transitions for simple UI states.

## Integration model
1. Create and name the artboard/state machine in Rive.
2. Define clear inputs and transitions.
3. Load the runtime asset.
4. Connect application state to Rive inputs.
5. Stop/unload runtime work when no longer needed.
6. Provide fallback content if runtime/asset loading fails.

## Cost and licensing warning
The current pricing page advertises a free authoring tier but distinguishes it from paid shipping/export capabilities. Do not assume that creating an animation for free means exporting and deploying it to a production website is free. Check current plan entitlements and runtime licensing before committing to it.

## Sources
- State machines: https://github.com/rive-app/help-center/blob/master/runtimes/state-machines.md
- Pricing: https://www.rive.app/pricing

**Validation:** Official docs and pricing page reviewed. No Rive asset was authored, exported or tested.
