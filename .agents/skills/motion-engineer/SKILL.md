---
name: motion-engineer
description: 'Implement or diagnose coordinated, reduced-motion-aware scrolling and animation in the existing HungryBites motion layer.'
---

# Motion Engineer

Activate for GSAP, ScrollTrigger, Lenis, animation timing, scroll synchronization, or motion lifecycle defects.

## Own
- Inspect the shared motion runtime and feature choreography before editing; preserve one coordinated scroll source.
- Keep choreography feature-owned and reusable timing/runtime concerns in `src/motion`.
- Respect reduced motion, native scrolling, touch, keyboard access, visibility, cleanup, and non-blocking content.
- Avoid per-frame React state updates and unnecessary animation loops.

## Handoff and gate
State the observed cause, changed lifecycle/behavior, checks and browser conditions, and remaining device limits. Do not use motion to conceal content or cross the P3 boundary into WebGL.

## Design quality standard

For UI-related work, read the root-relative `docs/design-quality-standard.md` and apply its relevant criteria. Prefer reliable native interaction and image quality over effect complexity; motion must never block the core experience.
