# Engineering Experiment Report

> Use this template for every executable experiment. A concept note is not an experiment report.

## 1. Objective
- **Question / hypothesis:**
- **Why it matters:**
- **Success criteria:**

## 2. Environment
- **Date:**
- **Commit:**
- **OS / device:**
- **Browser / runtime:**
- **Hardware (CPU/GPU/RAM):**
- **Library and tool versions:**

## 3. Method
- **Baseline:**
- **Variables changed:**
- **Procedure:**
- **Controls / repeat count:**

## 4. Results
| Metric | Baseline | Experiment | Difference | Method |
|---|---:|---:|---:|---|
| | | | | |

Attach console output, screenshots, traces or test logs where relevant. Do not invent missing measurements.

## 5. Failure and edge cases
- Reproduction steps:
- Observed failure:
- Root cause:
- Fix or mitigation:
- Remaining risks:

## 6. QA gates
- [ ] Debugging / reproduction
- [ ] Independent code review
- [ ] Security review (risk-based)
- [ ] Accessibility (if user-facing)
- [ ] Browser / E2E / real-device testing (as applicable)

## 7. Resource and performance review
- CPU / main-thread impact:
- GPU / frame time:
- Memory / cleanup:
- Network / asset cost:
- Battery / thermal behavior:
- Low-end device behavior:

## 8. Decision
- **Evidence status:** VERIFIED / PARTIALLY VERIFIED / UNVERIFIED
- **Decision:** Keep / Revise / Reject
- **Reusable insight:**
- **Conditions where this must not be reused:**
- **Next experiment:**

## 9. Reuse extraction
If the experiment is successful, create a focused pattern under `patterns/` with:
- problem and use case;
- minimal implementation;
- API and lifecycle contract;
- tests and expected behavior;
- accessibility/security/performance notes;
- evidence and known limitations.
