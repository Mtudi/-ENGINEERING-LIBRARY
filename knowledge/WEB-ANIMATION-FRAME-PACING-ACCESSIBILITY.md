# Animation Frame Pacing, Lifecycle & Accessibility

**Status:** PARTIALLY VERIFIED

## Frame pacing
- Use requestAnimationFrame timestamps or delta time; do not increment positions by a fixed amount per callback.
- 60 Hz allows about 16.67 ms per frame; 120 Hz about 8.33 ms. The browser/device refresh rate determines the actual budget.
- Measure frame-time spikes and dropped frames, not only average FPS.
- Avoid heavy DOM work, layout reads/writes and large allocations in frame callbacks.
- Pause continuous work when the page is hidden or the animated region is inactive.
- Resume without a huge simulation delta after tab suspension.

## Motion performance
Prefer CSS/Web Animations API for simple DOM effects where appropriate. Use GSAP for complex orchestration and profile it. Transform/opacity are often good candidates but compositing still consumes GPU memory/bandwidth and should be measured.

## Accessibility
- Respect prefers-reduced-motion.
- Provide pause/stop controls for non-essential continuous or auto-updating animation.
- Avoid flashing and rapid large-scale movement.
- Keep essential information available without animation.
- Do not make a canvas-only animated control inaccessible to keyboard/screen-reader users.
- Ensure motion does not prevent reading, focus movement or task completion.

## Sources
- [MDN requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [MDN Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API)
- [MDN JavaScript performance](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/JavaScript)

## Gaps
No frame-time trace, reduced-motion audit or assistive-technology test was conducted.
