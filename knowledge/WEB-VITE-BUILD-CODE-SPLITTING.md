# Vite — Build Strategy & Code Splitting

**Status:** PARTIALLY VERIFIED  
**Role:** RECOMMENDED build tool for modular frontend projects.

## Why Vite
Vite serves source modules on demand during development and pre-bundles dependencies. Production builds still need bundling to reduce excessive network round trips and apply optimizations. Development server speed is not a production performance measurement.

## Code splitting
Use dynamic import for optional or expensive features:
- Route-level pages not needed at first paint.
- 3D scenes and their loaders.
- Charts, editors, maps, and visualization libraries.
- Admin-only or rarely used workflows.

Do not split every tiny module. Too many chunks can add request overhead, waterfalls, and runtime coordination costs.

## Dependency discipline
- Audit large dependencies and plugins.
- Import only what is used; verify tree-shaking in production output.
- Avoid importing a large feature into the initial entry point if it is used only after interaction.
- Inspect bundle output and source maps to identify unexpected weight.
- Keep package versions and lockfiles under version control.
- Use dynamic import boundaries based on user journeys, not arbitrary file count.

## Development performance
Vite's official guidance identifies slow plugin hooks, large dependency graphs, transform waterfalls, and unnecessary work as possible causes of slow development. Profile before changing config. Pre-bundling is primarily a development optimization; it should not be confused with production bundle optimization.

## Example
```js
const open3DExperience = async () => {
  const { initScene } = await import("./features/scene/init-scene.js");
  await initScene();
};
```

## Sources
- Vite performance: https://vite.dev/guide/performance
- Vite dependency pre-bundling: https://vite.dev/guide/dep-pre-bundling
- Vite why Vite: https://vite.dev/guide/why
- MDN lazy loading: https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading
- Chrome code splitting: https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance

## Verification
Documentation reviewed. No build, bundle analyzer, or code-splitting experiment was run. **PARTIALLY VERIFIED.**