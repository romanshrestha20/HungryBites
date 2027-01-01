# HUNGRY BITES

**Big flavours. Kathmandu soul.**

A responsive pre-launch website for authentic Nepali street food coming to Helsinki. The page pairs realistic food photography with a complete menu preview and a waitlist prototype. It does not accept orders or email sign-ups.

## Project status

**P1 and P2 are accepted.** P2.1 baseline stabilization is in progress; P3 has not started. See [progress.md](progress.md), the [development plan](PLAN.md) and [decision 0003](docs/architecture/decisions/0003-p2-prelaunch.md).

## Product scope

The live page is promotional. It includes the opening announcement, hero, signature dishes, how it works, all 13 menu items and prices, a separate Vegetarian filter for the explicitly named Veg. Momo and Veg. Fried Rice, brand story, Chilly Oil, planned delivery/pickup information, FAQ and waitlist. The mobile waitlist CTA stays available on small screens.

The existing cart domain and versioned migration remain preserved in the codebase, but the menu has no active ordering controls. The waitlist validates email format in the browser. Its default adapter does not save or send the address and cannot claim registration. Reviews, packaging claims and an unapproved offer stay hidden.

## Design and assets

Follow the [permanent design quality standard](docs/design-quality-standard.md) for all new and changed interfaces. It preserves the approved Modern Kathmandu direction and existing milestone gates.

Modern Kathmandu 2.0 uses the approved semantic palette and gradients in [design tokens](docs/design/design-tokens.md). Bricolage Grotesque leads headings and DM Sans handles body and interface text. Light is the default; visitors can choose light, dark or system appearance.

Current storefront photographs are temporary editorial placeholders, not evidence of Hungry Bites products or operations. Replace them through the feature-owned photo configuration in `src/features/menu/photos.ts` and `src/features/kitchen/media.ts`. Image originals and private license records remain outside the public directory. See the [photography configuration](docs/experience/photographic-assets.md).

## Technology and architecture

The app uses Vite, React and strict TypeScript, with a hybrid feature-first structure. Catalog and cart domain rules remain feature-owned. Shared UI, tokens, motion coordination and persistence are separated into their established layers.

| Responsibility | Technology |
|---|---|
| Build and application | Vite, React |
| Types and validation | TypeScript strict mode, Zod |
| Future photo rendering | Three.js, React Three Fiber, React Three Drei |
| Scroll and motion | GSAP, ScrollTrigger, Lenis |
| Shared client state | Zustand |
| Styling | CSS Modules and semantic custom properties |
| Unit/component tests | Vitest, React Testing Library |
| Browser tests | Playwright and axe-core |
| Static analysis | ESLint |
| Package manager | pnpm |

WebGL is not mounted in P2. P3 may add a focused, progressively enhanced photographic hero after owner review. Procedural 3D food is out of scope.

## Local development

Requirements: Node.js 22.13+ or 24+, pnpm 11.25.0.

```bash
pnpm install
pnpm dev
```

Run the P2 baseline verification gate:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
```

`pnpm preview` serves the production output locally. The Playwright suite uses the locked Chromium version.

## Agent framework

Focused role instructions are in [`.agents/skills/`](.agents/skills/). Activate only the role(s) needed for the current slice; `AGENTS.md` owns shared engineering rules and the coordination workflow. Work proceeds through scoped handoffs and recorded evidence, with owner gates preserved. P3 remains stopped until separately authorized.

| Role | Use when |
|---|---|
| technical-lead | Cross-feature coordination or handoffs |
| product-planner | User outcome or acceptance is materially unclear |
| software-architect | A boundary, contract, or lifecycle decision is needed |
| ui-ux-designer | A flow or interaction needs an implementation handoff |
| frontend-engineer | Browser UI or feature behavior changes |
| motion-engineer | Scroll or animation behavior changes |
| webgl-engineer | An owner-authorized P3/P4 WebGL slice begins |
| performance-engineer | Performance is affected or a target is missed |
| accessibility-reviewer | Changed UI needs an access review |
| test-engineer | Independent acceptance or regression evidence is needed |
| security-reviewer | A security or privacy boundary changes |
| devops-engineer | CI, environment, release, or recovery changes |
| technical-writer | Project guidance or handoff documentation changes |

## Documentation

| Document | Responsibility |
|---|---|
| [AGENTS.md](AGENTS.md) | Permanent engineering and workflow rules |
| [PLAN.md](PLAN.md) | Canonical product scope, milestones and gates |
| [CODEX_PROMPT.md](CODEX_PROMPT.md) | Current approved implementation brief |
| [progress.md](progress.md) | Evidence and implementation status |
| [Design tokens](docs/design/design-tokens.md) | Theme values and contrast rules |
| [Photography configuration](docs/experience/photographic-assets.md) | Replaceable image descriptors and temporary-photo policy |
| [P2 decision](docs/architecture/decisions/0003-p2-prelaunch.md) | Scope and architecture decisions for the pre-launch website |
| [P2.1 decision](docs/architecture/decisions/0004-p2-baseline-stabilization.md) | Baseline, menu-selection and dormant-renderer decisions |

Do not deploy, publish source, activate live email capture, accept orders or integrate payments without separate authorization.
