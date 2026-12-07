# React Three Fiber — React Renderer for Three.js

**Status:** PARTIALLY VERIFIED  
**Category:** 3D / React integration

## What it is
React Three Fiber (R3F) is a React renderer for Three.js. It expresses Three.js scene objects declaratively in React and connects them to React component state and lifecycle.

## Choose R3F when
- The host application is already React-based.
- Scene composition benefits from reusable React components and declarative state.
- The team understands both React lifecycle and Three.js resource management.

## Choose plain Three.js when
- The project is vanilla JavaScript modules.
- You need direct imperative control and minimal framework coupling.
- React would be introduced only to use R3F.

## Compatibility
The repository documents major-version pairing: R3F v8 with React 18 and R3F v9 with React 19. Check current compatibility before installation; do not assume the latest alpha is production-stable.

## Key caution
A declarative React API does not eliminate GPU resource budgets, texture disposal, render-loop design or mobile profiling. The R3F repository's performance claims are project-maintainer claims; validate against your own scene and devices.

## Sources
- https://github.com/pmndrs/react-three-fiber
- https://github.com/pmndrs/react-three-fiber/blob/master/docs/getting-started/introduction.mdx

**Validation:** Repository documentation reviewed. No React/R3F app was built or benchmarked.
