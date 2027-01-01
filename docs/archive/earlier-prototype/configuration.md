# Configuration

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

| File | Values |
| --- | --- |
| `src/config/brand.config.ts` | Brand name, city, coordinates, hero copy, culinary ticker, locale and currency |
| `src/config/business.config.ts` | Availability, proposed zones, hours, pickup location, contact details, Wolt and Instagram, proposed direct ordering endpoint, fees, minimum order, timing and optional review fields |
| `src/config/experience.config.ts` | Feature toggle, compact rendering threshold, chapter IDs and image paths |
| `src/features/menu/catalog.ts` | Category names, product IDs, price in cents, availability, editorial descriptions, spice intensity, variants, image override, procedural scene and optional GLTF model |
| `src/styles/tokens.css` | Semantic theme tokens and font families |

Use stable product IDs to preserve saved bag lines across edits. A product with a price of `null` is a cultural entry. For a temporarily unavailable item with a known price, set its availability override in the catalog data. Recipe descriptions and spice ratings need kitchen approval.

Contact and operational values are optional. Provide absolute HTTPS URLs for Wolt and Instagram. No environment variables are required for the local frontend. Treat future Vite environment variables as public configuration.

Set `logoPath` to replace the navigation mark. Add the file under `public/` and keep an empty image alt since the neighboring wordmark already identifies the brand.
