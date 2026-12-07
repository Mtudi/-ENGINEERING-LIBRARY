# Lenis — Smooth Scroll Orchestration

**Status:** PARTIALLY VERIFIED  
**Category:** Scrolling / motion integration

## What it is
Lenis is a lightweight smooth-scroll library designed to work with native scrolling and synchronize scroll input with animation/rendering systems.

## When to use
Use only when the experience needs scroll smoothing or synchronized scroll-driven WebGL motion and the result improves usability on target devices.

Native scrolling should remain the baseline. Smooth scrolling is not automatically better UX.

## GSAP integration
The documented integration forwards Lenis scroll updates to ScrollTrigger and drives Lenis from the GSAP ticker. Choose one coordinated timing loop; avoid duplicate independent loops that drift.

## Risks and constraints
- Touch velocity and syncTouch behavior can feel unnatural on some mobile setups.
- Safari and low-power modes have documented frame-rate limitations.
- Nested scroll containers, iframes, fixed elements and CSS scroll-snap need deliberate handling.
- Anchor links require appropriate configuration.
- Respect prefers-reduced-motion; Lenis documents this behavior as enabled by default.
- Always compare with native scroll on a physical phone.

## Decision
**Optional.** Do not install by default. Adopt only after a native-scroll implementation works and a measured usability/performance comparison justifies it.

## Sources
- https://www.npmjs.com/package/lenis
- https://github.com/darkroomengineering/lenis
- Community mobile touch discussion: https://www.reddit.com/r/threejs/comments/1ilhn4n

**Validation:** Documentation and selected community reports reviewed. No device testing performed.
