# Rive Interactive Animation & State Machines

**Status:** PARTIALLY VERIFIED

## Mental model
Rive state machines connect authored animation states and transitions to runtime inputs. The web runtime exposes boolean, number and trigger inputs. This creates a clean contract between design-authored motion and application logic.

## Recommended interaction contract
Define stable semantic inputs such as:
- isHovered (boolean)
- isActive (boolean)
- progress (number)
- success (trigger)
- reset (trigger)

Avoid leaking implementation-specific state names into unrelated application modules. Wrap runtime access behind a small adapter that exposes semantic actions.

## Runtime lifecycle
1. Create the Rive instance once when the owning view mounts.
2. Wait for load before querying state-machine inputs.
3. Cache input handles.
4. Update existing handles in response to application events.
5. Handle load errors and missing state machines/inputs.
6. Clean up the instance and listeners when the view is destroyed.

Do not instantiate a new Rive runtime on every click or pointer event. Use the existing instance and update its inputs.

## Performance/accessibility
- Use the smallest suitable runtime/canvas mode and asset complexity.
- Avoid unnecessary always-on state machines.
- Pause or reduce motion when hidden where supported.
- Provide accessible HTML controls and text alternatives; canvas animation alone is not a semantic interface.
- Respect reduced motion with an alternate static or reduced-motion presentation.

## Sources
- [Rive State Machines — runtime](https://github.com/rive-app/help-center/blob/master/runtimes/state-machines.md)
- [Rive features](https://rive.app/features)
- [MDN Web Animations API accessibility guidance](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)

## Gaps
No .riv asset, web runtime integration, state transition, memory cleanup or fallback was tested.
