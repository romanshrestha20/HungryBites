# Modularity and reuse demonstrations

| Scenario | Future demonstration | Acceptance |
| --- | --- | --- |
| Theme fixture | Render shared section, card, button, disclosure and drawer with an alternate neutral theme in development or tests. | Semantics, focus, contrast and states remain intact with CSS token overrides. No feature markup edits. HB-ARCH-02. |
| Catalog addition | Inject one synthetic catalog entry and category, then browse, select and add it through the ordinary path. | Schema, listing, currency formatting, variants and subtotal work through data alone. Preserve the canonical production catalog. HB-MENU-04. |
| Photo swap | Replace one descriptor using a permitted local test image of a different aspect ratio. | HTML and the optional renderer use the same image ID and focal metadata. Alt and placement remain intentional and cart identity is unchanged. HB-3D-02–04. |
| Disable enhancement | Use a runtime flag and forced initialization failure. | Navigation, menu, photo placement, FAQ, bag and preview remain functional. HB-3D-05. |
| Restore old data | Load v1 snapshots with legacy `fried-rice` and current Chatpate options, plus obsolete and corrupt entries. | Map the rice ID to PLAN’s `veg-fried-rice` without price changes or lost valid quantities. If stable lowercase option IDs are introduced, map old Dry/Wet labels at restore. Keep variants separate after remapping. HB-CART-02–04. |

Reuse primarily through ordinary React composition, a single price formatter and a shared option field. Keep card layouts, editorial copy and animation choices with their feature. No package extraction is needed for these demonstrations.
