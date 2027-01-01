# Photo-first performance budgets

Proposed caps for G0. PLAN §6 remains authoritative for release targets. All limits below are planning values until measured on the revised production build.

| Metric | Proposed cap or target |
| --- | --- |
| Initial HTML-critical JavaScript | Plan cap ≤250 KiB compressed, working budget ≤120 KiB based on the earlier bundle. WebGL and noncritical motion stay in lazy chunks. |
| Hero transfer | Plan cap ≤400 KiB per responsive variant. Aim for ≤200 KiB desktop and ≤75 KiB compact where appearance holds. |
| Menu or signature photo | ≤200 KiB per requested variant. Lazy-load below fold and reuse shared URLs and sizes. |
| First enhanced composition | ≤1.5 MiB compressed transferred for the enhancement payload, including runtime and its initial assets. Report separately from critical HTML-first bytes. |
| Decoded textures | Max edge 1536 px desktop, 1024 px compact. Keep at most two active still textures including transition overlap. Budget ≤24 MiB desktop and ≤12 MiB compact for decoded GPU textures including mipmaps, with framebuffers tracked separately. |
| Scene complexity | Target one draw and two visible triangles at rest, two draws and four triangles in crossfade. Plan ceilings ≤20 draws and ≤10000 visible triangles. No idle redraws after motion settles. |
| DPR | Adaptive, with plan caps 1.5 desktop and 1.25 compact. Static compact default. |
| Frame time while moving | Target desktop 60 FPS on capable hardware and compact 30 FPS or better if enabled. Inspect median and p95 frame time alongside FPS. Aim for ≤16.7 ms and ≤33.3 ms respectively under target-device motion samples. |
| Page UX | Mobile Lighthouse ≥90 where practical, LCP ≤2.5 s, CLS <0.1 and INP ≤200 ms. Record lab interaction observations separately from field INP. |

Measure production builds with cold/warm runs, network/CPU settings, browser, GPU type, viewport and DPR recorded. Capture route bytes from production network entries, WebGL draw/memory stats, FPS and frame-time percentiles for active and idle states. Check fallback startup and responsiveness separately. On sustained budget breach lower DPR, use a smaller source or return to HTML while documenting the trigger and user-visible impact. Keep the [earlier prototype report](../archive/earlier-prototype/performance.md) as context, with revised measurements recorded at G7.
