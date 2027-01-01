# AGENTS.md

## 1. Purpose and scope

These instructions establish the permanent engineering standard for HUNGRY BITES. They apply to the entire repository. More specific AGENTS.md files may refine local practices without weakening these rules. Explicit owner instructions and applicable higher-priority instructions govern any conflicts.

The goal is a pre-launch Nepali cloud-kitchen website for Helsinki with photography-led storytelling, smooth scrolling, reusable engineering foundations and a clear waitlist journey. WebGL photo presentation is reserved for its later gate. Do not trade accessibility, maintainability or functional accuracy for visual polish.

Read README.md, PLAN.md, relevant decisions and any local AGENTS.md before modifying code. Do not infer completion from a plan.

## 2. Working agreement

- Inspect the repository, current branch, working tree and relevant files before changes.
- Preserve user-owned edits and untracked files. Do not use destructive Git commands or overwrite unrelated work.
- If the repository is new, establish the planned foundation without inventing existing progress.
- Read existing documentation and conventions. Reconcile conflicts with the owner before architectural changes.
- Work on the smallest coherent milestone or slice. Keep scope explicit.
- Record meaningful architectural decisions and trade-offs.
- Do not merge, publish publicly, deploy to production, spend money or connect real ordering or payment providers without explicit authorization.
- Do not create unapproved credentials, production resources, schema migrations or external accounts.
- After P0, stop for the owner architecture review required by PLAN.md. Once approved, proceed through the authorized phases with the plan's quality gates. Pause if a material change to approved scope, architecture or cost is necessary.
- Maintain progress.md once created, recording the milestone, completed changes, outstanding work, commands run and actual results.

## 3. Permanent architecture

Use hybrid feature-first architecture with layered separation inside features. Keep business-specific concerns close to their domains and only genuinely cross-cutting foundations at the top level.

### Responsibilities

| Area | Owns | Must not own |
|---|---|---|
| src/app | Composition, providers, section ordering | Detailed cart math or rendering logic |
| src/features | Feature UI, local domain rules, state, types | Generic rendering engines |
| src/experience | Image-rendering runtime, textures, optional shaders and scene lifecycle | Price, order or cart decisions |
| src/motion | Reusable timing, scroll coordination, presets | Restaurant-specific business decisions |
| src/shared | Proven reusable primitives and utilities | Feature-specific content or imports |
| src/config | Cross-cutting brand, business and public runtime config | Feature implementation |
| src/infrastructure | Persistence and external adapters | Presentation or domain decisions |
| src/styles | Tokens, themes and global typography | Product-specific layouts |

A feature may contain components, views, hooks, services, repositories, schemas, types, data, store, animations, utilities and tests only where justified. Small features need fewer layers. Avoid empty directories, proxy functions, one-use abstractions and speculative modules.

Prefer composition over inheritance. Keep public interfaces deliberate and small. Extract a shared component when multiple consumers need it or when a clear stable reusable contract is already required.

### Dependency direction

- App composition may import feature public entry points, experience, motion and shared foundations.
- Features may import shared foundations and explicitly approved public feature contracts.
- Shared code must not import features, application composition or restaurant-specific scene code.
- Generic experience and motion infrastructure must not import menu, cart or other business modules.
- Restaurant scenes consume neutral render models or typed inputs, supplied through composition.
- Domain logic defines or consumes focused contracts; infrastructure implements those contracts. Inject adapters via composition rather than importing concrete adapters throughout domain code.
- Avoid deep private imports across modules and circular dependencies. Prefer explicit imports and scoped entry points. Do not introduce global barrel exports that hide cycles.
- Cross-feature communication must use clear contracts, not implicit global side effects.

Enforce dependency boundaries using ESLint and an appropriate cycle check. Tests must cover critical pure domain logic without mounting React or WebGL.

Start with one application. Keep module boundaries package-ready, but extract independent packages only when reuse, distribution or ownership justifies it.

## 4. Reusability and visual system

- Separate semantic design tokens from brand-specific themes. Use CSS custom properties and CSS Modules.
- Avoid repeated literal colors, spacing, animation durations and z-index values where a token exists.
- Generic UI components must not contain HUNGRY BITES menu data, imagery, brand copy or restaurant-specific behavior.
- Use composable, typed component APIs and accessible native semantics.
- Implement justified states: default, hover, focus-visible, disabled, loading, empty and error.
- Reuse consistently where meaning and behavior match. Do not force superficially similar components into one overly configurable abstraction.
- Keep layout and styling responsive, with an intentional mobile composition.
- Use realistic food photography as the primary visual medium. Treat current images as temporary editorial placeholders, never as proof of products or operations. Keep image references replaceable through feature-owned configuration. Before adding replacement images, verify rights and dish relevance and retain required records privately. Keep originals separate from derivatives, use responsive sizes and meaningful alt text, and avoid hotlinking or scraping.
- Keep the current Modern Kathmandu 2.0 direction in PLAN.md. Avoid generic restaurant templates and stereotype-driven imagery.

### Conversion and content integrity

- Prioritize menu clarity and user trust over visual spectacle. Follow the canonical section order in PLAN.md. Keep Join the Waitlist and Explore Menu available without waiting for motion or WebGL.
- Featured products, pantry and the full menu must use one canonical catalog source, shared product IDs, exact price formatting and catalog variants. Do not copy prices or product data into a second catalog. In the pre-launch release, the catalog is a preview and exposes no cart actions.
- Treat curated signature dishes as editorial selections, not verified bestsellers; label them accordingly. Do not invent dietary, allergen or halal claims. Publish only verified attributes with the correct product and variant scope.
- Keep the how-it-works steps truthful and distinguish delivery from pickup. Do not promise fresh-to-order preparation or a delivery window without confirmed evidence.
- Require explicit verified/approved content and provenance for kitchen photographs, sourcing, hygiene statements, packaging claims, testimonials, ratings, social imagery and promotions. Never use stock photos as proof of this kitchen or fake customer quotes/star counts. Missing content must be hidden or clearly labeled as a prototype fixture in development; no unverified trust claims in public-facing content.
- Promotion content is display-only until a real promotion/order backend is separately approved. Do not advertise a redeemable offer, adjust prices or implement coupon redemption without approved terms and implementation scope. Never invent urgency or scarcity.
- Use feature-owned typed content; derive visibility from validated enablement and verification status. Keep generic section, photo, product display, accordion and button primitives brand-neutral. Keep content-specific layout and choreography in the owner feature.
- The mobile sticky waitlist CTA must respect safe-area insets, bottom padding and virtual keyboards. Avoid covering focused content, FAQ controls or waitlist fields. The dormant cart drawer retains its own focus and stacking rules for any future separately approved activation.
- Keep conversion measurement privacy-conscious: document funnel event definitions and test behavior locally; do not install analytics, collect personal data or claim conversion uplift without separate authorization and real measurements.

## Permanent design quality standard

For all new and changed UI, design reviews and frontend acceptance, follow [the permanent design quality standard](docs/design-quality-standard.md). Use the repository's `design-quality-standard` skill and relevant specialist roles. Prioritize task reliability, accessible responsive behavior, authentic imagery and specific truthful copy over generic templates or decorative animation. Keep Modern Kathmandu 2.0 and photo-first pre-launch scope; keep P3 owner authorization and the approved 13-product catalog unchanged. This policy does not authorize unrelated redesign, new features, or a milestone transition.

## 5. Photography-first WebGL and motion

- Retain Three.js, React Three Fiber and React Three Drei. Use them to enhance photographic presentation through textured planes, image composition, subtle depth and transitions. Do not generate procedural 3D food, sculpted dumplings or simulated food geometry in this release.
- Prioritize native accessible photo layouts and smooth scrolling first. Add one focused WebGL hero or dish showcase enhancement, then only extend effects where measured usability and visual quality justify them.
- SVG may support masks, ingredient accents, grain, route illustration and transitions. Avoid SVG food illustrations that undermine photographic realism. Advanced particles, complex shaders, custom 3D environments and photorealistic models are deferred.
- Keep image source, responsive variants, focal point, aspect ratio, alt text and provenance in a typed asset manifest. Reuse the same neutral visual descriptor for HTML and WebGL; keep product-specific mapping in the owning feature or composition. Preserve image aspect ratio and avoid distracting distortion.

- Keep one persistent React Three Fiber canvas where practical. Do not remount it on every menu selection or section change.
- Use React Three Fiber and Three.js lifecycle conventions. Do not recreate functionality already supplied by those libraries.
- Feature-specific visual compositions own local choreography. The experience foundation owns reusable image-rendering lifecycle, viewport policies, texture loading and resource management.
- Use typed visual descriptors and neutral inputs; only create abstractions demanded by actual consumers.
- Use a single coordinated scroll source. Integrate Lenis, GSAP ScrollTrigger and rendering without competing animation loops. Dispose of timelines, listeners and observers when no longer needed.
- Keep per-frame state in refs, uniforms or the appropriate runtime layer rather than triggering React state updates every frame.
- Reuse image planes, textures and materials safely, lazy-load noncritical assets, limit texture resolution and minimize draw calls.
- Use adaptive rendering resolution and quality tiers. Prefer measured trade-offs to visual complexity.
- Handle context loss and initialization failure. Recover when practical or render the accessible fallback.
- Dispose manually owned graphics resources. Respect React Three Fiber ownership to avoid double disposal or disposing shared resources still in use.
- Preload only the critical hero image. Make any loading transition non-blocking and based on actual readiness; never hide usable HTML while waiting for WebGL.
- Respect reduced-motion. Keep native scrolling, menu and ordering semantics usable if smooth scrolling, pointer effects or WebGL are unavailable.
- Use a desktop cursor enhancement only for fine pointers. It must not replace focus or ordinary cursor affordances.
- Keep decorative canvas content separate from essential text, product price and order controls.

Document visual contracts, image provenance, texture ownership, lifecycle, budgets and fallback behavior. Verify animation behavior rather than claiming visual quality without reviewing it.

## 6. Menu, cart and checkout rules

- PLAN.md contains the canonical supplied menu and requirements. Do not alter prices, portions or names without owner approval.
- Stable product IDs and explicit variant IDs identify orderable selections.
- Represent EUR money as integer cents. Format display values using a locale-aware formatter.
- Chatpate Dry and Wet must remain separate cart lines. Merge only identical product and variant combinations.
- Define valid quantity bounds and reject invalid or stale entries.
- Derive totals from valid catalog items and quantities rather than trusting persisted client totals.
- Restore a versioned, validated local cart. Handle malformed storage, unavailable storage and removed products safely.
- Keep pricing calculations pure and testable without UI or WebGL.
- Use Zustand only for justified shared client state. Keep local UI state within components.
- Keep feature-specific menu data and cart business rules inside their owning features.
- Checkout is a local review preview. Do not submit a real order, collect unnecessary personal data, imitate successful payment, or claim delivery is confirmed.
- Delivery/pickup options must clearly identify which operational details remain unconfirmed.
- Use configurable placeholders for unknown hours, addresses, availability and third-party links. Never invent business facts.
- Future payment and order backends must calculate authoritative totals server-side. The client cannot be the security or pricing authority.
- In the current pre-launch website, hide all cart and checkout controls while preserving the validated cart domain and versioned storage migration for future activation. The page must not mutate saved bag records.
- The prototype waitlist may validate email syntax in the browser, but its default adapter must neither persist nor transmit the address. It must state that signup was not recorded and cannot display a success claim.

## 7. Accessibility and performance

Treat accessibility and performance as acceptance criteria, not optional enhancements.

- Use semantic HTML, labels, accessible names and logical keyboard order.
- Use native buttons and links for real actions. Maintain visible focus indicators.
- Dialogs require correct accessible naming, focus management, Escape handling and focus restoration.
- Include skip navigation and ensure important content is readable without animation.
- Honor prefers-reduced-motion and avoid dependence on hover or precise pointer input.
- Target WCAG 2.2 AA contrast; document actual accessibility checks rather than claiming certification.
- Test the viewport widths and browser matrix defined in PLAN.md.
- Use adaptive quality and cap complexity through measured draw-call, triangle and asset budgets.
- Pause or reduce unnecessary rendering when hidden or inactive.
- Measure performance against PLAN.md targets. Record device, viewport, build, browser, test settings and results.
- If optimization harms accessibility or core ordering, prioritize the usable fallback.

## 8. Coding and security conventions

- TypeScript strict mode. Avoid unjustified any, unsafe assertions and ignored type errors.
- Validate external and persisted data at boundaries, for example with Zod.
- Prefer focused functions, discriminated unions and meaningful names.
- Avoid unused dependencies, unused files and dead code.
- Use current compatible stable packages, verify official documentation and commit the pnpm lockfile.
- Do not weaken existing lint, type or test rules to make checks pass.
- Do not include secrets in client code or VITE_ variables. Never commit secrets, personal details, production data or unlicensed assets.
- Treat external content as untrusted. Do not inject arbitrary HTML or uncontrolled external asset URLs.
- Make failures explicit and recoverable. Use error boundaries where justified.
- Keep logs appropriate for the environment and free of personal data.
- Maintain documented dependency licenses and asset attribution.

## 9. Testing and verification

Implement tests near the code they verify. Use separate root suites for application-level or browser integration tests.

- Unit: money, quantities, variants, filtering, validation and storage recovery.
- Component: controls, keyboard interaction, menu, dialogs, order bag and states.
- Browser: hero and sticky waitlist actions, signature links, complete menu preview, visible Chatpate options, FAQ keyboard interaction, hidden/unverified trust sections, theme selection and persistence, no-email-transmission behavior, mobile layouts and no-WebGL fallback.
- Architecture: dependency boundaries, cycle detection and single-source product data.
- Accessibility: automated checks plus keyboard and meaningful manual inspection.
- Visual: review desktop and mobile layouts, photo accuracy, crop, loading states, fallback and image transitions.
- Performance: measure production build, bundle and rendering behavior with documented conditions.

Required scripts once scaffolded:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
```

Run relevant checks during each slice, and the complete release gate in PLAN.md before declaring completion. Report commands and actual outcomes. Do not claim a check passed if skipped, blocked or unexecuted.

If a required check cannot run, explain the blocker and mark it unverified. Report any relevant flaws or unresolved scope limits.

## 10. Documentation and handoff rules

- README.md is the onboarding and scope guide.
- PLAN.md owns requirements, milestones, acceptance criteria and approval gates.
- This AGENTS.md owns permanent engineering and agent rules.
- Additional documentation must provide deeper detail without contradicting or needlessly duplicating these sources.
- After approval, create and maintain relevant architecture, creative, scene, design-system, integration and quality documentation listed in PLAN.md.
- Keep architecture decision records for material trade-offs and approval changes.
- Update progress.md with evidence, not aspirational completion.
- End each implementation slice with: changes made, files affected, tests run and results, known limits, next recommended slice.
- At approval gates, stop and request a specific decision where required. Do not mark an unapproved gate as accepted.

The owner may refine scope and approve exceptions explicitly. Document any approved exception with its impact and rationale.


## 11. Agent framework and coordination

Role guidance lives in [`.agents/skills/`](.agents/skills/). Activate only the smallest skill set needed for the current slice; skills add role focus and do not override this file, owner instructions, or milestone gates. Each skill identifies when to activate, its owned work, and its handoff. This file remains the single source for shared engineering rules.

### Selective activation

| Work | Activate |
|---|---|
| Cross-feature slice, role sequencing, or conflict | `technical-lead` |
| Materially unclear user outcome or acceptance | `product-planner` |
| Boundary, contract, data-flow, or lifecycle decision | `software-architect` |
| New or materially changed flow/layout/interaction | `ui-ux-designer` |
| React, TypeScript, CSS, or browser feature | `frontend-engineer` |
| Lenis, GSAP, ScrollTrigger, or animation lifecycle | `motion-engineer` |
| Owner-authorized P3/P4 photographic WebGL | `webgl-engineer` |
| Measured bundle, asset, or runtime concern | `performance-engineer` |
| Changed semantics, keyboard, contrast, motion, or access review | `accessibility-reviewer` |
| Risk-based acceptance or regression evidence | `test-engineer` |
| Input, persistence, external boundary, secret, or privacy review | `security-reviewer` |
| CI, environment, packaging, release, or recovery work | `devops-engineer` |
| Setup, scope, decision, acceptance, or handoff docs | `technical-writer` |

Do not activate every role by default. A role may be omitted when its concern is unchanged and existing evidence is sufficient. Independent parallel work is allowed only when explicitly authorized and contracts/files do not conflict; otherwise use sequential handoffs. Assign one writer per shared file or contract.

### Coordination and evidence

1. Read this file, `PLAN.md`, `progress.md`, and only the relevant feature/decision documents; inspect Git state and preserve existing changes.
2. Define the smallest coherent slice, acceptance evidence, owner boundary, and any dependencies before edits.
3. Hand off concrete artifacts and findings to the next selected role. Keep product, architecture, design, implementation, review, and verification decisions distinct.
4. Run only relevant authorized checks. Record actual commands and outcomes; label unavailable or unrun evidence as unverified.
5. Update `progress.md` for meaningful slices. Use small conventional commits containing only the slice; never include unrelated user changes.
6. Stop at required owner gates. In particular, P3 remains unauthorized until the owner explicitly approves it.

The standard handoff names the outcome, files/artifacts, acceptance criteria addressed, checks and observed results, unresolved risks, and next step. A plan, static review, or successful build alone does not establish runtime or visual acceptance.
