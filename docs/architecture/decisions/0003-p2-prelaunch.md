# Decision 0003: P2 pre-launch website

## Status

Implemented, pending owner review. This decision supersedes P2 ordering behavior recorded in [decision 0002](0002-p2-storefront.md) for the active page. It does not erase the preserved cart domain or its migration.

## Owner direction

The product is now a pre-launch promotional website rather than an active storefront. The approved visual direction is Modern Kathmandu 2.0, Bricolage Grotesque headings, DM Sans body/interface type, realistic photography, responsive layouts and restrained gradients. Light, dark and system themes are supported; light is the brand default.

## Page and domain boundaries

- `src/app/App.tsx` composes the owner features in the order defined in PLAN.md. It injects catalog entries into the signature and menu features.
- The catalog remains the only source for product IDs, names, categories, prices and Chatpate options. The page renders a preview and links signatures to the matching menu entry.
- The cart, checkout and v1-to-v2 migration remain in their features for possible future activation. P2 does not mount cart controls or the checkout drawer, and the page leaves saved cart storage untouched.
- The waitlist feature owns its form and a replaceable adapter contract. Its default adapter returns `not-configured`, saves nothing and sends no request. The UI states that signup was not recorded. No production service is configured.
- Reviews and packaging/sustainability are absent from the composition until approved evidence exists. The optional promotion remains gated by publication approval and evidence.
- The theme feature owns the visitor's light, dark or system choice. A small inline bootstrap applies the saved/resolved theme before the app starts, avoiding a light/dark flash.
- Existing GSAP, ScrollTrigger and Lenis remain active where screen size and reduced-motion preferences allow. P2 mounts no WebGL canvas. P3 remains a separate owner gate.

## Content and photography

The four signature dishes use canonical catalog values. Only mapped photos render. Chicken Choila, Chatpate and White Laphing use placeholders because the supplied subjects do not verify those exact product presentations. The hero uses the supplied jhol momo editorial photo and does not claim filling, portion or kitchen identity. The shared-table image is captioned as editorial context. Chilly Oil has a product-photo placeholder and uses its catalog price.

All supplied originals and private license records remain outside the public directory in ignored local storage. Current responsive derivatives are temporary editorial placeholders under `public/images/storefront/`; replacements are configured by feature-owned descriptors. See the [photography configuration](../experience/photographic-assets.md).

## Verification

P2 was checked with typecheck, lint, unit/component tests, Playwright and production build. Current evidence and exact counts are in [progress.md](../../../progress.md). Playwright verifies both themes, responsive layouts, the complete menu, waitlist validation with no external requests, dormant cart storage and reduced-motion/accessibility states.

## Repository publication boundary

The supplied GitHub repository was reported empty by the owner. The workspace began this P2 with P1 and the earlier storefront changes uncommitted together. The local `origin` URL is corrected to the supplied `.git` URL and a local P2 feature branch was created. GitHub could not be contacted because DNS resolution is unavailable in this environment. No push or publication occurred. The current mixed working tree is not an exact P1-only baseline, so it must not be mislabeled as that checkpoint.
