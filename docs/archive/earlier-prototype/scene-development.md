# Scene development

> Reference for the earlier procedural prototype. Use the [photo-first P0 package](../../architecture/architecture-overview.md) for revised scope and design.

1. Set a scene ID in the page chapter configuration and use it on a DOM region through `data-scene-anchor`.
2. Implement a component using the engine’s `SceneProps`. Read the subject and ingredient as content identifiers. Keep world coordinates close to the origin and use the provided reduced-motion flag for frame-based movement.
3. Register a component, camera position and target in `experience/scenes/registry.tsx`. Use a lazy import for complex scenes.
4. Provide a corresponding static image or page illustration with useful equivalent text. Walk through capability failure and context recovery in the browser.

The Spark gathers a seeded set of spice fragments before handing control to the steam treatment. The Steam offers a photographic view and a procedural 3D plate. The Kitchen maps the selected product to a composition. The Craft lights up the currently selected ingredient around the jar. The Journey closes a takeaway box over a stylized street diagram.

Use existing instanced geometry, tableware and shadow building blocks. Register other restaurants’ scene components against the same engine contract.
