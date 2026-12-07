# Spring Physics for UI & Motion

**Status:** PARTIALLY VERIFIED

## Model
A simple damped spring can be represented as:

m x'' + c x' + k(x - target) = 0

- m: mass (inertia)
- c: damping coefficient (energy loss)
- k: stiffness (restoring force)
- target: destination position/value

The damping ratio is:

ζ = c / (2 √(km))

- ζ < 1: underdamped; oscillatory overshoot.
- ζ = 1: critically damped; fastest return without oscillation in the ideal model.
- ζ > 1: overdamped; slower return without oscillation.

## Design interpretation
- Higher stiffness responds faster but may feel abrupt.
- Higher mass increases inertia and changes settling time.
- Higher damping suppresses oscillation.
- Initial velocity matters for gesture-driven release; preserving it makes the response continuous.
- Choose parameters relative to distance, component size and interaction intent.

## Numerical integration
For custom simulation, use a stable integration method and a bounded timestep. Large variable time steps can destabilize explicit Euler integration. For UI motion, prefer a proven spring implementation unless a custom solver is justified.

## When to use
- Drag release and snap-back.
- Interactive cards and panels.
- Cursor-follow elements with inertia.
- Camera easing where velocity continuity matters.

Avoid springs for every transition. Simple fades and deterministic timeline choreography are often clearer.

## Sources
- [Apple Core Animation — spring damping](https://developer.apple.com/documentation/quartzcore/caspringanimation/damping)
- [GSAP ticker](https://gsap.com/docs/v3/GSAP/gsap.ticker/)

## Gaps
No custom integrator or spring parameter set was benchmarked. The equation is a simplified one-dimensional model; production systems may use analytic solutions or more robust integrators.
