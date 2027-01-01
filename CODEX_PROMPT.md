# HUNGRY BITES | P2 Pre-Launch Website

## Authorization

P1 is accepted. Implement P2 only. Read `AGENTS.md`, `PLAN.md`, `progress.md` and the relevant P0/P1 decisions and photo documentation. Preserve existing work, catalog values, architecture boundaries, saved cart data and product migration behavior.

## Visual direction

Apply the [permanent design quality standard](docs/design-quality-standard.md) and its agent skill; prioritize image quality, reliable interactions and accessible fallback before motion complexity.

- Modern Kathmandu 2.0 with bright and dark themes and restrained gradients.
- Bricolage Grotesque for headings; DM Sans for body and interface text.
- Realistic food photography with verified provenance and honest dish mapping.
- Responsive and conversion-focused for menu browsing and opening updates.
- Retain Three.js, React Three Fiber, Drei, GSAP and Lenis in the stack. Keep WebGL effects for P3/P4 and do not create procedural 3D food.

Use the semantic palette in `docs/design/design-tokens.md`. Support light, dark and system choices, local persistence, pre-paint theme application, 200–300 ms theme transitions, reduced motion and WCAG AA contrast checks. Light is the default; system follows OS changes.

## Product scope

HUNGRY BITES is now a pre-launch promotional website rather than an active ordering storefront.

- Keep the menu preview with all 13 products and exact existing prices, including Chatpate Dry/Wet options.
- Add opening-soon status, early-access waitlist and mobile waitlist CTA.
- Use a validated email field with a replaceable submission adapter. The default prototype adapter must not store or transmit addresses and must not claim signup success.
- Preserve existing cart domain code and migration, but hide transactional controls and leave saved bags untouched.
- Defer live ordering, checkout and payments. Do not add analytics or unrelated features.

## Page order

1. Opening-soon announcement and sticky navigation.
2. Hero: “Big flavours. Kathmandu soul.” with Join the Waitlist and Explore Menu.
3. Four signature dishes with sourced prices, mapped photos or honest placeholders, and links to menu entries.
4. How it works: choose, prepare, deliver or collect, with unconfirmed operations disclosed.
5. Full categorized menu with all 13 products and Chatpate options.
6. Our story.
7. Chilly Oil pantry spotlight.
8. Optional approved launch offer.
9. Delivery and pickup information, clearly marked planned/unconfirmed where applicable.
10. Accessible FAQ.
11. Waitlist and final CTA.
12. Footer.

Omit reviews and packaging/sustainability sections until there is approved evidence. Do not fabricate dietary information, hygiene or sourcing claims, promotions, reviews, operational facts or delivery estimates.

## Photography and publication

Use locally supplied Unsplash/Pexels derivatives only where source, photographer, applicable license, dish mapping and role are documented. Keep original files byte-preserved outside public build output and excluded from public source commits until any permission requirements are resolved. Use responsive variants, focal points, alt text and failure placeholders. Stock photos must be identified as editorial and cannot imply actual HUNGRY BITES products or kitchen activity.

## GitHub boundary

The public remote was reported empty. Inspect Git state, remotes, ignores and assets. Correct the existing `origin` only to the exact supplied URL, without replacing an unrelated remote. Prepare a verified P1 checkpoint and a separate P2 feature branch if the P1 phase boundary can be represented exactly. Never force-push or publish secrets, private configuration, recovery archives or assets pending permission checks. Do not push or deploy without explicit approval.

## Agent framework and coordination

Use the focused skills under [`.agents/skills/`](.agents/skills/) selectively. `AGENTS.md` owns shared engineering rules, role selection, handoffs, verification evidence, progress updates, and small conventional commits. Read only the role guidance relevant to the authorized slice; keep one writer per shared file or contract and do not parallelize dependent work. Role skills do not grant additional scope or bypass owner approval.

Framework setup is a separate, bounded task. Stop for owner review before using the skills to resolve the menu filtering or animation issues. Do not start P3; its separate owner authorization gate remains in force.

## Completion

Reconcile `README.md`, `AGENTS.md`, `PLAN.md`, this prompt, `progress.md` and affected docs. Run typecheck, lint, unit/component tests, Playwright and production build. Verify both themes, menu accuracy, responsive layouts, waitlist prototype behavior, keyboard navigation and no email transmission. Report the GitHub baseline and any access/blocker limits accurately. Stop after P2 for owner review; P3 is not authorized.
