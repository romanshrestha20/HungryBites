# Proposed module layout

App composition follows PLAN §3. Create a module only when its required slice has code or content.

```text
src/
  app/                 Page sections, providers, ordering composition
  config/              Public brand, operations, feature eligibility inputs
  features/
    navigation/        Header and responsive order bar
    hero/              HTML hero and optional enhancement registration
    featured-products/ Curated IDs and signature card layout
    how-it-works/      Three service steps
    menu/              Catalog, dish mapping, filters, product and option controls
    kitchen/           Story and approved kitchen evidence
    pantry/            Chilly Oil spotlight and ingredient presentation
    promotions/       Conditional display-only launch offer
    reviews/          Conditional verified review display
    packaging/        Approved packaging presentation
    delivery/         Pickup/delivery facts and proposed zones
    faq/              Service answers and disclosure composition
    cart/             Domain store, bag, persistence contract
    checkout/         Local fulfillment review
    footer/           Brand and confirmed contact links
  experience/         Small canvas, image plane, texture lifecycle, quality
  motion/             Scroll coordinator, snapshots and shared timing
  shared/             Accessible controls, responsive photos, generic visual types
  infrastructure/     Browser storage implementation
  styles/             Semantics, themes, typography
```

Early slices reuse the existing entry points for nav, hero, menu, pantry, delivery, cart, checkout and footer. Contact can remain a composition of configured footer and delivery details. Offer and review modules enter only when eligibility behavior and fixture tests have a consumer. The renderer begins with one hero composition. See [boundary contracts](module-boundaries.md) and HB-ARCH-01–06.

The current accepted pre-launch tree has no `src/experience` implementation. The older procedural renderer and its app wrapper are retained only under `docs/archive/earlier-prototype/source/`; the `src/experience` module is reserved for the later photographic renderer.
