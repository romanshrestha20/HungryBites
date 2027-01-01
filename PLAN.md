# HUNGRY BITES | Development Plan

**Concept:** From Himalayan Fire to Nordic Nights  
**Status:** P1 and P2 accepted. P2.1 baseline stabilization is in progress. P3 has not started.

**Delivery model:** One responsive, frontend-only React and WebGL application, developed in small verified slices.  
**Authority:** This document defines the canonical product scope, requirements, milestone acceptance criteria and approval gates. [AGENTS.md](AGENTS.md) defines permanent engineering rules. [README.md](README.md) defines onboarding and overview.

## 1. Product and release objective

Deliver an original pre-launch promotional website for a Nepali cloud kitchen in Helsinki, Finland. The same application must be usable as an accessible conventional website when WebGL rendering is unavailable.

The visual narrative uses realistic food photographs, editorial composition and smooth scrolling to connect Kathmandu food, the menu preview and opening updates. The visitor journey prioritizes a clear value proposition, curated dishes, all thirteen menu items, practical pre-launch information and an early-access waitlist. Three.js, React Three Fiber and Drei stay in the stack for later restrained photographic rendering. Complex 3D food and cinematic scene pipelines are deferred. The architectural objective is a reusable design system, WebGL foundation and motion system, independent of restaurant-specific content wherever genuine reuse exists.

### Scope

| Included in this release | Out of scope |
|---|---|
| One scrolling pre-launch page, complete menu preview and prototype waitlist form | Active order bag, checkout and live commercial order submission |
| Responsive photo-led sections, subtle gradients, smooth scrolling and static WebGL fallback | Procedural 3D food models, complex environments and elaborate effects |
| Verified or clearly editorial licensed food imagery | Live email collection, payment or financial transactions |
| Thirteen supplied menu items, exact prices, categories and Chatpate variants | Accounts, customer profiles and production databases |
| How it works, story, FAQ and planned delivery/pickup information | Unverified commercial claims, fake testimonials or ratings |
| Optional approved offer display | Live coupon redemption, ratings integrations and external analytics |
| Reusable engineering foundations and retained cart domain | Premature workspace package extraction |
| Accessible light, dark and system themes | Unapproved paid assets, providers or subscriptions |

The website is a pre-launch promotion, not an ordering service. The existing cart domain and versioned persistence migration remain in the codebase for possible future activation, while all transactional controls stay out of the active interface. The waitlist form uses an adapter contract, but its current prototype adapter saves and sends nothing. No real orders, payments, reservations or email sign-ups are created. Any live service needs separate owner approval.

### Success signals

- A visitor immediately understands what the kitchen serves, where it is based and how to browse the menu.
- Every supplied product, exact price and Chatpate option appears in the menu preview.
- A first-time visitor can browse the menu, resolve common opening questions and reach the prototype waitlist without unnecessary steps.
- Trust sections publish only verified information. No invented operational claims, discounts, reviews, ratings or dietary labels.
- Conversion success is assessed through local journey tests and usability review; real conversion rate or uplift is unmeasured until an authorized live service exists.
- Verified photographs look appetizing and culturally relevant. Smooth scrolling improves presentation without hiding content or sending data.
- Brand and catalog information can change without rewriting generic foundations.
- Performance, test and accessibility results are documented against explicit targets.

## 2. Canonical requirements

### Product and experience requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| HB-PROD-01 | Single-page pre-launch promotional website for a Helsinki Nepali cloud kitchen | Brand, cuisine, location and opening-soon status visible |
| HB-PROD-02 | Modern Kathmandu identity with bright and dark themes and restrained gradients | Reviewed responsive hero, narrative and semantic tokens |
| HB-PROD-03 | Essential navigation, menu preview and waitlist access independent of scroll sequence | Direct menu link and persistent accessible mobile waitlist CTA |
| HB-PROD-04 | Unknown operational information visibly configurable or labeled as placeholder | No unverified opening hours, address, availability, ratings or social profile presented as fact |
| HB-PROD-05 | Clearly distinguish cultural showcases from the orderable catalog | Non-catalog dishes have no invented price or Add to Bag action |
| HB-CONV-01 | Primary Join the Waitlist and secondary Explore Menu in the hero; persistent mobile waitlist CTA | Both destinations work before optional motion and with reduced motion |
| HB-CONV-02 | Four editorial signature dishes sourced by ID from the canonical catalog | Names and prices match the menu; links lead to the matching menu entry |
| HB-CONV-03 | Clear three-step preview of choosing, preparation and delivery or collection | Unconfirmed operational details are identified; users can browse the menu |
| HB-CONV-04 | Trust-focused brand story; omit unsupported kitchen and packaging claims | Verified source/approval required; stock and concept images never used as operational proof |
| HB-CONV-05 | Optional launch offer, genuine reviews and rating display | Missing/unapproved content omitted; valid fixtures demonstrate approved states; no redemption, ratings sync or invented social proof |
| HB-CONV-06 | Accessible FAQ with dietary/allergen, delivery fee/minimum, scheduling/group ordering and service questions | Keyboard-accessible disclosures; unverified answers explicitly identified or withheld |
| HB-CONV-07 | Responsive sticky mobile waitlist CTA | No obstruction of content, focused controls or viewport safe areas; desktop and mobile journey tests |
| HB-CONV-08 | Privacy-conscious waitlist prototype | Native email validation only; no local persistence, network transmission, success claim or analytics |
| HB-3D-01 | Retain Three.js, React Three Fiber and Drei; creatively render real food photographs in a focused WebGL composition | At least one working texture-based hero or menu enhancement, with HTML fallback |
| HB-3D-02 | Reusable visual runtime for image planes and transitions | Minimal canvas lifecycle, reusable visual descriptors and no unnecessary remounts |
| HB-3D-03 | Subtle scroll/pointer response and selected dish interaction | Smooth photographic movement; keyboard and touch alternatives for selection |
| HB-3D-04 | Photography-first visuals and reusable SVG accents where useful, no procedural food models | Relevant photo assets, consistent crops, image mapping, documented provenance and visual review |
| HB-3D-05 | Accessible static alternative to WebGL scenes | Forced initialization failure and reduced-motion flows preserve navigation and menu browsing |
| HB-3D-06 | Non-blocking, actual-readiness loading | HTML and hero image appear independently of WebGL; no forced waiting |
| HB-MOT-01 | Coordinated GSAP, ScrollTrigger, Lenis and rendering behavior | No competing loops or broken scroll; cleanup verified |
| HB-MOT-02 | Subtle custom cursor and purposeful micro-interactions | Fine pointer only; native focus and touch remain usable |

### Canonical menu

All thirteen priced products appear in the pre-launch menu preview. Product IDs are proposed stable internal identifiers. Prices are specified by the owner and are represented as integer EUR cents in code. The source of truth for implementation prices is one typed catalog data module. The products are not currently orderable through the website.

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

Dal Bhat, Sekuwa, Thukpa, Sel Roti, Chatamari and Gulab Jamun may appear as cultural content. Those dishes are not currently priced or orderable. Do not invent prices, ingredients, allergen details or actual portion compositions. Dish descriptions, spice intensities and concept images require business verification before commercial use.

Proposed delivery zones: Kallio, Punavuori, Kamppi, Töölö, Pasila and Myyrmäki. Do not imply confirmed delivery coverage, live routes or operational availability.

### Ordering requirements

| ID | Requirement | Acceptance evidence |
|---|---|---|
| HB-MENU-01 | Display all 13 supplied items, names and exact prices as a preview | Catalog assertion and UI test |
| HB-MENU-02 | All and category filters with accessible item selection | Filter results, selected-row synchronization, signature-to-filter synchronization and keyboard selection tests |
| HB-MENU-03 | Show Dry and Wet Chatpate options at €4.50 each | Both options are visible without active order controls |
| HB-MENU-04 | Catalog data is independent of reusable menu presentation | Catalog row maps to the existing shared source of truth |
| HB-CART-01 | Preserve existing add, remove and quantity domain behavior for future activation | Pure domain tests; controls are absent from the pre-launch page |
| HB-CART-02 | Preserve distinct product/variant identity; identical selections may merge | Existing migration and domain tests keep Dry/Wet separate |
| HB-CART-03 | Preserve versioned local cart persistence with safe recovery | Existing migration tests; page leaves saved data untouched |
| HB-CART-04 | EUR integer-cent calculations and valid quantity bounds | Money tests, invalid quantities rejected |
| HB-CART-05 | Preserve accessible drawer implementation for future activation | Existing component tests; drawer is not mounted in the pre-launch page |
| HB-CHECKOUT-01 | Preserve local delivery/pickup review code for future activation | Existing component and unit tests; checkout is not mounted in the pre-launch page |
| HB-CHECKOUT-02 | Never submit a real order/payment or collect unnecessary customer data | No active order/payment network requests or transactional controls |
| HB-DEL-01 | Planned delivery zones and configurable hours, pickup address, contact and links | Planned/unconfirmed details clearly labeled; safe links only |
| HB-DEL-02 | Business information selected through configuration | Change approved test setting without modifying shared UI |

A prototype default quantity cap of 99 per unique cart line is implemented. The dormant cart rejects invalid quantities and invalid product/variant combinations; removal deletes the line. Never silently trust stale prices from stored cart records.

Example acceptance calculation: two Wet Chatpate (€9.00), one Dry Chatpate (€4.50) and one Chicken Momo (€7.00) produce €20.50. Removing Dry reduces the total to €16.00. Preview totals exclude unresolved delivery fees and taxes beyond the supplied product price. The real backend, if implemented later, must validate totals and operational rules.

### Architectural and quality requirements

Apply the [permanent design quality standard](docs/design-quality-standard.md) to each affected UI slice and its review evidence. This complements existing acceptance criteria without authorizing P3 or changing milestone scope.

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

The current creative theme is Modern Kathmandu 2.0. The earlier From Himalayan Fire to Nordic Nights direction is historical and is superseded for the pre-launch website.

| Order | Section | Purpose |
|---:|---|---|
| 1 | Opening announcement and sticky navigation | Opening-soon status, section links and theme choice |
| 2 | Hero | “Big flavours. Kathmandu soul.”, Helsinki location and Join the Waitlist / Explore Menu |
| 3 | Signature dishes | Four catalog products, exact prices, mapped photos or honest placeholders, menu links |
| 4 | How it works | Choose, prepare, deliver or collect, with unconfirmed operations disclosed |
| 5 | Full menu | All 13 products, exact prices, categories and Chatpate options |
| 6 | Our story | Kathmandu identity and clearly editorial stock photography |
| 7 | Pantry spotlight | Chilly Oil catalog price, honest photo placeholder and menu link |
| 8 | Launch offer | Hidden unless approved, evidenced and in date |
| 9 | Delivery and pickup | Planned Helsinki service information, explicitly unconfirmed |
| 10 | FAQ | Opening, service confirmation, allergens and prototype ordering status |
| 11 | Waitlist and final CTA | Validated browser-only prototype form with no email persistence or transmission |
| 12 | Footer | Brand, configured public contact links and return-to-top |

A persistent mobile waitlist CTA stays available without covering focused content. The active order bag, checkout, customer reviews and packaging/sustainability sections are hidden. Optional offers remain hidden unless approved and evidenced. The existing cart and migration stay intact for future activation. Unverified sections are omitted rather than filled with invented claims.

### Content and conversion behavior

- Feature Chicken Momo, Chicken Choila, Chatpate and White Laphing as proposed editorial selections (not claimed bestsellers). Keep product IDs and prices sourced from the canonical catalog. Use verified mapped photos or explicit placeholders. Do not publish unverified dietary, ingredient or spice claims. Signature actions jump to matching menu rows; they never add products.
- Join the Waitlist points to the prototype form. Explore Menu points to the menu. The form validates email syntax in the browser, then its default adapter reports that no email was saved or sent. No real waitlist is claimed. Do not transmit or persist entered addresses.
- Three steps: choose from the preview, preparation information to be confirmed, and planned delivery or collection with details still pending. Do not promise preparation or delivery timing.
- Our Story: use owner-approved identity copy. Editorial food or table images must be identified as stock and never imply actual kitchen/preparation evidence.
- Promotions: optional content model for approved offer, terms, dates, eligibility and CTA. Disabled by default; display-only in the initial prototype. No invented coupons, countdowns, discount math, redemption claims or misleading availability. Do not change supplied menu prices.
- Reviews: optional genuine quotes, verified rating source, date and attribution/permission where relevant; disabled by default until evidence. Do not fabricate testimonials or aggregate ratings. No third-party ratings API integration in this release.
- Reviews and packaging: omit sections while no approved review evidence or packaging facts are available.
- FAQ: concise opening, delivery/pickup, allergen and current website-scope answers. Keep ingredients and allergen data explicitly unverified; never claim an item is safe for an allergy.
- Mobile waitlist bar: safe-area-aware CTA with page clearance and keyboard behavior. Hide while an email field or theme selector has focus. Do not block a visitor's access to other content.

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

## Agent framework and coordination workflow

The project role definitions are maintained in [`.agents/skills/`](.agents/skills/); shared rules and role-selection guidance are owned by [`AGENTS.md`](AGENTS.md). Use selective activation: choose only roles needed by the slice, keep one writer per shared file/contract, and sequence dependent work with concrete handoffs. The technical lead coordinates cross-feature work but cannot change scope or accept owner gates. Follow the workflow in `AGENTS.md` for repository inspection, evidence, progress updates, and small conventional commits.

Current boundary: framework setup is documentation/tooling work. It does not authorize P3 or resolve the open menu filtering and animation issues. P3 still requires a separate explicit owner decision under Gate G2.

## 5. Milestone sequence and acceptance gates

Statuses: **Not started**, **In progress**, **Ready for review**, **Accepted**, **Blocked**. Every phase begins as Not started until actual work is recorded. A completed subtask does not imply owner acceptance.

### P0: Audit, requirements and architecture

**Status:** Conditionally accepted for P1 by the owner. See the [P0 review index](docs/architecture/architecture-overview.md) and [P1 evidence](progress.md).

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

**Status:** Accepted by owner. [Foundation decision](docs/architecture/decisions/0001-p1-foundation.md) and [verification evidence](progress.md) are recorded.

- Establish Vite, React and strict TypeScript.
- Pin compatible tools and pnpm lockfile.
- Set up ESLint, import boundaries, cycle detection and test runners.
- Establish application composition, theme tokens, provider responsibilities and typed public configuration.
- Create minimal necessary modules, fixtures and documentation.
- Implement error boundaries and base accessibility infrastructure.

**Acceptance criteria:** App runs locally, production build works, strict typecheck and lint pass, starter tests execute, README commands match package.json, no unnecessary folders or packages.

**Gate G1:** Internal verification. Move only after evidence is recorded.

### P2: Accessible pre-launch website and reusable UI

**Status:** Accepted. P2.1 is stabilizing the verified baseline on `main`; the revised direction and scope are recorded in [decision 0003](docs/architecture/decisions/0003-p2-prelaunch.md) and [progress.md](progress.md).

- Apply the approved Modern Kathmandu 2.0 palette, Bricolage Grotesque headings and DM Sans interface/body text. Support light, dark and system themes with persistent selection, flash prevention, reduced-motion handling and tested contrast.
- Build the responsive page in the storyboard order with opening-soon status, sticky navigation, photo hero, signatures, how-it-works, all 13 catalog items, story, Chilly Oil, optional approved offer, planned service details, FAQ, prototype waitlist and footer.
- Keep product names, exact prices, categories and Chatpate options sourced from the canonical catalog. Category filters keep the selected product visible; signature links restore the full list and select their matching preview entry. The Vegetarian filter includes only explicitly designated catalog IDs. Do not mount bag or checkout controls.
- Implement a validated email field with a replaceable adapter. The default prototype adapter must not persist or transmit the address and must not report successful signup.
- Show only verified/mapped photos. Use honest placeholders for unresolved dish mappings and editorial captions for stock context images. Keep preserved source originals outside the public directory and exclude them from source publication until rights review is complete.
- Retain Lenis, GSAP and ScrollTrigger for reduced-motion-aware, responsive enhancement. Keep WebGL unmounted until P3.
- Omit reviews and packaging/sustainability sections without approved evidence. Leave optional promotion disabled until approved.
- Ensure semantics, keyboard access, responsive layout and an accessible static experience independent of WebGL.

**Acceptance criteria:** HB-ARCH-02, HB-A11Y-01, HB-A11Y-02, HB-RESP-01, HB-MENU-01 through HB-MENU-04 and HB-CONV-01 through HB-CONV-08. Verify both themes, menu accuracy, waitlist behavior, keyboard navigation, desktop/mobile layouts, no unintended overflow and no real email transmission. Retain the cart migration and confirm pre-existing saved data is untouched by this page.

**Gate G2:** P2 was accepted by the owner. P3 is not authorized by P2 completion and requires a separate owner decision.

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

**Status:** Deferred. The P2 pre-launch website hides transactional controls. Re-enabling them requires separate owner authorization and updated product/legal content review.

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
| P0, before implementation | progress.md; docs/product/business-requirements.md; docs/product/non-functional-requirements.md; docs/product/user-journeys.md; docs/product/content-verification.md; docs/architecture/architecture-overview.md; docs/architecture/project-structure.md; docs/architecture/module-boundaries.md; docs/architecture/modularity-and-reusability.md; docs/design/creative-direction.md; docs/design/design-system.md; docs/experience/webgl-architecture.md; docs/experience/scene-storyboard.md; docs/quality/testing-strategy.md; docs/quality/performance-budgets.md |
| P1–P4, as implemented | Architecture decisions under docs/architecture/decisions/; docs/design/design-tokens.md; docs/experience/photographic-assets.md; docs/experience/scene-storyboard.md; docs/experience/webgl-architecture.md; docs/quality/testing-strategy.md; docs/testing.md |
| P5–P6, as implemented | docs/architecture/state-management.md; docs/architecture/data-flow.md; docs/engineering/configuration.md; docs/engineering/integration-contracts.md; docs/engineering/security-and-privacy.md; docs/engineering/error-handling.md; docs/experience/asset-strategy.md |
| P7–P8, before release | docs/design/accessibility.md; docs/design/responsive-design.md; docs/experience/asset-licenses.md; docs/quality/browser-compatibility.md; docs/quality/acceptance-criteria.md; docs/quality/release-checklist.md; docs/operations/deployment.md; docs/operations/troubleshooting.md; CHANGELOG.md |

Earlier procedural-prototype notes are retained under `docs/archive/earlier-prototype/` for historical reference and are not active specifications. READMEs and AGENTS.md files at deeper locations should be added only where a module needs specific instructions.

P0 documents expand the baseline below and link to requirement IDs rather than duplicating the menu or the permanent rules. Maintain one authoritative source for each requirement, decision and implementation claim.

## 8. Risks and open owner decisions

| Topic | Risk or open question | Proposed handling |
|---|---|---|
| Repository | Existing Git metadata has one bootstrap commit; P1 and an earlier storefront are present together as uncommitted changes | Preserve changes. Do not call the combined tree a P1-only baseline. Verify exact source boundary and remote access before any publication |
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
| Approval | P1 accepted and revised P2 ready for owner review | Review G2 before any P3 WebGL work; P3 requires explicit owner authorization |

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

Complete the P2.1 baseline stabilization, record local verification and commit the P2 baseline on `main`. Remote publication requires a normal fast-forward update only; do not force-push. Keep P3 stopped until the owner explicitly authorizes it.
