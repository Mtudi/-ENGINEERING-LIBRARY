# Mobile Performance, Thermal Stability & Battery

**Status:** PARTIALLY VERIFIED

## Mobile constraints
Mobile performance is constrained by variable CPU/GPU capability, memory pressure, thermal throttling, battery budgets, network quality, browser lifecycle and touch interaction. A short desktop benchmark cannot represent these conditions.

## Practical strategy
- Test on physical low/mid-range Android hardware as well as desktop emulation.
- Record device model, OS/browser, refresh rate, battery/charging state, temperature context where measurable, and test duration.
- Measure sustained frame times after the scene has run long enough to expose thermal behavior.
- Clamp render pixel ratio; tune shadows, post-processing, texture sizes and scene complexity by device tier.
- Pause rendering and expensive updates when the tab is hidden or scene is not visible.
- Avoid permanent high-performance GPU requests; WebGL's powerPreference is a hint and high-performance may significantly reduce battery life.
- Keep memory peaks low; mobile browsers may terminate tabs under pressure.
- Provide a reduced-motion/low-power path where appropriate, without breaking core content.
- Use touch-friendly interactions and avoid expensive continuous pointer tracking when idle.

## Test matrix
| Profile | Focus |
|---|---|
| Desktop integrated GPU | Baseline visual quality and CPU/GPU split |
| Mid-range Android | Sustained frame pacing, memory and interaction |
| Lower-end Android | Graceful degradation and load stability |
| High refresh mobile | Frame pacing at device refresh rate, not FPS marketing |
| Battery / thermal soak | Performance degradation over extended use |

## Sources
- [Khronos — WebGL Specification](https://registry.khronos.org/webgl/specs/latest/1.0/)
- [Chrome DevTools — Rendering performance](https://developer.chrome.com/docs/devtools/rendering/performance)
- [MDN — Web Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)

## Gaps
No physical device, thermal soak, battery discharge or sustained frame-rate test was conducted. The test matrix is a future validation plan.
