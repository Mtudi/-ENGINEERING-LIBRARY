# GSAP Timelines & ScrollTrigger Patterns

**Status:** PARTIALLY VERIFIED

## Timeline composition
Use a master timeline to coordinate related sequences rather than scattering arbitrary delays across independent tweens. Labels make choreography readable; nested timelines let sections own their own sequence.

Example pattern: create a paused timeline, sequence an eyebrow fade/translate, title entrance and hero visual scale, then play the parent timeline when the owning view is ready. Use relative positions to overlap related motion instead of hard-coding independent delays.

## ScrollTrigger
- Use scrub for animations controlled by scroll progress; numeric scrub adds playhead catch-up smoothing.
- Pin only when the story requires it; excessive pinning complicates natural scrolling and layout.
- Use labels/snap only when they improve navigation and comprehension.
- Use markers during development and remove them from production.
- Refresh after layout changes that affect trigger positions.
- Prefer responsive setups for mobile rather than scaling down desktop pinning blindly.
- Avoid reading layout and writing styles repeatedly inside onUpdate.

## Lifecycle
Scope animations to the owning component/view. On teardown, revert scoped animations and kill triggers/timelines that are no longer required. For responsive changes, rebuild the correct setup rather than accumulating duplicate triggers.

## Common mistakes
- Creating multiple ScrollTriggers for the same scene unintentionally.
- Using scrub for an animation that should play independently of scroll.
- Pinning content with dynamic height without refresh strategy.
- Animating layout properties when transforms can express the effect.
- Forgetting cleanup during SPA route changes.
- Assuming smooth scroll libraries are mandatory; ScrollTrigger does not require scroll-jacking.

## Sources
- [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/)
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [GSAP ticker](https://gsap.com/docs/v3/GSAP/gsap.ticker/)

## Gaps
Examples were documented, not run. Verify plugin registration, lifecycle and behavior against the exact GSAP version in the target project.
