# Modern Kathmandu 2.0 tokens

The live theme variables are in [`tokens.css`](../../src/styles/tokens.css) and [`themes.css`](../../src/styles/themes.css). Components consume semantic values. Light is the default brand experience; dark and system are persistent visitor choices. System follows `prefers-color-scheme` and updates when the OS changes. A small inline bootstrap applies the choice before React paints.

| Semantic token | Light | Dark |
|---|---|---|
| Background | `#FFFBF5` | `#17181C` |
| Surface | `#FFFFFF` | `#24252A` |
| Elevated surface | `#F5EBDD` | `#2E3036` |
| Primary text | `#1E1B18` | `#FFFBF5` |
| Secondary text | `#625B54` | `#B8B4AF` |
| Brand accent | `#E85D2A` | `#FF7948` |
| Freshness | `#3A7D5C` | `#82C9A0` |
| Border | `#E8DED3` | `#383A40` |
| Golden accent | `#F59E42` | `#FFB65C` |

## Gradients

- Hero: light `#FFFBF5` to `#FFE4CC`; dark `#17181C` to `#59301F`.
- CTA: light `#E85D2A` to `#F59E42`; dark `#FF7948` to `#FFB65C`.
- Freshness: light `#E5F3E9` to `#B8DFC7`; dark `#1D3027` to `#315A43`.
- Section transition: light `#FFFFFF` to `#F5EBDD`; dark `#17181C` to `#2E3036`.

## Typography

Bricolage Grotesque is self-hosted for hero and heading weights 800/700 and product names 600. DM Sans is self-hosted for body 400, navigation 500, buttons 600 and prices 700. No remote font request is required.

## Accessibility

CSS theme-transition duration is 250–300 ms and is reduced by the global reduced-motion rule. The contrast test reads token declarations and requires 4.5:1 for body, secondary and button-label text pairs, plus 3:1 for focus against adjacent surfaces. Automated axe checks run in Playwright for both themes. These checks are evidence for the tested page, not a WCAG certification.
