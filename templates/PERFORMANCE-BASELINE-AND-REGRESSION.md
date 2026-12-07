# Performance Baseline & Regression Report

## Project
- Name:
- Repository / commit:
- Build mode:
- Date:

## Test environment
- Physical device / CPU / GPU:
- OS / browser / version:
- Viewport / refresh rate:
- Network profile:
- Cache: cold / warm
- Power / thermal context:
- Test scenario and duration:

## Baseline measurements
| Metric | Baseline | Target | Evidence / tool |
|---|---:|---:|---|
| LCP | | ≤ 2.5 s | |
| INP | | ≤ 200 ms | |
| CLS | | ≤ 0.1 | |
| Frame time p50 / p95 | | | |
| Dropped frames | | | |
| JS heap after GC | | | |
| GPU resource counts | | | |
| Initial transfer bytes | | | |
| Largest asset decode | | | |

## Diagnosis
- Dominant bottleneck: CPU / GPU / memory / network / layout / unknown
- Trace evidence:
- Suspected root cause:
- Confidence:

## Change
- Hypothesis:
- Change made:
- Expected trade-off:
- Rollback path:

## After measurements
| Metric | Before | After | Change | Notes |
|---|---:|---:|---:|---|
| | | | | |

## Regression checks
- [ ] Same device, scenario, browser and build mode
- [ ] Multiple runs; report median and variability
- [ ] No unacceptable visual/functional regression
- [ ] Accessibility and reduced-motion behavior preserved
- [ ] Mobile test completed
- [ ] Memory lifecycle/teardown checked
- [ ] Evidence attached (trace, report, screenshots)

## Decision
- [ ] Accepted
- [ ] Rejected
- [ ] Needs more data

## Known limitations
List untested browsers/devices, missing field data, instrumentation limits, and unresolved bottlenecks.
