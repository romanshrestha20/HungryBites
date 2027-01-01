# Assets and attribution

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

Food imagery under `public/images/` was generated for this implementation. The images illustrate momos, Chicken Choila, Chatpate, White Laphing and Chilly Oil. The two momo derivatives support desktop and mobile layouts. They are illustrative product photography, pending replacement or approval by the business.

The Fraunces, DM Sans and JetBrains Mono variable fonts are self-hosted from Fontsource npm packages. Each package includes its SIL Open Font License 1.1. Retain the package license notices when redistributing typefaces. The built-in interface glyphs, procedural geometry, steam shaders and illustrated map are authored for this project.

To swap in real product photography, place compressed WebP assets under `public/images/` and update menu or experience configuration. Prefer photographic dimensions that fit the target aspect ratio and preserve the useful crop on compact widths.

To replace a procedural food scene, place a licensed GLB or GLTF with its dependencies in `public/models/` and set the product’s `model` path. Center it on the origin, keep it near the 3.5-unit plate diameter, and preserve the static image. Use relative paths for portability. Review scale, silhouette, GPU memory and fallback behavior. Keep the source, creator and license with each added asset.

Keep the two media-conditioned hero preload URLs in `index.html` in sync with the hero asset configuration when replacing hero photography.
