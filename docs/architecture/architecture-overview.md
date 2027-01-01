# P0 architecture review

Historical P0 proposal. See current [P1 state](../../progress.md). [Canonical scope and gates](../../PLAN.md)

## Workspace and reuse

The two pasted briefs are identical. The working directory is HungryBites. Git reports no repository, so branch, diff and ownership by commit are unavailable. The workspace holds the existing React prototype, installed modules, a pnpm lockfile, a production artifact and prior test results. No nested AGENTS.md was found under the application, documentation, public assets or tests. Preserve the workspace in place. If an authoritative repository exists elsewhere, obtain its location before creating a branch. If this directory is the intended source, establish a private local baseline at P1 with owner authorization before changing implementation.

| Area | Observed baseline | Proposed treatment after G0 |
| --- | --- | --- |
| App, navigation, hero, pantry, delivery, footer | Procedural-prototype composition, HTML imagery and reusable controls | Retain useful HTML and rebuild section composition in PLAN §3 order. Add missing signature, ordering steps, trust, FAQ and mobile controls. |
| Catalog and bag | All thirteen names, prices and categories match. Separate Chatpate options, Zod validation, integer totals and injected browser storage exist. | Retain the domain rules. Resolve the saved rice ID and option compatibility through restoration tests. Move optional cultural items outside the priced catalog list. |
| Checkout | Native dialog and local delivery/pickup review with optional inputs | Retain dialog and preview mechanics. Review focus across steps and remove unnecessary input fields for this brief. |
| Experience and motion | Persistent scene runtime, procedural geometry, particles, Lenis and GSAP hooks | Retain useful lifecycle and cleanup patterns. Replace the procedural render path with one optional photo-plane enhancement. Simplify the multiple stage bindings. |
| Build and quality | Strict TypeScript, Vite, ESLint boundary/cycle checks, Vitest/RTL and Chromium Playwright | Extend boundary rules to new public APIs. Reuse tests that protect stable behavior. Replace old scene-specific assertions and expand browser coverage. |
| Assets and operating content | Five generated concept subjects across six WebP files. Operational evidence has not been supplied. | Use only approved prototypes with clear provenance and verified real imagery for trust sections. |

The earlier implementation and its [performance measurements](../archive/earlier-prototype/performance.md) are reference evidence. G1–G8 acceptance is tracked against the revised brief.

## G0 proposal

Approve the HTML-first conversion sequence with a single optional textured hero. Keep catalog and local ordering in one application and establish a reviewable baseline before implementation. Approve the section storyboard, visual provenance policy, toolchain baseline and phased verification below.

- Product: [requirements](../product/business-requirements.md), [quality constraints](../product/non-functional-requirements.md), [customer journeys](../product/user-journeys.md) and [content verification](../product/content-verification.md).
- Architecture: [module map](project-structure.md), [dependency contracts](module-boundaries.md), [reuse demonstrations](modularity-and-reusability.md) and [compatibility](dependency-baseline.md).
- Creative: [direction](../design/creative-direction.md), [design system](../design/design-system.md), [storyboard](../experience/scene-storyboard.md) and [photo renderer](../experience/webgl-architecture.md).
- Verification: [testing strategy](../quality/testing-strategy.md), [performance budgets](../quality/performance-budgets.md) and [audit evidence](../../progress.md).

## Approved-work sequence proposed for G0

P1 establishes the reproducible baseline and lint matrix. P2 builds the static storefront and mobile ordering layout. P3 proves the optional image plane and fallback on the hero. P4 refines photographic motion and story sections. P5 connects the shared ordering paths and compatible cart restoration. P6 exercises resilience, publication states and reuse fixtures. P7 measures and verifies the revised build. P8 hands over documentation and seeks separate release approval. [PLAN milestone gates](../../PLAN.md#5-milestone-sequence-and-acceptance-gates)
