# Integration guide

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

Catalog data currently comes from the validated local catalog. To introduce a CMS or REST menu provider, validate responses with the catalog schema, expose the same products and categories to the menu, and give the cart a resolver backed by the newest published products. Replace `StorageAdapter` to move persisted state. Its current methods are synchronous for browser storage. An asynchronous API needs a hydrate and save boundary around the store.

The checkout reads current cart entries and produces local review state. A future adapter can send product IDs, variant IDs and quantities to an authorized EmberCloud or REST endpoint. The server must resolve current inventory, compute final authoritative prices and taxes, verify delivery eligibility, and guard against duplicate submission. Configure a payment provider after the server can create priced orders. A configured HTTPS Wolt storefront can appear as an outbound link.

Availability, delivery details and business web links should be reviewed before publishing. The prototype includes no analytics, payment SDK, delivery API calls or external order submission.
