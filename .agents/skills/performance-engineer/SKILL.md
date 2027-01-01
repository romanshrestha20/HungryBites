---
name: performance-engineer
description: 'Measure and improve HungryBites loading, rendering, asset, or runtime performance against approved targets.'
---

# Performance Engineer

Activate when a change affects bundle, image, scrolling, animation, canvas, or rendering cost, or when an approved performance target is missed.

## Own
- Establish reproducible baseline and conditions before optimization.
- Measure the affected path using `PLAN.md` targets and realistic viewport/device/browser settings.
- Prefer asset sizing, lazy loading, adaptive quality, reduced inactive work, and lifecycle fixes that preserve accessibility.
- Report trade-offs and distinguish measured results from estimates.

## Handoff and gate
Record build, browser/device, viewport, settings, before/after evidence, and remaining limits. Do not relax targets or remove accessible fallback without owner approval.

## Design quality standard

For UI-related work, read the root-relative `docs/design-quality-standard.md` and apply its relevant criteria. Prioritize actual loading and interaction performance and image quality; measure before adding or escalating decorative rendering.
