# P1 foundation and preservation

G0 was conditionally approved for P1 in the authoritative HungryBites workspace. The approved direction uses a photography-led storefront, one optional photographic hero enhancement and local checkout review. The page composition, theme rollout, new assets and photo renderer belong to later gated slices.

## Recoverable baseline and Git

At P1 entry, Git already reported `main` at `2f6c593`, an existing remote named `origin` and untracked `docs/`, `public/`, `src/` and `tests/`. Before editing source, P1 created `.p1-baseline/pre-p1.tar.gz` from the tracked working files and nonignored untracked files. The archive has 104 entries. The baseline directory also records the original HEAD, status and SHA-256 checksum. Git metadata, dependencies, caches, build artifacts and local automation internals were outside the archive. They were not changed during preservation.

Inspect or compare a recovery in a separate directory. Keep both the archive and any current edits.

```bash
(cd .p1-baseline && shasum -a 256 -c SHA256SUMS)
recovery_dir=$(mktemp -d)
tar -xzf .p1-baseline/pre-p1.tar.gz -C "$recovery_dir"
```

Local strategy after review: continue from the existing repository. Inspect the archive and index versus the working files, and use a local topic branch for reviewable commits when authorized. If an initial source baseline commit is needed, stage a reviewed file list from the archived tree on a private baseline branch. Keep local-only tooling, secrets and source photo originals with unresolved rights outside commits. No Git initialization, branch mutation, staging or remote operation occurred in P1.

## Runtime decisions

- Keep the existing HTML navigation, menu, pantry, checkout and Lenis/GSAP behavior as the working foundation. The earlier procedural source is preserved under `docs/archive/earlier-prototype/source/`; the active dependency graph has no renderer entry point. Production assets comprise the HTML/storefront and supported motion chunks. P3 owns the focused photographic WebGL hero.
- Keep the new Nordic scopes opt-in for P2 composition. Add a root recovery boundary and focusable skip destination. Domain feature errors and drawer focus continue to use existing component boundaries.
- Validate public business configuration at startup, including optional HTTPS destinations and the addressable review-field settings. Keep all operating details pending until approved. The local review defaults omit contact and free-text fields. The existing hero and pantry images are typed generated concepts. Future verified photos need a fuller manifest and image-level clearance.

## Saved bag compatibility

The application reads v1 and v2 from the existing `hungry-bites-cart` key. A valid v1 envelope is normalized once on hydration and written as v2. Both versions validate each line, normalize `fried-rice` to `veg-fried-rice`, merge identical canonical product/variant pairs up to the existing quantity cap, and preserve Dry and Wet as separate lines. The catalog supplies product availability and the current €6.00 price. Persisted price fields and malformed, obsolete or invalid selections are discarded. Unknown version envelopes are left in storage during hydration and the browser adapter falls back to in-memory state when storage is disabled.

The older archived app only understands v1. A local rollback reusing the same browser origin would need a deliberately downgraded cart snapshot or a separate origin. The active migration and reload paths are covered by unit and Chromium tests.
