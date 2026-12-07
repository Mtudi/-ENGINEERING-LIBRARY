# Frontend Module Architecture

**Status:** PARTIALLY VERIFIED  
**Role:** CORE design discipline for maintainable frontend code.

## Principle
A folder structure is not an architecture by itself. Architecture is the set of boundaries, dependency rules, ownership decisions, and contracts that keep changes local.

## Two useful organization styles

### Layer/type-based
Group by technical role: components, hooks, services, utils, styles, pages. This is easy to start with and suits small sites. As the codebase grows, one feature change may require edits across many distant folders.

### Feature/domain-based
Group files by capability: catalog, checkout, profile, dashboard. Each feature can contain its UI, state, API adapters, validation, and tests. This improves cohesion and makes ownership clearer, but needs rules for shared code and cross-feature dependencies.

## Recommended hybrid
Use a small app shell and feature modules, with a limited shared layer:

- app: bootstrap, routes, providers.
- features/<domain>: components, model/state, API adapter, tests.
- shared/ui: reusable generic UI primitives.
- shared/lib: stable utilities with no domain-specific behavior.
- services: external API clients and platform integrations.
- assets/styles: global resources and design tokens.

Avoid creating empty layers just to match a diagram. Extract a module when it has a clear responsibility or independent change reason.

## Dependency rules
- Features may depend on shared primitives and approved service interfaces.
- Shared code must not import a feature.
- Avoid feature-to-feature imports; move truly common domain logic to an explicit shared domain module or expose a narrow public API.
- Keep framework and DOM dependencies out of pure domain calculations.
- Avoid circular imports and hidden global mutable state.

## Module design checklist
- One clear responsibility and public API.
- Dependencies are explicit.
- Side effects are visible at application boundaries.
- No unnecessary singleton state.
- Tests can exercise logic without rendering the entire application.
- File names and exports express domain meaning, not vague labels like misc/helpers.

## Sources
- MDN JavaScript modules: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
- Vite why Vite: https://vite.dev/guide/why
- Reddit architecture discussion: https://www.reddit.com/r/softwarearchitecture/comments/1vy5qsj/how_are_you_structuring_your_project_in_terms/
- Reddit feature-based structure: https://www.reddit.com/r/reactjs/comments/1rr1pvo/featurebased_folder_structure/

## Verification
Architecture guidance synthesized from official module docs and practitioner discussions. No codebase was audited or reorganized. **PARTIALLY VERIFIED.**