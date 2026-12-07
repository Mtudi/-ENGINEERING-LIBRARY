# GSAP — Motion and Interaction Choreography

**Status:** PARTIALLY VERIFIED  
**Category:** Frontend motion / timeline orchestration

## What it is
GSAP is a framework-agnostic JavaScript animation platform. Tweens animate values; timelines sequence, overlap, pause, reverse and coordinate tweens. ScrollTrigger connects animation progress to scroll positions.

## When to use
- Multi-step hero/section choreography.
- Scroll-driven storytelling and pinned sequences.
- Coordinated DOM and JavaScript object animation.
- Responsive animation setups requiring explicit lifecycle cleanup.

Use CSS transitions/keyframes for simple state changes; do not add GSAP for every hover or opacity transition.

## Core patterns
- Build reusable timelines by feature/section.
- Scope selectors to the component/section.
- Register plugins explicitly in module builds.
- Use GSAP context/revert patterns to clean up animations on teardown.
- Use matchMedia for breakpoint-specific motion.
- Use ScrollTrigger markers during development, then remove them.
- Recalculate triggers after layout changes where needed.

## Performance and accessibility
- Prefer transform and opacity over layout-triggering properties.
- Avoid creating hundreds of independent scroll triggers without need.
- Keep scroll handlers out of manual per-element geometry polling.
- Respect prefers-reduced-motion and offer a non-scrubbed/shortened experience.
- Test pinned sections, anchor links, resize, orientation and mobile browser chrome.

## Licensing / install note
GSAP's current docs state that GSAP and plugins are available from npm and advise GSAP 3.13+ for migration away from the old private npm repository. Confirm individual plugin availability/terms in current official docs before relying on older tutorials or cheat sheets.

## Sources
- https://gsap.com/docs/v3/GSAP/
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- https://gsap.com/docs/v3/Installation/
- https://gsap.com/docs/v3/Plugins/

**Validation:** Official docs reviewed. No animation was executed or profiled.
