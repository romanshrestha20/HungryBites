# HUNGRY BITES

**From Himalayan Fire to Nordic Nights**

An immersive, single-page promotional and ordering experience for a contemporary Nepali cloud kitchen in Helsinki, Finland. The project combines culturally grounded culinary storytelling with a reusable frontend architecture, realistic food photography, lightweight WebGL image rendering and a functional local order bag. Customer trust, clear ordering choices and mobile usability drive the experience.

## Project status

**Photo-first P0 package ready for G0 owner review.**

This workspace contains an earlier React prototype with procedural 3D, local ordering, a lockfile and previous build/test artifacts. The revised storefront is a separate implementation target within the same workspace. [The P0 review index](docs/architecture/architecture-overview.md) identifies reusable work, planned changes and review decisions. [Progress](progress.md) records current evidence.

P1 starts after the owner approves the architecture, creative direction, scope and technical baseline at G0 in [PLAN.md](PLAN.md).

## Product scope

HUNGRY BITES is a delivery and pickup concept, not a dine-in restaurant. The first release is a frontend-only prototype.

| In scope | Deferred until separately approved |
|---|---|
| Responsive promotional storefront | Production ordering backend |
| Photography-led storytelling, smooth scrolling and creative WebGL image rendering | Payment processing and procedural 3D food models |
| Four curated signature dishes and complete 13-item priced menu | Real-time kitchen availability |
| How it works, kitchen story, packaging, FAQ and optional verified launch offers/reviews | Live promotion redemption, review integrations and unverified claims |
| Product selection and variants | Live delivery tracking |
| Persistent local order bag | Account registration and authentication |
| Delivery and pickup order review | Customer data storage |
| Accessibility and WebGL fallback | External delivery and payment integrations |

The prototype must never imply that an order has been submitted, accepted or paid. Never invent kitchen hygiene evidence, reviews, ratings, discounts, delivery promises, dietary suitability or packaging sustainability. Stock and concept photographs cannot establish operational trust. Contact details, addresses, hours, external storefront links and unverified operating information are configurable placeholders. Real commercial launch requires separate integration, operational, content and compliance review.

## Creative direction

A cinematic journey through Nepali culinary culture and Helsinki nightlife. Himalayan warmth meets Nordic restraint.

- Obsidian background: `#0D0C0B`
- Charcoal surface: `#161412`
- Warm parchment: `#F4F0E8`
- Muted stone: `#9C9589`
- Burnt saffron: `#D95B26`
- Deep copper: `#9A4300`

Typography: Fraunces for display, DM Sans for editorial and UI text, JetBrains Mono for metadata. Use self-hosted, licensed fonts when practical.

### Conversion-focused page structure

| Order | Section | Purpose |
|---:|---|---|
| 1 | Floating header | Brand, section links and live bag count |
| 2 | Hero | Cuisine, Helsinki location, signature momo photography and Order Now; See the Menu secondary |
| 3 | Signature dishes | Four curated catalog products, prices, imagery and direct ordering controls |
| 4 | How it works | Choose and customize, kitchen preparation, delivery or pickup |
| 5 | Full menu | All 13 products with categories, selection, variants and Add to Bag |
| 6 | Behind the kitchen | Verified kitchen imagery, preparation, ingredient sourcing and brand story |
| 7 | Pantry spotlight | Chilly Oil photography and Add to Bag |
| 8 | Launch offer | Optional approved direct-order promotion |
| 9 | Customer reviews | Optional genuine reviews, verified ratings and permitted social content |
| 10 | Packaging | Actual packaging imagery and substantiated claims |
| 11 | Delivery and pickup | Proposed service areas, hours, fees, contact and ordering options |
| 12 | FAQ | Dietary/allergen information, fees, scheduling and service questions |
| 13 | Final CTA and footer | Direct access to ordering, brand and contact links |

A persistent mobile ordering bar and global order bag remain reachable throughout the page. Unverified optional sections are omitted from public-facing content rather than filled with invented claims. In development, clearly labeled fixtures may demonstrate conditional layouts.

Suggested signature items: Chicken Momo, Chicken Choila, Chatpate and White Laphing. These are editorial selections, not verified bestsellers. The full catalog remains accessible directly.

Photography provides realism. Three.js, React Three Fiber and Drei remain in the stack for creative image planes, texture-based rendering and subtle depth effects. Start with smooth scrolling, a strong hero and dish imagery; defer complex scenes, procedural food models and elaborate shaders. WebGL enhances the experience. It does not gate access to the menu, navigation or order bag. The HTML experience remains usable without WebGL.

The canonical product and menu requirements, including all thirteen supplied prices, proposed delivery zones and implementation milestones, are documented in [PLAN.md](PLAN.md).

## Planned technology stack

| Responsibility | Technology |
|---|---|
| Build and application | Vite, React |
| Types and validation | TypeScript strict mode, Zod |
| WebGL | Three.js, React Three Fiber, React Three Drei |
| Motion | GSAP, ScrollTrigger, Lenis |
| Shared client state | Zustand |
| Styling | CSS Modules, semantic CSS custom properties |
| Unit and component testing | Vitest, React Testing Library |
| Browser testing | Playwright |
| Static analysis | ESLint |
| Package manager | pnpm |

The [dependency baseline](docs/architecture/dependency-baseline.md) records installed versions, proposed pins and P1 compatibility work. The lockfile describes the existing prototype.

## Architecture

Hybrid feature-first architecture, with layered separation inside features. Shared foundations must remain independent of HUNGRY BITES business logic.

```text
src/
├── app/             # Composition, providers, layout
├── config/          # Cross-cutting brand and business settings
├── features/        # Navigation, hero, featured products, menu, cart, checkout, kitchen, pantry, delivery and trust content
├── experience/      # Reusable image-rendering foundations, textures and optional scene effects
├── motion/          # Generic scroll and animation coordination
├── shared/          # Proven reusable UI, hooks, types and utilities
├── infrastructure/  # External adapters and persistence implementations
└── styles/          # Semantic tokens, themes, global typography
```

Features own their business rules, types, configuration specific to that feature, UI, local state and tests. The composition layer connects restaurant-specific scenes to domain data through public interfaces. Reusable scene infrastructure has no direct dependency on menu, cart or checkout. Signature dishes, pantry and the full menu consume the same catalog and cart APIs. How-it-works, kitchen, promotions, reviews, packaging and FAQ content are feature-owned and configurable. Reuse section layouts and accessible controls, not duplicated business logic.

Start with a single Vite application. Extract packages when independent reuse is demonstrated, rather than introducing a monorepo prematurely.

Refer to [AGENTS.md](AGENTS.md) for mandatory architecture and engineering rules.

## Local development

The commands below are present in the existing prototype. The revised application has its own P1 and release verification gates.

Prerequisites:

- Git.
- A supported Node.js LTS release compatible with the selected Vite version.
- pnpm, pinned using the project's package manager configuration.
- A WebGL-capable browser for the enhanced experience.

No paid services, API credentials or backend are necessary for the initial local demo.

After implementation and setup are authorized, run from the repository root:

```bash
pnpm install
pnpm dev
```

Open the development URL printed by Vite.

### Verification

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm exec playwright install
pnpm test:e2e
pnpm build
pnpm preview
```

The standard production build output is expected to be `dist/`. The final command serves the local production build for verification. Scripts, installation prerequisites and any changes to output paths must be documented once implemented.

For CI, install from the committed lockfile using `pnpm install --frozen-lockfile`. Establish a reproducible browser installation and test command before enabling the end-to-end gate.

### Configuration

P1 will establish typed, validated configuration for cross-cutting identity, theme, locale, currency and public business information. P5 will add a feature-owned menu data source with a local repository implementation.

- Branding and business details: public configuration, never secrets.
- Menu categories, product IDs, prices and variants: typed catalog data.
- Visual asset references, motion preferences and performance settings: experience configuration.
- Featured product IDs, verified trust content, approved promotions, reviews and FAQ: typed feature-owned content with publication eligibility; no live coupon calculation or rating integrations in this release.
- Cart persistence: a browser storage adapter with validated, versioned data.

Any future public environment variables use the `VITE_` prefix only when safe to expose in the browser. Do not add credentials to frontend configuration.

### Assets

Use actual kitchen photographs when available. For prototype assets, consider the supplied concept images and [Unsplash Nepali food search](https://unsplash.com/s/photos/nepali-food). Verify each selected image, its source, applicable license and any use restrictions before inclusion. Search results are candidates, not an approved asset collection. Identify AI-generated images as concepts, never as verified photos of actual products. Prepare responsive AVIF/WebP derivatives with consistent crops, alt text and a local asset manifest. Use the same image source for HTML fallback and WebGL where practical. Do not hotlink images at runtime. Future GLB/glTF models are optional, not part of this release.

## Documentation and ownership

| Document | Responsibility |
|---|---|
| [README.md](README.md) | Project overview, scope and developer onboarding |
| [AGENTS.md](AGENTS.md) | Mandatory engineering and agent workflow rules |
| [PLAN.md](PLAN.md) | Canonical product requirements, milestone plan and acceptance gates |

The [P0 review index](docs/architecture/architecture-overview.md) links the current product, architecture, design, rendering and verification proposals. Earlier prototype documents remain reference material. Use PLAN and the P0 package for revised implementation decisions.

## Development and release

P0 establishes the architecture, conversion journey, content verification matrix, photography storyboard and approval gate. Later phases build the accessible storefront, reusable WebGL image-rendering foundation, photography-led motion, local ordering and release verification.

Changes must preserve existing work and be verified using relevant tests. Update the roadmap and implementation progress with actual outcomes. Do not mark an unexecuted check as passing.

Awwwards Site of the Day is an aspirational creative benchmark, not a guaranteed result. The application is not ready for commercial ordering until the real service integrations and business information are verified.
