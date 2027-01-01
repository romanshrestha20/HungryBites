# Testing

Run the P2 release checks from the workspace root:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
```

Vitest checks the catalog, exact price list, category and Vegetarian filtering, selected preview transitions, cart migration and malformed storage recovery, theme token contrast and waitlist adapter states. Playwright checks responsive layout at 320, 375, 390, 768, 1024, 1440 and 1920 px, exact menu content, selected-row synchronization, signature links after filtering, signature mapping/placeholders, theme persistence/system changes, waitlist validation without network traffic, untouched legacy bag data, keyboard FAQ, reduced motion and no-WebGL fallback. Axe runs against light and dark states.

The E2E command starts Vite on loopback port 4173 and uses the Chromium binary matching the pinned Playwright version. `.github/workflows/ci.yml` runs frozen pnpm installation, typecheck, lint, Vitest, Chromium Playwright and production build on pushes and pull requests. Browser rendering and screenshots should be reviewed at representative desktop/mobile sizes. Firefox, WebKit, physical devices, screen readers and field performance remain outside the P2 evidence.
