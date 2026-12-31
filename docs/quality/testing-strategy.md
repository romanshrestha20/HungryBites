# Testing strategy

| Gate | Required evidence |
| --- | --- |
| G1 foundation | Install from the verified frozen lockfile after approval. Run typecheck, lint including boundary/cycle checks, starter tests and build. Review dependency peers and record any compatible lint upgrade. |
| G2 storefront | Review all PLAN viewport widths, headline and CTA visibility, keyboard order, contrast, zoom, touch, native FAQ, active/focused controls, safe areas and no-WebGL ordering access. Check approved, missing, expired and disabled content fixtures. |
| G3–G4 photo renderer | Same crop, color and proportion as HTML. Slow decode, unavailable WebGL, image error, context loss and restoration, reduced motion, navigation offscreen, idle draw count and cleanup. Inspect one persistent canvas inside the enhancement and record frame-time evidence. |
| G5 ordering | Exact menu names/prices/categories, all filters, menu and signature Chatpate paths, pantry add, mixed variants and integer subtotal per PLAN’s arithmetic fixture. Verify quantities, removal, both review methods, empty/populated states and Escape/focus return. Restore valid, corrupt, stale and unavailable storage, including the rice ID migration. |
| G6 integration | Alternate theme, data-only test product, asset swap and feature disablement. Validate end-to-end optional content eligibility and outbound requests. Use the local journey evidence vocabulary. |
| G7 release candidate | Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm test:e2e`, `pnpm build`, production measurements and manual checks. Exercise Chromium, Firefox and WebKit where available and name actual binaries/versions. Include a physical or representative mobile evaluation and document missing environments. |
| G8 handover | Verify documented commands, license records, pending content and gate decisions. Release approval is separate. |

Retain current unit and component coverage for cart restore, filtering, variant identity and arithmetic where applicable. Existing Chromium checks cover the older implementation and provide a pattern for fallback, touch and axe. Rework assertions that encode procedural chapters and the older menu layout. Automated axe is one layer. Perform keyboard and screen-reader walkthroughs of changes, focus management and announcement behavior. Inspect modal and bar interaction with safe-area insets and an open virtual keyboard. See HB-QA-01, HB-DOC-01 and [progress](../../progress.md).
