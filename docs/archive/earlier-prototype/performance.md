# Performance

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

## Local production measurements

Measured from the production build served by Vite on loopback on macOS 26.7.3 arm64. Lighthouse 13.9.1 used Headless Chrome 161 and Lighthouse’s simulated mobile preset. The initial result was 74, with a 3.5 s LCP. The final result was **100**, with **1.8 s LCP**, **0 CLS**, and **10 ms total blocking time**. The optimization preloads the appropriate hero photograph and leaves compact WebGL deferred until a 3D request or a subsequent chapter.

A separate Chromium 149 Playwright run used SwiftShader software WebGL. The mobile profile emulated 390 × 844 at DPR 2, 4× CPU slowdown, 1.6 Mbps download bandwidth and 150 ms latency. The desktop profile was 1440 × 900 on loopback. The renderer used DPR 1 in these profiles. Frame rates are short animation-frame samples with the active canvas, not production GPU benchmarks.

| Measure | Desktop profile | Throttled compact profile |
| --- | ---: | ---: |
| LCP | 0.14 s | 1.21 s |
| CLS | 0.0041 | 0.0022 |
| Largest sampled Event Timing duration | 72 ms | 72 ms |
| Steam, procedural plate | 36 FPS | 60 FPS |
| Kitchen, momo preview | 54 FPS | 60 FPS |
| Craft | 59 FPS | 60 FPS |
| Journey | 60 FPS | 60 FPS |

The interaction sample is a small local observation. Field INP, physical mobile GPU performance and the capable-device desktop 60 FPS target still need validation. The 36 FPS software-rendered full hero is the clearest rendering headroom gap.

## Budgets and output

| Item | Budget | Final |
| --- | ---: | ---: |
| Initial JavaScript, gzip | 100 kB | 89.6 kB |
| CSS, gzip | 8 kB | 5.5 kB |
| Optional renderer and Three.js, gzip | 260 kB | 252.7 kB |
| Desktop hero photograph | 200 kB | 179 kB |
| Compact hero photograph | 60 kB | 47 kB |
| All raster artwork | 550 kB | 509 kB |
| Art textures uploaded by procedural scenes | 0 | 0 |
| Draw calls for tested procedural scenes | 12 / frame | 7–8 / frame |
| Procedural geometry, rendered triangles | 60,000 / desktop scene, 30,000 / compact scene | At most 51,698 desktop and 23,810 compact in sampled scenes |

The four Latin variable WOFF2 assets total 217.2 kB on disk. The three chapter chunks total 3.8 kB gzip. External GLTF loading is a separate 23.3 kB gzip chunk that is only needed for a configured model. Motion modules load separately on desktop. The final output occupies approximately 2.2 MB on disk.

The build emits Rollup comments about removing two annotation comments inside Zod. Build and runtime verification completed successfully.
