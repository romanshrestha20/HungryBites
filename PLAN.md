# HUNGRY BITES | Development Plan

**Concept:** From Himalayan Fire to Nordic Nights  
**Status:** Photo-first P0 package ready for G0 owner review. No revised implementation milestone accepted.  
**Delivery model:** One responsive, frontend-only React and WebGL application, developed in small verified slices.  
**Authority:** This document defines the canonical product scope, requirements, milestone acceptance criteria and approval gates. [AGENTS.md](AGENTS.md) defines permanent engineering rules. [README.md](README.md) defines onboarding and overview.

## 1. Product and release objective

Deliver an original, conversion-focused promotional and ordering prototype for a Nepali cloud kitchen in Helsinki, Finland. The same application must be usable as an accessible conventional storefront when WebGL rendering is unavailable.

The visual narrative uses realistic food photographs, editorial composition and smooth scrolling to connect food discovery, preparation, trust, and delivery or pickup in Helsinki. The conversion journey prioritizes a clear value proposition, curated dishes, short ordering steps, genuine business evidence, a full catalog, practical information and persistent order access. Three.js, React Three Fiber and Drei stay in the stack for restrained creative image rendering. Complex 3D food and cinematic scene pipelines are deferred. The architectural objective is a reusable design system, WebGL foundation and motion system, independent of restaurant-specific content wherever genuine reuse exists.

### Scope

| Included in this release | Out of scope |
|---|---|
| One scrolling page, order bag and checkout preview | Live commercial order submission |
| Photography-led sections, smooth scrolling and focused WebGL image enhancement | Procedural 3D food models, complex environments and elaborate effects |
| Original or licensed food imagery and optional SVG accents | Live payment or financial transactions |
| Complete supplied menu, curated signature dishes, variants and local cart | Accounts, customer profiles and production databases |
| How it works, verified kitchen/packaging content, FAQ, mobile sticky order bar | Unverified commercial claims, fake testimonials or ratings |
| Optional approved offer and review display components | Live coupon redemption, ratings integrations and external analytics |
| Delivery and pickup preview, contact placeholders | Live availability and delivery dispatch |
| Reusable engineering foundations | Premature workspace package extraction |
| Responsive, accessible non-WebGL fallback | Unapproved paid assets, providers or subscriptions |

The initial release is not a commercial ordering system. No real orders, payments, reservations or customer records are created. A future backend may be integrated with EmberCloud, but that integration is not approved by this plan.

### Success signals

- A visitor immediately understands what the kitchen serves, where it is based and how to browse the menu.
- Every supplied product and price is present and orderable in the local preview.
- A first-time visitor can find the full menu, add a signature dish, resolve common questions and reach order review without unnecessary steps.
- Trust sections publish only verified information. No invented operational claims, discounts, reviews, ratings or dietary labels.
- Conversion success is assessed through local journey tests and usability review; real conversion rate or uplift is unmeasured until an authorized live service exists.
- Photographs look appetizing and culturally relevant. Smooth scrolling and a focused WebGL enhancement improve presentation without obstructing ordering.
- Brand and catalog information can change without rewriting generic foundations.
- Performance, test and accessibility results are documented against explicit targets.

## 2. Canonical requirements

### Product and experience requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| HB-PROD-01 | Single-page promotional storefront for Helsinki delivery and pickup only | Brand, cuisine, location, menu access and service model visible |
| HB-PROD-02 | Distinctive Himalayan warmth and Nordic restraint art direction | Reviewed hero, narrative and consistent visual system |
| HB-PROD-03 | Essential navigation and order access independent of scroll sequence | Direct menu link and persistent accessible order bag |
| HB-PROD-04 | Unknown operational information visibly configurable or labeled as placeholder | No unverified opening hours, address, availability, ratings or social profile presented as fact |
| HB-PROD-05 | Clearly distinguish cultural showcases from the orderable catalog | Non-catalog dishes have no invented price or Add to Bag action |
| HB-CONV-01 | Primary Order Now and secondary See the Menu in hero; final CTA and persistent mobile ordering | Direct navigation and bag access work before WebGL loads and with reduced motion |
| HB-CONV-02 | Four editorial signature dishes sourced by ID from the canonical catalog | Both views show same prices, availability and variants; both add via same cart rules |
| HB-CONV-03 | Clear three-step ordering explanation for delivery or pickup | No unverified preparation or timing promises; user can navigate directly to menu |
| HB-CONV-04 | Trust-focused kitchen story and packaging information | Verified source/approval required; stock and concept images never used as operational proof |
| HB-CONV-05 | Optional launch offer, genuine reviews and rating display | Missing/unapproved content omitted; valid fixtures demonstrate approved states; no redemption, ratings sync or invented social proof |
| HB-CONV-06 | Accessible FAQ with dietary/allergen, delivery fee/minimum, scheduling/group ordering and service questions | Keyboard-accessible disclosures; unverified answers explicitly identified or withheld |
| HB-CONV-07 | Responsive sticky mobile CTA with live bag access | No obstruction of content, focus, drawer or viewport safe areas; desktop and mobile journey tests |
| HB-CONV-08 | Privacy-conscious conversion readiness | Local event definitions and journey evidence only; no external analytics or conversion claims without authorization |
| HB-3D-01 | Retain Three.js, React Three Fiber and Drei; creatively render real food photographs in a focused WebGL composition | At least one working texture-based hero or menu enhancement, with HTML fallback |
| HB-3D-02 | Reusable visual runtime for image planes and transitions | Minimal canvas lifecycle, reusable visual descriptors and no unnecessary remounts |
| HB-3D-03 | Subtle scroll/pointer response and selected dish interaction | Smooth photographic movement; keyboard and touch alternatives for selection |
| HB-3D-04 | Photography-first visuals and reusable SVG accents where useful, no procedural food models | Relevant photo assets, consistent crops, image mapping, documented provenance and visual review |
| HB-3D-05 | Accessible static alternative to WebGL scenes | Forced initialization failure and reduced-motion flows preserve navigation and ordering |
| HB-3D-06 | Non-blocking, actual-readiness loading | HTML and hero image appear independently of WebGL; no forced waiting |
| HB-MOT-01 | Coordinated GSAP, ScrollTrigger, Lenis and rendering behavior | No competing loops or broken scroll; cleanup verified |
| HB-MOT-02 | Subtle custom cursor and purposeful micro-interactions | Fine pointer only; native focus and touch remain usable |

### Canonical menu

All listed products are part of the prototype catalog. Product IDs are proposed stable internal identifiers. Prices are specified by the owner and are represented as integer EUR cents in code. The source of truth for implementation prices must become one typed catalog data module.

| ID | Category | Product | Price | Cents | Variant |
|---|---|---|---:|---:|---|
| chicken-momo | Steam & Fire | Chicken Momo | €7.00 | 700 | Standard |
| veg-momo | Steam & Fire | Veg. Momo | €6.00 | 600 | Standard |
| veg-fried-rice | Steam & Fire | Veg. Fried Rice | €6.00 | 600 | Standard |
| chicken-choila | Choila & Sadeko | Chicken Choila | €7.00 | 700 | Standard |
| soyabean-choila | Choila & Sadeko | Soyabean Choila | €6.00 | 600 | Standard |
| alu-sadeko | Choila & Sadeko | Alu Sadeko | €4.00 | 400 | Standard |
| wai-wai-sadeko | Choila & Sadeko | Wai Wai Sadeko | €1.50 | 150 | Standard |
| chatpate | Street Crunch | Chatpate | €4.50 | 450 | Dry or Wet |
| panipuri | Street Crunch | Panipuri | €4.00 | 400 | Standard |
| white-laphing | Street Crunch | White Laphing | €2.50 | 250 | Standard |
| samosa | Street Crunch | Samosa (1 pc.) | €1.00 | 100 | Standard |
| yomari | Sweet & Pantry | Yomari (2 pcs.) | €3.00 | 300 | Standard |
| chilly-oil | Sweet & Pantry | Chilly Oil | €4.00 | 400 | Standard |

Feature Dal Bhat, Sekuwa, Thukpa, Sel Roti and Chatamari as cultural showcases or upcoming dishes if included in the visual experience. Those dishes are not currently priced or orderable. Do not invent prices, ingredients, allergen details or actual portion compositions. Dish descriptions, spice intensities and concept images require business verification before commercial use.

Proposed delivery zones: Kallio, Punavuori, Kamppi, Töölö, Pasila and Myyrmäki. Do not imply confirmed delivery coverage, live routes or operational availability.

### Ordering requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| HB-MENU-01 | Display all 13 supplied items, names and prices | Catalog assertion and UI test |
| HB-MENU-02 | All and category filters, dish details and spice profile | Filter results and accessible selection tests |
| HB-MENU-03 | Dry/Wet Chatpate option | Two explicitly selectable variants at €4.50 each |
| HB-MENU-04 | Catalog data is independent of reusable menu presentation | Add test item without rewriting generic menu components |
| HB-CART-01 | Add, remove and adjust quantities with live subtotal and line totals | Unit and browser tests |
| HB-CART-02 | Distinct product/variant identity; identical selections may merge | Dry/Wet remains separate, same variant increments |
| HB-CART-03 | Versioned local cart persistence with safe recovery | Reload, corrupted data, storage unavailable and obsolete product tests |
| HB-CART-04 | EUR integer-cent calculations and valid quantity bounds | Money tests, invalid quantities rejected |
| HB-CART-05 | Accessible drawer with live count, empty state and focus restoration | Keyboard and browser tests |
| HB-CHECKOUT-01 | Delivery or pickup selection and local order review | Both review paths exercised |
| HB-CHECKOUT-02 | No real submission/payment or unnecessary customer data collection | Preview notice and no live order/payment network requests |
| HB-DEL-01 | Proposed delivery zones and configurable hours, address, contact and ordering links | Clear labeling and safe links |
| HB-DEL-02 | Business information selected through configuration | Change approved test setting without modifying shared UI |

A prototype default quantity cap of 99 per unique cart line is proposed for review. The cart should reject invalid quantities and invalid product/variant combinations; removal deletes the line. Never silently trust stale prices from stored cart records.

Example acceptance calculation: two Wet Chatpate (€9.00), one Dry Chatpate (€4.50) and one Chicken Momo (€7.00) produce €20.50. Removing Dry reduces the total to €16.00. Preview totals exclude unresolved delivery fees and taxes beyond the supplied product price. The real backend, if implemented later, must validate totals and operational rules.

### Architectural and quality requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| HB-ARCH-01 | Hybrid feature-first architecture and explicit public APIs | File layout, dependency rules, cycle checks |
| HB-ARCH-02 | Brand-neutral reusable UI and semantic tokens | Theme fixture or configurable brand test |
| HB-ARCH-03 | Generic WebGL runtime independent of business features | Dependency check and scene registration demo |
| HB-ARCH-04 | Reusable motion system; scene-specific choreography stays local | Motion preset reuse, lifecycle test or inspection |
| HB-ARCH-05 | Independent domain logic and replaceable local storage adapter | Unit tests without React/WebGL; adapter tests |
| HB-ARCH-06 | No speculative abstractions, unnecessary packages or duplicated feature logic | Architecture review with rationale |
| HB-A11Y-01 | Keyboard, semantic HTML, accessible dialog and contrast | Automated and manual accessibility checks |
| HB-A11Y-02 | Reduced-motion and no-hover support | Reveal, menu, navigation and order access verified |
| HB-RESP-01 | Dedicated mobile composition and no unintended horizontal overflow | Representative viewport review |
| HB-PERF-01 | Quality tiers, rendering budgets, lazy loading and lifecycle cleanup | Measured production test and resource inspection |
| HB-PERF-02 | Documented web performance and bundle metrics | Recorded measurements and limitations |
| HB-SEC-01 | No embedded secrets, unsafe persistence or unauthorized external integrations | Code and dependency review |
| HB-QA-01 | Passing typecheck, lint, test suites and build | Command results recorded in progress.md |
| HB-DOC-01 | Accurate, navigable documentation and asset attribution | Documentation links verified, claims consistent with code |

## 3. Conversion-focused experience storyboard

The creative theme remains From Himalayan Fire to Nordic Nights. The earlier artistic chapters are now visual motifs within a practical conversion journey, not mandatory scroll stages.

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

### Content and conversion behavior

- Feature Chicken Momo, Chicken Choila, Chatpate and White Laphing as proposed editorial selections (not claimed bestsellers). Keep product IDs configurable. Show one-line draft descriptions, actual catalog prices and verified dietary/spice labels only. The same product configuration and add-to-cart behavior applies across signature cards, full menu and pantry. Chatpate requires a Dry/Wet choice in every entry path.
- Order Now scrolls or links to the orderable menu when the bag is empty; when items exist, the mobile bar exposes the current bag and subtotal. See the Menu always goes to the full catalog. All preview actions clearly remain non-transactional. If a live direct-order endpoint is approved later, define its behavior separately.
- Three steps: choose/customize, kitchen preparation, receive by delivery or collect. Only show actual preparation promises and delivery-time estimates when verified.
- Behind the Kitchen: actual kitchen/preparation imagery and owner-approved two-sentence brand story. Do not treat generic food imagery, Unsplash or generated concepts as proof of hygiene, sourcing or actual procedures.
- Promotions: optional content model for approved offer, terms, dates, eligibility and CTA. Disabled by default; display-only in the initial prototype. No invented coupons, countdowns, discount math, redemption claims or misleading availability. Do not change supplied menu prices.
- Reviews: optional genuine quotes, verified rating source, date and attribution/permission where relevant; disabled by default until evidence. Do not fabricate testimonials or aggregate ratings. No third-party ratings API integration in this release.
- Packaging: actual photographs and substantiated heat, spill or material claims only; hide unverified sustainability language.
- FAQ: 4–5 concise questions about vegetarian/vegan/halal/gluten-free options, allergen information, minimum order/delivery fees, advance/group orders and pickup/delivery. Use verified answers or clear pending information, not unsupported assurances. The prototype FAQ must not claim safe consumption for an allergy or real scheduling.
- Mobile bar: safe-area-aware sticky ordering action with appropriate content clearance, keyboard behavior and focus management. Hide or adapt when the modal bag is open. Do not block a visitor's access to other content.

### Content publication policy

Use typed feature content with explicit draft/verified/approved and disabled states as needed. For each operational or commercial claim, document source, owner, verification date and relevant expiry. Use valid labeled fixtures only for development/visual review; omit empty or unapproved optional sections in public-facing compositions. Unknown practical details can remain marked as unconfirmed in the prototype. Actual kitchen imagery is distinct from illustrative food photos. Do not collect customer data or connect external ordering, review or analytics services without a separate approval.

### Creative motion mapping

| Chapter | Scene | Interaction | Accessible alternative |
|---|---|---|---|
| The Spark | Photographic spices and copper accents | Optional short scroll reveal, no mandatory intro | Immediate static brand introduction |
| The Steam | Realistic momo photography, dark editorial composition | Subtle scroll zoom or depth; optional WebGL texture plane | Responsive photo with headline and menu CTA |
| The Kitchen | Selected Nepali food photographs | Menu selection and gentle photo crossfade | Accessible dish list, images, descriptions and ordering controls |
| The Craft | Chilly Oil jar photography and optional SVG ingredient accents | Accessible ingredient details and restrained scroll reveal | Ingredient list, story and Add to Bag button |
| The Journey | Delivery and pickup editorial block; optional packaging photograph or SVG route | Simple reveal | Service description, proposed locations and ordering CTA |

An optional non-blocking loading treatment and culinary marquee may support the hero; neither may delay menu access. Use photographic parallax/crossfades for visual sections, short SVG or CSS animations for how-it-works and FAQ, and ordinary HTML for utility and trust content. Reviews, offers and packaging should not introduce unnecessary WebGL scenes.

## 4. Architecture baseline

Start with a single Vite React application, strict TypeScript, Three.js with React Three Fiber and Drei, GSAP/ScrollTrigger, Lenis, Zustand, Zod, CSS Modules and CSS variables, Vitest/Testing Library, Playwright and ESLint. Use pnpm with a committed lockfile.

The [P0 compatibility review](docs/architecture/dependency-baseline.md) proposes exact pins and identifies P1 checks. Installation and lockfile changes belong to authorized P1 work.

```text
src/
├── app/
├── config/
├── features/
│   ├── navigation/
│   ├── hero/
│   ├── featured-products/
│   ├── how-it-works/
│   ├── menu/
│   ├── cart/
│   ├── checkout/
│   ├── kitchen/
│   ├── pantry/
│   ├── promotions/
│   ├── reviews/
│   ├── packaging/
│   ├── delivery/
│   ├── faq/
│   ├── contact/
│   └── footer/
├── experience/
│   ├── engine/
│   ├── camera/
│   ├── image-planes/
│   ├── textures/
│   ├── photography/
│   ├── scenes/
│   ├── svg/
│   ├── materials/
│   ├── shaders/
│   ├── parallax/
│   ├── loaders/
│   ├── transitions/
│   └── performance/
├── motion/
├── shared/
├── infrastructure/
└── styles/
```

These are intended responsibility areas, not a mandate to generate empty folders. Layers and packages should exist only when their implementation needs justify them. See AGENTS.md for dependency rules.

### Key integration contracts to define during P0/P1

| Contract | Intended responsibility |
|---|---|
| Catalog source | Provide typed catalog and category data, local implementation first; featured IDs and pantry reference it through public APIs |
| Trust content | Feature-owned validated data with verification and publication eligibility |
| Ordering actions | Consistent menu and bag navigation, variant selection and public cart commands across all ordering surfaces |
| Cart persistence | Read, write and clear versioned cart records, handle unavailable storage |
| Experience scene descriptor | Typed scene configuration, visual inputs, readiness and transitions |
| Product visual mapping | Connect product IDs to neutral photo descriptors without coupling the renderer to cart data |
| Asset manifest | Typed image IDs, responsive sources, dimensions, focal points, alt text, provenance and fallback |
| Public business config | Supply verified values or explicit placeholders for contact, hours and service options |

Define contracts at the narrowest boundary necessary. Future ordering, delivery, payment or CMS adapters may be documented as extension points but should not be implemented without need.

## 5. Milestone sequence and acceptance gates

Statuses: **Not started**, **In progress**, **Ready for review**, **Accepted**, **Blocked**. Every phase begins as Not started until actual work is recorded. A completed subtask does not imply owner acceptance.

### P0: Audit, requirements and architecture

**Status:** Ready for review. See the [P0 review index](docs/architecture/architecture-overview.md) and [audit evidence](progress.md). G0 awaits explicit approval.

1. Audit repository state, instructions, dependencies and any existing implementations.
2. Determine how the new immersive project relates to the previous static prototype.
3. Preserve existing work and establish an authorized repository/branch strategy.
4. Review package compatibility using official documentation.
5. Produce the required P0 documentation listed in section 7.
6. Confirm creative concept, conversion storyboard, signature selections, photo availability, content verification matrix, initial performance budgets and fallback approach.
7. Define feature boundaries, reusable responsibilities, critical contracts and test strategy.
8. Create progress.md with evidence-based status.
9. Present decisions and outstanding risks to the owner.

**Acceptance criteria:** HB-PROD-01 through HB-PROD-05, HB-CONV-01 through HB-CONV-08, HB-ARCH-01 and HB-DOC-01 are specified and traceable; the architecture, exact menu, scope, creative direction, budgets and staged approach are documented.

**Gate G0:** Owner review required. Stop before production application implementation. Ask for explicit approval of the architecture, creative direction, scope and technical baseline. If a standalone prototype/spike is needed to validate feasibility, obtain approval for its limited scope and avoid modifying production code.

### P1: Application foundation

**Status:** Not started.

- Establish Vite, React and strict TypeScript.
- Pin compatible tools and pnpm lockfile.
- Set up ESLint, import boundaries, cycle detection and test runners.
- Establish application composition, theme tokens, provider responsibilities and typed public configuration.
- Create minimal necessary modules, fixtures and documentation.
- Implement error boundaries and base accessibility infrastructure.

**Acceptance criteria:** App runs locally, production build works, strict typecheck and lint pass, starter tests execute, README commands match package.json, no unnecessary folders or packages.

**Gate G1:** Internal verification. Move only after evidence is recorded.

### P2: Accessible storefront and reusable UI

**Status:** Not started.

- Develop design tokens and justified reusable primitives.
- Build responsive page shell, header, photographic hero, signature dishes, how-it-works, full menu layout, kitchen, pantry, conditional offer/review, packaging, delivery, FAQ, final CTA and footer. Use development fixtures until verified content is available.
- Implement the mobile sticky ordering bar layout, safe-area clearance and accessible FAQ; wire common ordering actions fully in P5.
- Establish local asset manifest; use supplied concept images or verify appropriate photos from [Unsplash Nepali food search](https://unsplash.com/s/photos/nepali-food). Verify image-level rights and provenance. Prepare responsive AVIF/WebP crops and accessible alternative text.
- Implement smooth scrolling with Lenis and coordinated GSAP/ScrollTrigger, with native and reduced-motion behavior preserved.
- Establish loading, empty and error states.
- Ensure semantic content and navigation without WebGL.
- Validate a second theme fixture to demonstrate brand-neutral primitives.

**Acceptance criteria:** HB-ARCH-02, HB-A11Y-01, HB-A11Y-02 and HB-RESP-01. Visual review of desktop and mobile layouts, keyboard navigation, consistent spacing/type, CTA/accessibility review, hidden unapproved content and no unintended overflow. No 3D dependency for basic browsing.

**Gate G2:** Visual and architectural readiness review. Record any required design changes before implementing WebGL enhancements.

### P3: Reusable WebGL image-rendering foundation

**Status:** Not started.

- Retain Three.js, React Three Fiber and Drei; build a small lazy-loaded canvas lifecycle.
- Implement reusable textured image planes, camera framing, texture loading, aspect-ratio handling and optional simple shader effects.
- Establish typed visual descriptors and neutral inputs shared with the HTML fallback.
- Implement performance monitoring, quality tiers and context-loss fallback.
- Connect to the existing coordinated scroll/motion runtime.
- Demonstrate a focused photographic hero or dish preview with controlled motion; avoid a general-purpose engine.

**Acceptance criteria:** HB-3D-01, HB-3D-02, HB-3D-05, HB-ARCH-03, HB-ARCH-04 and HB-PERF-01. Scene registration works; fallback retains content; resource cleanup and quality settings are verified. No renderer dependency on cart or pricing.

**Gate G3:** Rendering foundation verified before expanding image effects.

### P4: Photography-led creative experience

**Status:** Not started.

- Refine the photographic hero, smooth scroll pacing and section reveals.
- Use real food photos for The Steam and The Kitchen, with subtle parallax and crossfades.
- Connect dish selection to the reusable photo showcase.
- Build The Craft from Chilly Oil photography and accessible ingredient details. Refine the kitchen/packaging evidence blocks with verified imagery only; maintain clearly labeled fixtures or conditional visibility.
- Build The Journey as a clear delivery/pickup block. Optional SVG accents may enhance the composition.
- Add restrained marquee, micro-interactions and fine-pointer cursor enhancement only if useful.
- Defer complex shader transitions, advanced particles, multi-scene cinematics and all procedural food modeling until separately approved.

**Acceptance criteria:** HB-PROD-02, HB-3D-01 through HB-3D-06, HB-MOT-01 and HB-MOT-02. A cohesive conversion-led page with realistic photography, smooth scrolling and focused WebGL image rendering across appropriate visual sections. No fabricated commercial information. Core navigation remains usable independently.

**Gate G4:** Review creative quality and mobile rendering; address visual or technical blockers before declaring this phase complete.

### P5: Menu, cart and checkout preview

**Status:** Not started.

- Define typed catalog source with all 13 products and supplied prices.
- Implement categories, filtering, details, verified spice/dietary indicators, variant selection and accessible Add to Bag controls. Connect featured products, pantry, full menu and mobile ordering actions to the same catalog and cart APIs.
- Implement pure cart operations, integer-cent totals and quantity bounds.
- Add replaceable local persistence with validation and versioning.
- Build accessible drawer, live count, empty state and checkout review.
- Keep delivery/pickup previews distinct and non-transactional.
- Integrate product selection with scenes via public contracts.
- Add unit, component and end-to-end coverage.

**Acceptance criteria:** All HB-MENU, HB-CART, HB-CHECKOUT and relevant HB-DEL requirements pass. Exact 13 products and prices, shared featured/pantry/cart behavior, correct Dry/Wet separation in every entry path, persistence recovery, calculation examples, removal and both fulfillment choices verified. Ordering works without WebGL. No live submission or payment.

**Gate G5:** Functional journey verified; no critical cart defects or deceptive confirmations.

### P6: Integration and resilience

**Status:** Not started.

- Integrate responsive interaction, scene navigation and ordering without coupling business logic to the renderer.
- Finalize delivery and contact placeholders. Validate the trust-content publication matrix, approved/disabled optional offers and reviews, FAQ answers and packaging claims. Document local funnel event definitions without adding external analytics.
- Add graceful loading, fallback, error and empty states.
- Review dependency directions and identify duplication.
- Remove unused code, unnecessary abstractions and assets.
- Verify theme change and catalog addition scenarios.
- Complete documentation for integration boundaries and asset replacement.

**Acceptance criteria:** HB-ARCH-01 through HB-ARCH-06, HB-RESP-01, HB-SEC-01 and all product and HB-CONV requirements remain satisfied. An added test product, alternate theme and static fallback do not require changes to generic infrastructure.

**Gate G6:** Integrated application ready for release testing.

### P7: Quality, accessibility and performance verification

**Status:** Not started.

- Run all required verification scripts.
- Test viewport sizes, representative browsers, keyboard and reduced motion.
- Exercise CTA-to-menu, signature Add to Bag, variant selection, mobile sticky bar, FAQ and order review journeys; verify unapproved claims, ratings, offers and reviews are not displayed. Review local journey completion and record gaps; do not report conversion rates or uplift.
- Verify WebGL failure path and context handling.
- Review production bundle, frame timing, geometry, draw calls, textures and lifecycle.
- Measure web performance with documented test settings.
- Inspect the site visually at representative viewport sizes.
- Resolve critical defects and unintended visual overflow.

**Acceptance criteria:** HB-A11Y-01, HB-A11Y-02, HB-RESP-01, HB-PERF-01, HB-PERF-02, HB-SEC-01, HB-CONV-01 through HB-CONV-08 and HB-QA-01. All required checks pass or the owner explicitly accepts a documented noncritical limitation. Never accept core ordering, accessibility or security failures as a cosmetic trade-off.

**Gate G7:** Release candidate review with test and performance evidence. A failed gate returns work to the owning phase.

### P8: Documentation and handover

**Status:** Not started.

- Verify all documentation is accurate, links resolve and commands match the project.
- Document component, scene and asset replacement procedures.
- Provide local run, build, testing and deployment instructions.
- Record known limitations, pending business information and future integration requirements.
- Produce final creative and engineering review.
- Update PLAN.md and progress.md to reflect actual completion.

**Acceptance criteria:** HB-DOC-01 and all completed requirement evidence are traceable. Repository can be installed and run using documented commands. The owner understands all pending commercial launch requirements.

**Gate G8:** Owner release approval. A private or public deployment, real order integration or commercial launch requires separate authorization. Completion of this prototype does not authorize payment processing or actual order acceptance.

## 6. Quality and performance baseline

### Proposed budgets and measurement targets

The following are proposed engineering budgets, not measured results. Confirm or adjust them in P0 based on the test hardware and scene design.

| Metric | Proposed target |
|---|---:|
| Desktop rendering on capable hardware | 60 FPS |
| Mobile rendering on supported devices | Stable 30 FPS or better |
| Lighthouse mobile performance | ≥90 where practical |
| Largest Contentful Paint | ≤2.5 seconds |
| Cumulative Layout Shift | <0.1 |
| Interaction to Next Paint | ≤200 milliseconds |
| Initial compressed JavaScript | ≤250 KiB before lazy WebGL/motion extras where practical |
| First enhanced photographic composition compressed assets | ≤1.5 MiB |
| Visible triangles, standard desktop tier | ≤10,000 (image-plane baseline) |
| Draw calls, standard desktop tier | ≤20 (image-plane baseline) |
| Initial hero photo transfer, responsive variant | ≤400 KiB proposed |
| Typical menu photo transfer, responsive variant | ≤200 KiB proposed |
| Device pixel ratio cap, desktop/mobile | 1.5 / 1.25, adaptive |

Measure production builds rather than development-only behavior. Report actual frame-time distributions, loading conditions and bundle sizes, not unsupported claims. Lighthouse cannot alone establish field INP; document whether interaction responsiveness is laboratory or field data.

Initial budgets are targets. If exceeded, identify the reason, mitigation and user-visible impact. Seek owner approval for material exceptions rather than silently relaxing budgets or disabling required functionality.

### Responsive and browser matrix

- Viewports: 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels.
- Browser automation: Chromium, Firefox and WebKit where available and applicable.
- Real device or representative mobile browser review where possible.
- Desktop fine-pointer, touch and keyboard navigation.
- Reduced-motion enabled and disabled.
- WebGL available, unavailable and failure/recovery.
- Storage available, unavailable and corrupted.
- Loading and static fallback states.

Record untested real devices or browsers as unverified. Emulation is not a substitute for all physical-device performance testing.

### Required scripts and commands

Once P1 scaffolds scripts, run from the project root:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
```

Add an architecture cycle check to lint or a documented dedicated script. Capture relevant tests after each slice and run the complete verification set at G7. Include manual visual, accessibility and performance review alongside automated checks.

No skipped, blocked or unexecuted check may be reported as passing.

## 7. Required documentation

The [P0 review index](docs/architecture/architecture-overview.md) links the delivered planning package. Later documents are created with their implementation slices. Keep requirements and decisions in their owning documents.

| Stage | Required documents |
|---|---|
| P0, before implementation | progress.md; docs/product/business-requirements.md; docs/product/non-functional-requirements.md; docs/product/user-journeys.md (conversion journey); docs/product/content-verification.md; docs/architecture/architecture-overview.md; docs/architecture/project-structure.md; docs/architecture/module-boundaries.md; docs/architecture/modularity-and-reusability.md; docs/design/creative-direction.md; docs/design/design-system.md; docs/experience/webgl-architecture.md; docs/experience/scene-storyboard.md; docs/quality/testing-strategy.md; docs/quality/performance-budgets.md |
| P1–P4, as implemented | Architecture decisions under docs/architecture/decisions/; docs/design/design-tokens.md; docs/design/component-guidelines.md; docs/experience/scene-development.md; docs/experience/photographic-assets.md; docs/experience/motion-system.md; docs/experience/image-rendering.md; docs/experience/fallback-strategy.md |
| P5–P6, as implemented | docs/architecture/state-management.md; docs/architecture/data-flow.md; docs/engineering/configuration.md; docs/engineering/integration-contracts.md; docs/engineering/security-and-privacy.md; docs/engineering/error-handling.md; docs/experience/asset-strategy.md |
| P7–P8, before release | docs/design/accessibility.md; docs/design/responsive-design.md; docs/experience/asset-licenses.md; docs/quality/browser-compatibility.md; docs/quality/acceptance-criteria.md; docs/quality/release-checklist.md; docs/operations/deployment.md; docs/operations/troubleshooting.md; CHANGELOG.md |

READMEs and AGENTS.md files at deeper locations should be added only where a module needs specific instructions.

P0 documents expand the baseline below and link to requirement IDs rather than duplicating the menu or the permanent rules. Maintain one authoritative source for each requirement, decision and implementation claim.

## 8. Risks and open owner decisions

| Topic | Risk or open question | Proposed handling |
|---|---|---|
| Repository | Workspace contains an earlier prototype and no Git metadata | Confirm the authoritative checkout or authorize establishing a private baseline in this workspace before P1 |
| Food realism and rights | Generic, mismatched or unlicensed imagery may misrepresent dishes | Prefer actual kitchen photography; verify sources (including Unsplash candidates), mark concepts and document replacements |
| Performance | Large textures or continuous effects may overload mobile GPUs | Responsive optimized assets, quality tiers, on-demand rendering and static fallback |
| Scope | Too much engine abstraction could delay the product | Single app, minimal interfaces, proven reuse before extraction |
| Operational details | Hours, address, contact and availability unknown | Explicit placeholders until verified |
| Menu details | Recipe, allergens, dietary suitability and spice ratings unverified | Configurable draft values, business review before launch |
| Trust content | Kitchen, hygiene, sourcing, packaging and reviews lack verified evidence | Owner verification matrix; omit unapproved claims and review sections |
| Promotions and conversion | Offer terms and real conversion data not available | Disabled offer display; prototype local journey tests only; defer redemption and analytics |
| Shipping methods | Availability and costs unknown | Local delivery/pickup review only, no real commitments |
| Brand and assets | Rights and usage need confirmation for commercial release | Original or licensed assets with attribution records |
| Future backend | EmberCloud integration is not yet designed for this prototype | Keep neutral adapter contracts and defer real implementation |
| Approval | P0 documentation not yet accepted | Require G0 review before production implementation |

## 9. Final review and handover evidence

Evaluate the creative experience against design, usability, creativity and content, using the Awwwards objective as a benchmark, not an assurance of recognition. Report actual strengths, observed limitations and concrete improvements.

Final handover must include:

1. Milestone statuses and remaining scope.
2. Source structure and architecture decisions.
3. Commands needed to install, run, test and build.
4. Evidence for every required release check.
5. Performance measurements with test conditions.
6. Accessibility and responsive review results.
7. Asset attribution and replacement instructions.
8. Unverified business details, content verification matrix, conversion journey evidence and commercial-launch blockers.
9. Known defects, accepted exceptions and next recommended phase.

## 10. Immediate next action

Review the [P0 package](docs/architecture/architecture-overview.md) and record G0 approval of the architecture, photo-first creative direction, frontend-only scope and technical baseline. Confirm the authoritative workspace or repository strategy. Once approved, begin P1. Keep package installation, production integrations and publication within their separately authorized scope.
