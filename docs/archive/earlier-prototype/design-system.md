# Design system

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

The obsidian canvas, charcoal surfaces, parchment text and burnt saffron actions carry the same palette from the hero into the menu and order drawer. Bright saffron text uses a separate token for contrast. Fraunces supplies expressive display faces, DM Sans carries body copy, and JetBrains Mono marks metadata and prices.

`tokens.css` contains palette roles, focus, durations, easing, spacing, surface elevation, control targets and stacking. Style section composition through local CSS Modules. Mobile layouts keep the order and section links in a two-row header, resize the hero image separately and stack the studio and delivery layouts. Responsive CSS uses explicit media queries. `compactWidth` controls rendering quality and input behavior.

To reskin the app update semantic tokens and fonts, then verify spacing, wrapping, hover, pressed, disabled and focus states at all supported widths.
