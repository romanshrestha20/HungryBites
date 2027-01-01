# Static deployment

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

Run `pnpm install --frozen-lockfile` and `pnpm build` on the supported Node and pnpm versions. Publish the contents of `dist/` to a static HTTPS host. The site uses section anchors on one page. No web server routes or secrets are required. Verify the base path with your host if publishing under a subdirectory.

Serve hashed JS, CSS and font assets with long-lived cache headers. Revalidate `index.html` so clients pick up new deploys. Version imagery URLs or revalidate these assets when replacing them. Run `pnpm preview` for local checks of the static build.

Confirm business and fulfilment content, photography rights and approved recipes before public release. The current checkout is designed for prototype review.

The pnpm content store is scoped to the project in `pnpm-workspace.yaml`. The workspace preapproves only esbuild’s install script. An install needs package-registry access and the first browser setup needs access to Playwright’s browser distribution.
