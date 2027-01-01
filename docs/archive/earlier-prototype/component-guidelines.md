# Component interfaces

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

| Primitive | Interface and use |
| --- | --- |
| Button | Native button props and a primary, outline or quiet variant. Defaults to button type. Use submit explicitly inside forms. A disabled button preserves native behavior. |
| ActionLink | Native anchor props and the same visual variants. Use for links, including section anchors. |
| Icon | Named 24-unit interface glyph. Hidden from assistive technology. Provide text or a label on the interactive parent. |
| Drawer | Receives open, title, onClose and children. Native dialog provides modality. It sets initial focus, restores the trigger on close and routes Escape and backdrop dismissal through onClose. |
| ErrorBoundary | Wraps an independently recoverable region and receives its fallback view. |
| IngredientShowcase | Receives ingredient IDs, names, details, selection and change callback. Native pressed buttons expose the active ingredient and the detail is announced politely. |

Use an action label that includes its visible wording. Keep outlines visible. Controls that open the drawer should remain mounted through the drawer cycle. For quantity buttons, include the product and variant in their labels.
