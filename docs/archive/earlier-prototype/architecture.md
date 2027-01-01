# Architecture

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

`src/app/App.tsx` composes the page and passes selection, add and checkout callbacks into features. The static React tree renders before the optional renderer loads. The lazy scene layer joins the WebGL engine and the Hungry Bites registry. The entry point imports only the fonts and global styles required by the site.

Features export public APIs through their index. Menu content lives in `catalog.ts` and passes Zod validation at startup. The cart store receives a product resolver and a storage adapter. It validates stored data and derives display entries from the current catalog. Presentation depends on those entries and the active currency settings. Checkout owns its temporary form state.

Shared primitives own labels and consistently themed interaction states. The motion controller processes stage geometry on animation frames and shares scroll progress through a ref. The R3F engine accepts typed scene definitions, owns camera, lighting and renderer lifecycle, and has no catalog dependency.

ESLint checks module layers, feature entry-point imports and cycles. Feature-only styles use CSS Modules. Global semantics and theme values live under `src/styles`.

The locked renderer uses React 19, React Three Fiber 9 and Drei 10. The Fiber installation documentation identifies React 19 as the supported React major for Fiber 9. [React Three Fiber installation](https://r3f.docs.pmnd.rs/getting-started/installation)

The catalog and cart use Zod Mini’s tree-shakable validation API from the installed Zod package. The initial JavaScript entry fell from approximately 107 kB to 90 kB gzip after this change and subsequent UI refinements. [Zod Mini](https://zod.dev/packages/mini)
