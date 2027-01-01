# Decision 0004: P2 baseline stabilization

## Status

Implemented locally for owner review. The accepted P2 history is being advanced from the local bootstrap-only `main` branch without rewriting prior commits. Remote `main` does not yet exist; the GitHub default branch remains `p2/kathmandu-prelaunch` at `07f6d92`.

## Repository and CI

- Commit the verified P2 work in small Conventional Commit slices, then fast-forward local `main` from the existing P2 history. Keep existing topic history intact.
- Run frozen pnpm installation, typecheck, ESLint, Vitest, Chromium Playwright and production build in GitHub Actions for `main` and P2 branches.
- Do not force-push. Preserve any ignored recovery archive and private photo source/license material outside commits.

## Menu selection contract

- App composition owns the selected product and current menu filter because both the menu and signature feature can change them.
- Selecting a category retains the current product when it is present in that result. Otherwise, select the first product in the filtered result so the selected row and preview stay together.
- Signature links restore the full catalog view and select their target before the hash destination is resolved.
- The dedicated Vegetarian filter is limited to the two products explicitly named Veg. Momo and Veg. Fried Rice. Other recipes remain unclassified until their ingredient information is verified.

## Dormant procedural source

The procedural `SceneLayer`, scenes, generated food geometry, particles, tableware and stage-geometry hook are archived under `docs/archive/earlier-prototype/source/`. They are outside the TypeScript build and active import graph. The current page continues to render the HTML/photo implementation with no Canvas. Three.js, React Three Fiber and Drei remain installed for the separately gated photographic renderer; restoring procedural food geometry is not part of P3.

## Verification

Current commands and actual P2.1 results are recorded in [progress.md](../../../progress.md). The workflow itself is only verified locally until it runs on GitHub; local shell access to GitHub was unavailable during this pass.
