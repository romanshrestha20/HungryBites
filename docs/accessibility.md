# Accessibility

P2 uses semantic landmarks, a skip link, native links/buttons, labeled theme and waitlist controls, visible keyboard focus and native `details`/`summary` FAQ disclosures. The responsive mobile CTA reserves bottom space and becomes non-interactive when an email field or theme selector is focused.

Light and dark theme token pairs are checked for 4.5:1 text and control contrast and 3:1 focus contrast. The Playwright suite runs axe-core against both theme states and exercises reduced motion. The mobile FAQ and waitlist field have browser focus/overlap checks.

The waitlist email input uses native type, required and max-length validation. The default adapter sends no network request and saves no address. Status text confirms that no signup was recorded. No cart dialog is mounted on the page; the preserved cart component still owns focus and Escape behavior if ordering is separately reauthorized later.

Automated checks were run in Chromium. Physical-device, screen-reader and cross-browser review remain outstanding; the current evidence does not claim WCAG certification.
