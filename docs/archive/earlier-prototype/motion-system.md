# Motion

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

`usePageMotion` loads GSAP, ScrollTrigger and Lenis after the hero image settles on larger screens for visitors who allow motion. GSAP owns the hero entrance and chapter heading reveals. On desktop, Lenis uses the GSAP ticker so there is one scroll controller. Compact screens retain native scrolling. Native dialog content is excluded from Lenis. Cleanup reverts the GSAP context and releases listeners and the Lenis instance.

`useStages` batches native scroll and resize events and keeps the selected region aligned with the single canvas. The stage’s scroll progress and pointer position feed damped WebGL camera and object transforms. Keyboard and touch navigation remain available through HTML buttons and anchors.

CSS transitions provide menu, focus, image and drawer feedback. The culinary ticker has a pause control and stops automatically under reduced motion.

Fine-pointer input adds a small reticle over active 3D and moves the primary action glyph a few pixels within its button. Touch input can influence rotation over a stage without cancelling native gestures. Reduced motion disables these effects.
