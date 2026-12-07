# Motion System Review Checklist

## Intent and design
- [ ] Every motion has a clear purpose
- [ ] Motion tokens and easing language documented
- [ ] Sequence hierarchy and timing reviewed
- [ ] User can interrupt important motion
- [ ] No unnecessary scroll-jacking or forced navigation

## Architecture
- [ ] Each animated property has one active owner
- [ ] CSS / WAAPI / GSAP / Rive / Three.js responsibilities are clear
- [ ] Shared clock used where synchronization is required
- [ ] Timelines and state machines have explicit lifecycle
- [ ] Event listeners, tickers and subscriptions are cleaned up

## Interaction
- [ ] Inputs have semantic names and stable contracts
- [ ] Hover, touch, keyboard and focus states handled
- [ ] Gestures preserve velocity where appropriate
- [ ] Camera and object transforms do not fight
- [ ] Loading/error/fallback states exist

## Performance
- [ ] Delta-time or timestamp-based updates
- [ ] Frame-time distribution measured on target devices
- [ ] Hidden/offscreen animations pause or reduce work
- [ ] Memory/resource lifecycle checked
- [ ] Mobile thermal/battery impact considered
- [ ] No unbounded animation loops or event accumulation

## Accessibility
- [ ] prefers-reduced-motion supported
- [ ] Pause/stop control for non-essential continuous motion
- [ ] Essential content available without animation
- [ ] No flashing or disorienting forced movement
- [ ] Canvas controls have semantic HTML alternatives

## Evidence
- Device/browser/build:
- Scenario:
- Trace/frame-time data:
- Accessibility test:
- Known limitations:
- Reviewer/date:
