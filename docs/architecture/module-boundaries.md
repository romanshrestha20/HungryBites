# Module boundaries and contracts

[AGENTS.md](../../AGENTS.md#3-permanent-architecture) owns the permanent rules. Apply HB-ARCH-01–06 through these interfaces.

| Interface | Owner and consumer | Semantics |
| --- | --- | --- |
| Catalog | Menu exports validated product/category lookup to composition and approved consumers | Expose priced items separately from cultural content. Product ID, variant IDs and price in integer cents are stable inputs. |
| Ordering action | Cart exposes validated commands and derived selectors through its public index. App passes callbacks to menu, signature and pantry. | `add({productId, variantId})` acknowledges valid adds. Draft choice stays local. Each surface uses the same option control and formatter. |
| Persistence | Cart owns a narrow `read(): unknown`, `write(value)`, optional `clear()` contract. Browser adapter is injected by app. | Versioned envelope contains only selections and quantities. Normalize legacy IDs at restore, merge duplicates within cap, validate against current catalog and derive totals from it. |
| Business facts and publication | App injects public config. Feature-owned content defines required evidence and eligibility. | Use typed unknown or verified/approved states. Optional content eligibility is pure and can be evaluated against a deterministic test clock. |
| Photo descriptor and placement | Shared visual contract, feature-owned product mapping, app passes the chosen descriptor to experience | Stable image ID, sources, explicit dimensions, normalized focal point, alt, provenance and fallback. Renderer consumes a neutral descriptor and viewport. |
| Scroll snapshot and render invalidation | Motion owns lifecycle. Experience and feature effects consume stable refs and notifications. | Position, direction, elapsed time and active bounds sampled from one coordinator. Keep per-frame state outside React and order data outside rendering. |

Preserve phased lint checks and extend current hard-coded private-import checks to new feature areas. Add architecture checks for adapter injection, public imports, cycles and generic layer isolation. The existing cart imports only the storage type from the concrete browser adapter module. Move ownership of this contract to cart during the next authorized slice and keep the concrete adapter injected by app. No future order, payment or CMS interface is needed until a real consumer is approved.
