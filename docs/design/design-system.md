# Storefront design system

P2 uses the [Modern Kathmandu 2.0 tokens](design-tokens.md) through semantic CSS custom properties and CSS Modules. Bricolage Grotesque leads headings and product names; DM Sans handles body, navigation, controls and prices. The system supports light, dark and OS-following modes, with light as the default. Theme choice is applied before the app starts and persists locally.

Use the shared `Action`, `SectionHeading`, `Photo` and `Disclosure` primitives when their behavior matches. Feature-owned components keep product and brand copy out of generic UI. Menu rows, prices and category filters all read the same catalog. The waitlist feature owns its form and adapter interface.

The sticky header and mobile waitlist CTA remain separate from page content. The mobile CTA includes safe-area clearance and disappears while a form or theme control has focus. The page reserves bottom space for the CTA. Aim for 44 CSS pixel touch targets, visible focus, clear selected state and readability at 200% zoom.
