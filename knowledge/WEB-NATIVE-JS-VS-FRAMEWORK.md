# Native JavaScript Modules vs Frontend Framework

**Status:** PARTIALLY VERIFIED  
**Role:** Technology selection guide.

## Native ES modules are enough when
- The site is primarily content and navigation.
- Interactions are local and have limited shared state.
- A small number of pages share a few components.
- Server-rendered/static HTML is desirable.
- Avoiding runtime dependencies is a priority.

Browsers support native ES modules. Modules provide explicit imports/exports and their own scope. A bundler is still useful for production chunking, minification, tree-shaking, asset handling, and dependency resolution.

## A framework becomes valuable when
- Many UI regions depend on shared, changing state.
- Component composition and lifecycle management are complex.
- Forms, routing, async data, and reusable interaction patterns grow.
- Several developers need consistent conventions.
- Accessibility and state transitions benefit from declarative UI patterns.

A framework does not automatically make a site faster or better architected. It introduces runtime, build, dependency, and learning costs that must be justified.

## Decision rule
Choose the least complex stack that comfortably supports the requirements and expected change rate. Do not rewrite a stable static site into React solely for perceived professionalism. Conversely, do not force a complex application into ad-hoc DOM mutation if state and lifecycle logic have become difficult to reason about.

## Vite's role
Vite supports native ESM-style development with dependency pre-bundling and optimized production builds. Development behavior and production output are different; inspect the production build rather than assuming the dev server's loading behavior represents deployment.

## Sources
- MDN JavaScript modules: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules
- Vite rationale: https://vite.dev/guide/why
- Vite dependency pre-bundling: https://vite.dev/guide/dep-pre-bundling
- Chrome code-splitting guidance: https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance

## Verification
Documentation reviewed. No framework comparison benchmark or migration was performed. **PARTIALLY VERIFIED.**