# WebGL engine

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

The stage tracker measures each anchor and presents the most visible scene in one persistent Canvas. The engine is lazy-loaded after capability detection. Its scene definition includes a React component, a camera position and a look-at target. R3F and Three.js own the native render loop, declarative resources and context restoration.

The frame loop pauses when the tab is hidden or no stage is visible. Reduced motion uses demand rendering and removes camera parallax and entrance scaling. DPR starts at 1 on compact layouts and at a maximum of 1.5 elsewhere. Drei monitors desktop frame performance and lowers DPR under sustained pressure.

Renderer errors are confined to the scene layer. Product and story media recede only while an applicable scene is running. Context loss restores the static media while Three.js rebuilds the context. The first restored frame reveals the live scene again. An explicit rendering failure keeps the static page and order flow usable.

Instancing keeps draw calls low for dumplings, spice fragments, garnishes and street blocks. A contact-shadow shader and low-frequency translucent steam provide lighting cues without textures. R3F disposes declarative geometries and materials on unmount. The dumpling mesh explicitly disposes its memoized geometry. Drei manages its GLTF cache.

On compact screens, the renderer starts when a visitor asks for 3D or reaches a later visual chapter. The compact dumpling mesh reduces pleat tessellation while preserving its silhouette. On larger screens the renderer waits for the hero image to settle before starting during an idle period.
