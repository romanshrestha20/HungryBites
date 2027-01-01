# Progress

## P2.5 local main baseline verified for publication

- Confirmed local `main` was clean at `74b6d94` before verification and the approved 13-skill framework is present. `origin/main` did not exist; the existing remote topic branch remains `p2/kathmandu-prelaunch`.
- The first fresh typecheck found two unsupported `Node.remove()` calls in the screenshot cleanup of `tests/e2e/ordering.spec.ts`. Changed them to guarded `parentNode.removeChild()` calls. This only changes test cleanup behavior and does not affect the storefront.

| Baseline check | Result |
| --- | --- |
| `pnpm install --offline --frozen-lockfile --strict-peer-dependencies` | Passed; dependencies already matched the lockfile. |
| `pnpm typecheck` | Passed after the test cleanup type fix. |
| `pnpm lint` | Passed. |
| `pnpm test` | Passed: 20 tests across 6 files. |
| `pnpm test:e2e` | Passed: 21 Chromium tests across the configured 320–1920 px viewport matrix. Required local server permission for `127.0.0.1:4173`. |
| `pnpm build` | Passed. HTML-first entry is 88.37 kB gzip; CSS is 6.31 kB gzip. Existing Zod annotation-comment notices remain. |

Remote publication and GitHub Actions are pending. P3 has not started; proceed only after the normal push and exact-commit CI results pass.

## HungryBites agent framework established for owner review

- Added 13 focused role skills under `.agents/skills/`, adapted from the existing EmberCloud project role guidance where applicable and tailored to HungryBites' frontend, motion, photographic WebGL, performance, accessibility, and pre-launch boundaries.
- Added selective activation, handoff, evidence, and small conventional commit workflow guidance to `AGENTS.md`; documented the framework in `README.md`, `PLAN.md`, and `CODEX_PROMPT.md`.
- Validation: a local Python validator confirmed the exact 13 skill directories, matching names and frontmatter, required responsibilities/handoff sections, concise definitions (under 260 words each), and local links across all 17 changed guidance files. `git diff --check` passed.
- No application tests were run. The framework does not start P3 or resolve menu filtering/animation issues; stop for owner review before applying the skills to those issues.
- Existing unrelated source/test edits in the working tree were preserved and excluded from this framework slice.

## P2.1 baseline stabilization

- Audited local history, current `main`, topic branch and GitHub state before making changes. Local `main` began at `2f6c593`; the P2 topic was at `07f6d92` and matched `origin/p2/kathmandu-prelaunch`. GitHub reports the topic branch as the default, with no remote `main`, no open pull requests and no required status checks. P2.1 fast-forwarded local `main` to the verified topic head. An attempt to publish was rejected by automatic approval review because it would publish the baseline to the external GitHub remote; no remote refs changed.
- Lifted selected product and menu category into App composition. A category change preserves the current dish when visible, otherwise chooses the first filtered item. Signature and pantry links restore All and select their target so each hash destination remains visible. Regression coverage checks selected-row/detail agreement, signature and pantry navigation from filtered lists, rapid filter changes and the explicit Vegetarian subset.
- Added `.github/workflows/ci.yml` for frozen pnpm installation, typecheck, lint, Vitest, Chromium Playwright and production build on `main` and P2 branches. The workflow has not yet run on GitHub because no remote `main` exists in the audited state.
- Moved the unused procedural `SceneLayer`, scenes, generated food geometry, particles, tableware, stage hook and pointer hook to `docs/archive/earlier-prototype/source/`. Removed their active imports and excluded the archival snapshot from TypeScript and ESLint. Three.js, React Three Fiber and Drei remain pinned. The production build contains no Three.js/WebGL chunk and browser checks still find no Canvas.
- Repaired broken links in active and archived docs. The Markdown link audit found zero broken repository links outside ignored private assets. `.p1-baseline`, `assets/photography/originals/` and `assets/photography/private/` are ignored and none are tracked.

| P2.1 verification | Result |
| --- | --- |
| `pnpm install --offline --frozen-lockfile --strict-peer-dependencies` | Passed with pnpm 11.25.0; already up to date. |
| `pnpm typecheck` | Passed. |
| `pnpm lint` | Passed. |
| `pnpm test` | Passed: 20 tests across 6 files. |
| `pnpm test:e2e` | Passed: 21 Chromium tests, including menu filter/selection, signature and pantry links, theme, reduced motion, waitlist, saved bag preservation, touch scrolling and seven responsive widths. |
| `pnpm build` | Passed. Entry: 88.37 kB gzip; CSS: 6.31 kB gzip. Lenis, ScrollTrigger and GSAP are lazy chunks; no Three.js chunk is present. Existing Zod annotation-comment notices remain. |
| CI workflow | Added for `main` and P2 branches. No GitHub Actions run exists yet because the remote baseline push was blocked by automatic approval review. |

The saved-cart migration and storage behavior remain unchanged; browser coverage confirms a stored v1 bag remains untouched by the pre-launch page. All 13 products and prices, theme persistence, waitlist prototype and Modern Kathmandu 2.0 remain intact. P2.1 stops for owner review. P3 has not started.

## P2.5 layout and interaction stabilization

- Confirmed the sticky header, announcement strip and mobile waitlist dock are composed outside `<main>`, the only Lenis/GSAP content root. Browser checks confirm no transformed ancestor captures the header and it remains at the viewport top during scrolling. Full-page screenshot stitching can place fixed chrome at document coordinates; capture-only CSS makes stitched screenshots readable and is removed immediately after each capture. The actual viewport screenshot retains native fixed positioning.
- Confirmed the menu preview starts aligned with the 13-row list, stays sticky at 96 px on desktop and switches to static positioning above the list on mobile. Repeated filters preserve visible rows and one selected item; signature/pantry filtered navigation and animation-import fallback remain covered by browser regression tests. Decorative transitions are limited to the featured preview and indicator, not interactive menu rows.
- Increased the waitlist gradient scrim opacity to 0.5 so white copy clears WCAG AA over both semantic light/dark gradient endpoints. The unit test composites and checks the four endpoints used by both palettes. Browser assertions verify the headline, supporting copy, field label and notice are white in both themes.
- “Kathmandu, at heart.” already inherits the shared section heading line-height and letter-spacing, so no heading style change was needed.

| P2.5 stabilization verification | Result |
| --- | --- |
| `pnpm typecheck` | Passed. |
| `pnpm lint` | Passed. |
| `pnpm test` | Passed: 20 tests across 6 files. |
| `pnpm test:e2e` | Passed: 21 Chromium tests, including filtering, sticky/mobile layout, both themes, reduced motion, failed motion imports, responsive widths and screenshot capture. A first run exposed a test-only screenshot override persisting across same-document navigation; the override is now removed between captures. |
| `pnpm build` | Passed. Vite emitted existing Zod annotation-comment notices. |
| `git diff --check` | Passed. |

The requested scroll, filtering, theme, reduced-motion and fallback checks passed in Chromium. Physical-device behavior and assistive-technology review remain unverified. P2.5 stops for owner review; P3 has not started.

## P2.5 premium motion pass ready for owner review

- Reused the installed Lenis and GSAP/ScrollTrigger packages through one lazy, shared motion runtime. Lenis now serves desktop and touch layouts, with ScrollTrigger synced from the GSAP ticker. Cleanup removes listeners, ticker callbacks, timelines and Lenis state. Reduced-motion mode skips the runtime and keeps static, visible content.
- Added the hero mask, copy and CTA entrance, image settle and clipped photo parallax; once-only section heading and content reveals; a transform-driven category indicator and cross-faded featured preview; restrained signature image zoom, the how-it-works connector, story/pantry parallax, FAQ expansion and footer wordmark parallax. Motion targets transforms, opacity and clip-path, with the FAQ’s requested grid-row expansion. Existing theme transitions stay outside GSAP.
- The dark-theme active filter initially failed axe because light text sat on the accent pill. Its text now uses the existing `--accent-foreground` token; no theme tokens, copy, section order, dependencies or WebGL effects changed.
- Added a dedicated Vegetarian menu filter for Veg. Momo and Veg. Fried Rice, whose existing catalog names explicitly identify them. The All and existing category views still include the full menu; other products remain unclassified pending verified ingredient information.
- Added unit coverage for preview cross-fade/reduced-motion behavior and browser coverage for Lenis initialization and wheel scrolling at 390 px and 1440 px, an emulated mobile touch swipe, plus static reduced-motion fallback.

| P2.5 verification | Result |
| --- | --- |
| `pnpm typecheck` | Passed. |
| `pnpm lint` | Passed. |
| `pnpm test` | 19 tests passed in 6 files. |
| `pnpm test:e2e` | 18 Chromium tests passed. Includes mobile/desktop Lenis wheel checks, an emulated mobile touch swipe, reduced-motion fallback, light/dark theme and axe checks, and responsive widths from 320 to 1920 px. |
| `pnpm build` | Passed. GSAP, ScrollTrigger and Lenis are emitted as lazy chunks. Existing Zod annotation-comment notices remain. JS entry: 87.86 kB gzip; CSS: 6.08 kB gzip. |

Playwright needed its pinned Chromium headless shell installed in the local browser cache and local-server permission for `127.0.0.1:4173`; neither changed project dependencies or tracked files. The browser suite caught and verified the dark-theme contrast fix. Automated browser checks covered layout, desktop/mobile wheel scrolling, and a mobile-emulated touch swipe; physical-device behavior remains unverified. P2.5 is ready for owner review. P3 has not started.

## P2 pre-launch website committed locally for owner review

The owner revised the product scope to a pre-launch promotional website. The implementation follows Modern Kathmandu 2.0 and keeps order/checkout controls out of the active page while retaining the catalog, cart and P1 migration.

- The hero presents “Big flavours. Kathmandu soul.” with Join the Waitlist and Explore Menu. Four signatures link to their matching menu entries. The full preview has all 13 products and unchanged prices/categories; Chatpate shows Dry and Wet.
- Added choose/prepare/deliver-or-collect steps, Kathmandu story, Chilly Oil spotlight, planned/unconfirmed delivery and pickup details, native FAQ, waitlist and footer. Reviews, packaging and promotions are not rendered.
- Added persistent light/dark/system appearance with pre-paint bootstrap, OS-following system mode and reduced-motion-aware 250–300 ms theme transitions. Semantic text/control/focus contrasts are unit-tested; axe checks run in both modes.
- The waitlist uses native email validation and a replaceable adapter. The default adapter saves nothing, sends no request, clears the input and states that signup was not recorded. Browser checks observed no external requests.
- Existing cart migration code and saved bags remain untouched by the current page. Unit migration tests continue to pass.
- The ten supplied photo originals remain under ignored `assets/photography/originals/`. P2 temporary image descriptors are feature-owned and replaceable. Private provenance and license records remain outside the public directory; the active [photography configuration](docs/experience/photographic-assets.md) contains replacement guidance only.
- Added [decision 0003](docs/architecture/decisions/0003-p2-prelaunch.md) and aligned `README.md`, `AGENTS.md`, `PLAN.md`, `CODEX_PROMPT.md`, design, accessibility and testing docs.

| P2 verification | Result |
| --- | --- |
| Typecheck | Passed. |
| Lint | Passed after using the theme feature's public entry point and resolving the prototype adapter parameter warning. |
| Vitest | 17 tests passed in 6 files, including menu, theme contrast, waitlist adapter and cart migration. |
| Playwright | 16 Chromium tests passed across seven widths from 320 to 1920 px. Covered menu accuracy, category filtering, signature links, themes, email validation/no transmission, untouched legacy bag, FAQ keyboard interaction, reduced motion, no-WebGL and failed-photo fallback. Axe reported no violations in light or dark mode. |
| Production build | Passed. Existing Zod annotation-comment notices remain. JS entry: 87.03 kB gzip; CSS: 5.44 kB gzip. Font files are 36.93 kB and 45.77 kB. No Three.js or source-original photo file is in the build. |
| Production visual review | Chromium at 1440 × 900 and 390 × 844. Both local fonts loaded; light and dark screenshots reviewed with no page errors or horizontal overflow. At 390 × 844, the signature heading ends at y=772 and the dock begins at y=780. |

### GitHub baseline status

`origin` is `https://github.com/romanshrestha20/HungryBites.git`; read-only `git ls-remote --heads origin` succeeded and returned no heads. The local `p2/kathmandu-prelaunch` branch contains the two baseline commits below plus this progress update; `main` remains at the bootstrap commit. The tracked and untracked working tree is clean. This baseline records the actual integrated P1/P2 implementation and does not invent an earlier P1 checkpoint. `.p1-baseline`, original photographs, private provenance/checksum records, and superseded local derivatives remain ignored.

| Local baseline commit | Responsibility |
|---|---|
| `5ca03aa` · `feat: add Kathmandu prelaunch storefront baseline` | Pinned runtime/tooling, architecture and design foundations, catalog/cart migration, storefront features, tests and current public image variants. |
| `3dd9b30` · `docs: consolidate P1 and P2 owner review records` | Current project guidance, approved decisions, detailed specifications, archived prototype notes and P2 evidence. |

No push occurred. The empty remote remains untouched pending separate owner review and authorization. P2 is accepted and ready for baseline review. WebGL is not active; physical-device, field-performance and future live-service checks remain outside P2.

## P2 cleanup and consolidation pass

- Consolidated the displayed signature section name to “Street favourites” and removed the unused offer mount. The current composition follows the approved pre-launch order. The 13 priced products, names, categories, cent values and Chatpate options remain catalog-owned; no order or checkout control is exposed. Cart, migration, checkout-preview source and associated tests remain available but inactive on the page.
- Made image descriptors feature-owned and replaceable through `src/features/menu/photos.ts` and `src/features/kitchen/media.ts`. Removed photographer/source metadata from customer-facing descriptors and captions. The generic `Photo` component, responsive derivatives, alt text, focal points and unavailable-image fallback remain reusable. The active photography document now contains replacement guidance only.
- Preserved all ten source photographs. Their ten-entry checksum manifest verifies successfully. Moved six unused generated WebPs byte-for-byte into ignored private local storage, then removed them from `public/images/`; their SHA-256 values match the former public copies. Detailed intake/license notes are privately retained and not included in the public build.
- Archived eleven superseded root-level procedural-prototype documents under `docs/archive/earlier-prototype/`. `PLAN.md` now identifies the current active documentation set and marks the archive historical. No empty source directories remain. No package dependency was removed: all retained production and verification dependencies remain needed, and the explicitly required Three.js/R3F/Drei, GSAP and Lenis stack stays installed.
- The integrated P1/P2 baseline is now committed locally. The ignored recovery archive and private photo records remain uncommitted and excluded. No remote action occurred.

| Cleanup verification | Result |
| --- | --- |
| Typecheck, lint and unit tests | Passed after cleanup; 17 tests across 6 files. |
| Playwright | Passed 16 Chromium tests across 7 viewport widths (320–1920 px), including both themes, navigation, exact catalog preview, waitlist non-transmission, keyboard/FAQ, no-WebGL, mobile dock and untouched saved bag. |
| Production build | Passed. Existing Zod annotation-comment notices remain. JS entry: 86.53 kB gzip; CSS: 5.44 kB gzip. No Three.js or private/source image entered the build. |
| Asset integrity | All 10 source originals passed the preserved checksum manifest. All 6 archived legacy derivatives matched their original hashes. |
| Visual review | The current browser suite verifies overflow at desktop and mobile breakpoints. The earlier P2 manual desktop/mobile review remains applicable because this pass changed the section label, documentation and unused assets, not layout styles. |

P2 cleanup is accepted. P3 has not started; no deploy or push was performed.

## P1 foundation accepted

G0 was conditionally approved for P1. Work stopped at the P1 boundary. The revised storefront composition, photo asset rollout and photographic WebGL hero belong to later phases.

- Confirmed the authoritative workspace already has Git metadata, `main` at `2f6c593`, an existing `origin` and untracked source, docs, photos and tests. Created and verified the recoverable archive before source edits. The [foundation decision](docs/architecture/decisions/0001-p1-foundation.md) documents recovery and a local-only branch strategy.
- Pinned dependency versions and verified ESLint 10 peer compatibility. Public feature entry points and TS cycles are checked through import-x. Validated public business configuration and added a root recovery boundary. Preserved the existing HTML layout, ordering preview and motion. The previous renderer source is retained as reference outside the active app graph.
- Added tested light/dark Nordic Himalayan token scopes for the later storefront composition. The established page appearance remains in P1.
- Migrated the saved bag from v1 to v2 under the existing key. Renamed the rice ID, preserved €6.00 pricing, merged duplicate canonical lines and preserved distinct Chatpate options. Storage and catalog validation discard invalid entries.
- Six local generated derivatives matched the baseline byte-for-byte. The ten referenced stock samples were unavailable for inspection. The original P1 source and license notes remain in private local storage; P2 photo replacement guidance is in the active [photography configuration](docs/experience/photographic-assets.md).

### P1 verification

| Check | Result |
| --- | --- |
| `pnpm install --offline --frozen-lockfile --strict-peer-dependencies` and `pnpm peers check` | Passed on Node 24.24.0 and pnpm 11.25.0. |
| `pnpm typecheck`, `pnpm lint` and ESLint probes | Passed. Probes confirmed public import access, rejection of deep and upward imports, and TypeScript cycle detection. |
| `pnpm test` | 10 tests passed. Includes v1/v2 migration, legacy/current ID merging, malformed lines/envelopes and paired theme contrast. |
| `pnpm test:e2e` | 13 Chromium tests passed. Covers migration and reload, seven viewport widths, ordering, reduced motion, unavailable WebGL, keyboard focus and axe. Used the matching Playwright Chromium headless shell from the local cache. |
| `pnpm build` | Passed. The application entry is 88.59 kB gzip and CSS is 5.80 kB gzip. No Three.js or procedural chunk is present in the P1 output. Vite reported the existing Zod annotation-comment notices. |
| Production preview | Chromium loaded the hero and opened the bag with zero page errors and no canvas. |
| Documentation and snapshot | Local Markdown links, existing image bytes, archive checksum and `git diff --check` verified. |

P1 review needs the source files or exact photo-page URLs to close photography intake. Physical-device and photographic WebGL verification remain later-gate work.

## Historical P0 audit

This audit preceded conditional approval and the P1 work recorded above.

The two attachments contain the same brief. This workspace has no Git metadata and no nested AGENTS.md under the audited app, docs, assets or tests. Existing frontend source, manifest, frozen package resolutions, installed dependencies, earlier build output and Chromium report were inspected. The [review index](docs/architecture/architecture-overview.md) links every P0 deliverable and describes reuse and gaps.

### Current evidence

| Check | Result |
| --- | --- |
| `git status --short` | Git reports no repository. Branch and working tree diff are unavailable. |
| Node and pnpm version checks | Node 24.24.0 and pnpm 11.25.0. |
| Audit of `package.json`, lockfile, installed metadata and official guidance | Proposed version matrix recorded. ESLint 9 is an audit baseline and requires a supported successor during P1. |
| Read-only catalog comparison against PLAN | All 13 names, prices, categories and Chatpate options match. The existing `fried-rice` identifier differs from the planned `veg-fried-rice`; a versioned restoration mapping is proposed. |
| `node_modules/.bin/tsc --noEmit` and `node_modules/.bin/eslint .` | Both passed against existing prototype source. |
| Build, Vitest, Playwright and performance | Historical artifacts and results reviewed. These suites and measurements were not repeated during P0. No result has been assigned to the revised implementation. |
| Changes | Documentation only. Application source, assets, dependencies, lockfile, build artifacts and integrations were outside this slice. |

## Earlier procedural prototype records

The implementation and verification below preceded the revised brief. These results belong to the older prototype and do not accept any current phase.

| Phase | Result |
| --- | --- |
| 0 · Audit | Greenfield workspace with no existing application or Git metadata. Compatibility and milestones established in PLAN.md. |
| 1 · Foundation | Locked dependency set, strict TypeScript, ESLint boundary rules, local configuration, test infrastructure and semantic tokens. |
| 2 · Page | Responsive photography-led hero, nav, ticker, menu, pantry, delivery information and monumental footer. |
| 3 · Rendering | One optional persistent Canvas, scene registry, DPR and visibility controls, static fallback and browser-tested context recovery. |
| 4 · Story | Procedural spices and steam, pleated momo plate, dish selection, interactive pantry and takeaway delivery illustration. |
| 5 · Ordering | Exact supplied prices, Dry/Wet Chatpate, persistent validated bag, accurate cents-based totals and pickup or delivery review. |
| 6 · Refinement | Focus handling, reduced motion, narrow layouts, touch ordering and initial-payload improvements verified. |
| 7 · Verification | Typecheck, lint, five unit/component tests, twelve Chromium tests and production build. Local mobile Lighthouse 100 with 1.8 s LCP. See the [archived prototype performance notes](docs/archive/earlier-prototype/performance.md) for historical GPU measurements and acceptance gaps. |
| 8 · Handover | Setup, extension, attribution, performance and deployment documentation complete. |

## Creative and engineering review

| Dimension | Assessment |
| --- | --- |
| Design | Warm food lighting, dark negative space and editorial type create a recognizable visual identity. The procedural food remains stylized, and the photographic view preserves the most tactile presentation. |
| Usability | Menu, bag and prototype review remain directly accessible at all tested widths and during forced WebGL failure. Automated Chromium axe checks passed for the page and the empty drawer. Physical devices and assistive technologies still need review. |
| Creativity | A single canvas carries changing subject, ingredients and scroll progress across five chapters. Stage changes are sectional, with camera damping and local chapter animation. |
| Content | The priced menu is preserved and cultural dishes have separate availability. Photographs are illustrative. Recipe descriptions, spice ratings and Helsinki operations need business confirmation. |
| Engineering | Catalog validation, the storage adapter, native dialog and scene registry have clear contracts. ESLint checks dependency boundaries. The frontend and optional scene chunks build separately. Physical GPU benchmarking and a real backend integration remain future production gates. |
