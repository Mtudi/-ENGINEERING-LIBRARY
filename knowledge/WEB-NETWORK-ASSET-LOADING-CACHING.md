# Network, Asset Loading & Caching Performance

**Status:** PARTIALLY VERIFIED

## Critical path
Prioritize the resources required for the first useful view. Defer non-critical images, videos, iframes, routes and heavy feature modules. Do not lazy-load the main above-the-fold/LCP image by default; choose loading priority intentionally.

## Asset delivery
- Serve responsive image dimensions and modern formats when supported by the delivery pipeline.
- Compress images while preserving visual quality; oversized decoded images also consume memory.
- Specify width/height or aspect ratio to reserve layout space and reduce CLS.
- Use lazy loading for offscreen media; ensure content can still be discovered and loaded appropriately.
- Split code by route/feature; dynamically import expensive features such as a 3D scene when needed.
- Preload only truly critical assets; excessive preload competes for bandwidth.
- Subset and optimize fonts; use font-display and preload only when justified.
- Prefer immutable fingerprinted assets with long-lived cache headers; HTML and mutable manifests need a revalidation strategy.
- Compress text responses (Brotli/gzip) where hosting supports it.

## Network diagnosis
Use DevTools Network waterfall and inspect DNS/connect/TLS, TTFB, transfer size, priority, cache hits, blocking and request chains. Compare cold and warm cache. Test realistic high-latency/mobile bandwidth profiles.

## Important caveats
- Smaller transfer bytes do not always mean faster display: decode and GPU upload can dominate.
- Excessive parallel downloads can compete for bandwidth/CPU.
- Lazy loading every asset can delay visible content.
- Caching personalized/private API responses requires careful cache-control boundaries.
- Avoid cache-busting stable files without a reason.

## Sources
- [MDN — Lazy loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading)
- [MDN — Multimedia performance](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/Multimedia)
- [MDN — Web Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)
- [MDN — HTML image element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img)

## Gaps
No asset audit, CDN configuration, waterfall capture or network-throttling test was performed.
