# Round 06 — Advanced Frontend Architecture & Performance

**Status:** PARTIALLY VERIFIED  
**Research date:** 2026-12-07

## Objective
Define practical architecture and performance rules for growing frontend projects without overengineering small sites. Focus: module boundaries, feature organization, state ownership, build strategy, code splitting, Core Web Vitals, and repeatable QA.

## Core decisions

1. **Start with the simplest viable architecture.** A small static site can use semantic HTML, CSS, and native JavaScript modules. Introduce a framework when component reuse, complex state, routing, team collaboration, or product requirements justify its runtime and build complexity.
2. **Organize around features when complexity grows.** Keep a feature's UI, state, and domain logic close together. Shared modules should contain genuinely cross-feature capabilities, not become a dumping ground.
3. **Define ownership and dependency direction.** UI should call application/use-case logic; domain rules should not depend on DOM, framework, or network details. Infrastructure adapters handle APIs, storage, and browser integrations.
4. **Keep state minimal and explicit.** Avoid duplicated, contradictory, or derivable state. Separate server data, URL/navigation state, transient UI state, and persistent user preferences.
5. **Split code by user need.** Load the critical path first; lazy-load routes, editors, charts, 3D scenes, and other expensive features when they are needed.
6. **Measure field experience.** Use Core Web Vitals (LCP, INP, CLS) at the 75th percentile, segmented by mobile and desktop. Lab tests help diagnose regressions but do not replace real-user field data.

## Architecture decision matrix

| Project shape | Default architecture | Add complexity when |
|---|---|---|
| Single landing page / portfolio | HTML + CSS + native JS modules | interactions or content become hard to isolate |
| Multi-page content site | Static pages + shared components/build tooling | repeated UI and route logic become substantial |
| Interactive application | Framework + feature modules | state, routing, forms, async data, and component lifecycle justify it |
| 3D/creative experience | Framework optional; isolate Three.js scene as a subsystem | UI complexity requires framework; scene itself does not |
| Large team/product | Feature/domain boundaries, explicit contracts, CI | independent ownership and deployment needs appear |

## Recommended frontend boundaries

- **app/** — bootstrap, route composition, global providers.
- **features/** — user-facing capabilities grouped by domain.
- **shared/** — stable generic UI, utilities, and primitives used across features.
- **services/** — API clients, analytics, storage adapters, external integrations.
- **styles/** — tokens, reset, global styles, component/feature styles.
- **assets/** — static images, fonts, icons, 3D assets.
- **tests/** — cross-feature integration and E2E coverage.

For a small project, do not create every folder pre-emptively. Extract boundaries when a real dependency or ownership problem appears.

## Performance principles

- Optimize the critical rendering path before micro-optimizing code.
- Use dynamic import for expensive or rarely used modules.
- Avoid shipping a single oversized JavaScript bundle.
- Keep main-thread tasks short; move suitable CPU-heavy work to Web Workers.
- Reserve image/video dimensions to prevent layout shifts.
- Optimize fonts, responsive images, and caching policy.
- Treat third-party scripts as dependencies with measurable cost.
- Profile before and after changes; record the device, browser, network, and build.

## Tool choices

| Tool/standard | Decision | Purpose |
|---|---|---|
| Native ES modules | CORE | Small projects and clear module boundaries |
| Vite | RECOMMENDED | Build/dev server for modular frontend projects |
| React | CONDITIONAL | Complex component/state-driven application UI |
| Core Web Vitals | CORE quality standard | Real-world loading, responsiveness, stability |
| Chrome DevTools / Lighthouse | RECOMMENDED | Lab profiling and regression diagnosis |
| Playwright | RECOMMENDED | Browser/E2E regression coverage |
| Web Workers | CONDITIONAL | CPU-heavy work that can be isolated from UI |

## Risks and anti-patterns

- **Premature abstraction:** too many generic components make changes harder, not easier.
- **Global shared folder sprawl:** shared code has no clear domain owner.
- **Circular imports:** module boundaries are unclear.
- **Over-centralized state:** unrelated features rerender or depend on each other.
- **Over-splitting:** excessive tiny chunks create request waterfalls and coordination overhead.
- **Framework by default:** runtime/build complexity without a demonstrated need.
- **Performance by intuition:** removing code or adding caching without measurement.
- **Lab-only claims:** Lighthouse scores do not prove field INP or real-device behavior.

## Community observations

Recent Reddit discussions reinforce that no single folder template works for every project; structure depends on language, framework, domain boundaries, and team workflow. Feature-based organization is useful but requires deliberate rules for shared logic. These are practitioner discussions, not authoritative architecture standards:
- https://www.reddit.com/r/react/comments/1vgxwbg/how_do_seniorenterprise_developers_decide_on/
- https://www.reddit.com/r/softwarearchitecture/comments/1vy5qsj/how_are_you_structuring_your_project_in_terms/
- https://www.reddit.com/r/reactjs/comments/1rr1pvo/featurebased_folder_structure/
- https://www.reddit.com/r/webdevelopment/comments/1pw1wxq/how_do_you_usually_structure_small_projects/

## Primary sources

- MDN JavaScript modules: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
- MDN lazy loading: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading
- Vite performance: https://vite.dev/guide/performance
- Vite dependency pre-bundling: https://vite.dev/guide/dep-pre-bundling
- Vite rationale: https://vite.dev/guide/why
- React state structure: https://react.dev/learn/choosing-the-state-structure
- React state management: https://react.dev/learn/managing-state
- Chrome performance guidance: https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance
- Core Web Vitals: https://web.dev/articles/vitals
- Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds

## Verification record
Official documentation reviewed and cross-checked with practitioner discussions. No project was refactored, bundled, profiled, or tested in this round. No Lighthouse or field data was collected.

**Conclusion:** PARTIALLY VERIFIED — architecture and decision guidance researched; implementation and performance outcomes remain untested.