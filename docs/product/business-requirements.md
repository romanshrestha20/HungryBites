# Business requirements

[PLAN §2](../../PLAN.md#2-canonical-requirements) owns the exact catalog and acceptance IDs. The current product is a pre-launch Helsinki promotional website, not a delivery/pickup ordering application. Product prices and Chatpate options are displayed as a preview and remain single-sourced from the catalog.

| Requirements | Implementation decision | Acceptance evidence |
|---|---|---|
| HB-PROD-01–05, HB-CONV-01–03 | Opening-soon brand, Kathmandu identity, signature menu preview and three-step opening plan | Hero communicates product/location and both actions work; no order controls |
| HB-CONV-04–06 | Owner story, verified-content gates and cautious FAQ; omit unsupported trust content | No invented reviews, claims, dietary labels, offer or delivery estimates |
| HB-MENU-01–04 | Canonical 13 product catalog, exact prices, categories and Chatpate Dry/Wet | Catalog assertions and responsive browser tests |
| HB-CART-01–05, HB-CHECKOUT-01–02 | Keep P1 cart and checkout foundations dormant for future activation | Migration unit tests remain; current page neither mounts controls nor mutates saved bags |
| HB-DEL-01–02 | Planned delivery zones and pending pickup/hours/fees details | Copy identifies operational information as unconfirmed |
| HB-CONV-07–08 | Mobile waitlist CTA and local-only email syntax validation | Dock clearance and tests confirm no persistence, external request or signup claim |

The waitlist is an adapter-backed prototype. No service is configured, and the default adapter accepts no registration. The packaging and reviews sections are not rendered without verified, approved evidence. A launch offer remains disabled by default.

[Customer journeys](user-journeys.md) describes the current browsing path. [Storyboard](../experience/scene-storyboard.md) owns page order and asset treatment. Product and release priorities follow the P1/P2/P3 gates in PLAN.
