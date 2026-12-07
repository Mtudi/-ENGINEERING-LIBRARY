# Design Identity & Smoothness Standard

**Status:** ACTIVE PRINCIPLE  
**Version:** 1.0.0  
**Scope:** All MATUDI projects  
**Evidence:** PARTIALLY VERIFIED — this document records an agreed design and engineering policy; it is not a test report.

## 1. Core principle

> **The identity changes. The quality remains.**

Every project receives an art direction that fits its purpose, audience, content, and interaction model. Do not reuse a previous project's visual identity merely for convenience.

The engineering baseline remains consistent across projects: usability, accessibility, performance, maintainability, and evidence-based QA.

## 2. Design reference separation

### Design #1 — Digital Chaos
- **Reserved for:** MATUDI personal portfolio.
- **Rule:** Do not reuse it as the default visual template for unrelated projects.

### Design #2 — Anthony Fu reference
- **Role:** Developer / open-source presentation reference.
- **Useful principles:** clear technical identity, strong information hierarchy, discoverable projects, visible open-source work, concise technical writing, and restrained interaction.
- **Use in this repository:** guide how engineering knowledge, experiments, project case studies, and reusable patterns are organized and presented.
- **Boundary:** inspiration only. Do not copy Anthony Fu's website, branding, assets, copy, or implementation.

### Other projects
Choose a distinct art direction based on the project's actual needs. A reference is a source of principles, not a universal template.

## 3. MATUDI Smoothness Standard

The target is an **Effortless Experience**: interactions should feel natural, responsive, and comfortable rather than visibly animated for their own sake.

### Motion quality
- Use easing and duration appropriate to the action.
- Keep transitions coherent across related interface elements.
- Prefer subtle feedback over decorative motion.
- Avoid motion that delays, obscures, or competes with content.

### Performance
- Do not run animation loops when no animation is needed.
- Avoid unnecessary layout reads/writes and repeated rendering.
- Prefer compositor-friendly properties such as transform and opacity where appropriate.
- For 3D, assess frame time, draw calls, GPU load, memory, asset size, and thermal/battery impact on target devices.
- Add animation libraries only when they solve a real project requirement.

### Accessibility and resilience
- Respect `prefers-reduced-motion`.
- Keep content and controls usable when motion is disabled or unsupported.
- Ensure keyboard access, visible focus, readable contrast, and semantic structure.
- Provide graceful fallbacks for weaker devices and unsupported features.

## 4. Project decision gate

Before implementation, record:
1. Project purpose and primary audience.
2. Selected art direction and why it fits.
3. References used and what principles are borrowed.
4. Motion strategy and reduced-motion behavior.
5. Performance constraints and target devices.
6. Required accessibility and QA checks.

Do not select a design solely because it is fashionable or technically impressive.

## 5. QA expectations

For each project, assess the relevant checks:

- **Debugging:** investigate root causes, not symptoms.
- **Code review:** inspect maintainability, complexity, and regressions.
- **Security:** review the risks applicable to the project.
- **Accessibility:** test semantics, keyboard use, focus, contrast, and reduced motion.
- **Browser / E2E:** validate critical flows on supported browsers and devices when tooling is available.

Record what was actually tested. Mark unavailable or unperformed checks as **NOT TESTED**; never imply completion.

## 6. Reuse rule

Reuse engineering knowledge, tested patterns, and quality standards. Do not automatically reuse visual identity, layouts, animations, or component styling across unrelated projects.

A pattern is reusable only when its assumptions, dependencies, limitations, and validation evidence are documented.
