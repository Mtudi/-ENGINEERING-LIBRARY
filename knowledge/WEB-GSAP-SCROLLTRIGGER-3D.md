# GSAP ScrollTrigger — 3D Scene Choreography

**Status:** PARTIALLY VERIFIED  
**Role:** RECOMMENDED for scroll-driven camera and presentation timelines.

## Suitable use cases
Scrub a camera along a path; reveal a vehicle through camera angles; coordinate HTML labels with scene transitions; pin a storytelling section; snap to narrative stages when appropriate.

## Architecture
Build one timeline per coherent scene section. Map scroll progress to timeline progress. Animate a camera rig (position plus target) rather than scattering direct camera writes across callbacks. Keep the Three.js render loop independent: ScrollTrigger changes scene presentation state; Three.js renders it.

## Lifecycle and behavior
- scrub=true binds animation progress to scroll; numeric scrub smooths catch-up.
- pin holds a section during a sequence and adds layout spacing by default.
- snap can align to timeline labels.
- refresh recalculates start/end positions after layout changes; update only refreshes progress/callbacks.
- Use responsive setups for touch/mobile and desktop.
- Revert/kill triggers and timelines when a scene/component is removed.
- Test transformed ancestors; CSS transforms and will-change can affect fixed-position behavior.

## Three.js ownership caution
Do not animate physics-owned transforms with ScrollTrigger. For an interactive vehicle, physics owns the car and scroll controls camera/UI. For a cinematic non-physics showcase, GSAP may control the car root and wheels if motion is fully authored.

## Accessibility and resilience
Respect prefers-reduced-motion; provide a reduced/static presentation; ensure content remains accessible without animation. Test reverse scrolling, touch, resize, dynamic content, refresh, and page restoration. Do not make scroll-jacking the only access path.

## Sources
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Three.js animation: https://threejs.org/manual/pages/animation-system.html

## Verification
Documentation reviewed. No GSAP/Three.js integration was implemented or tested. **PARTIALLY VERIFIED.**