# Photo renderer and motion lifecycle

**Proposed first integration:** one opt-in or idle-loaded hero photograph enhancement on capable desktop devices, with native HTML as the compact default. P3 proves the hero before a second use is considered. P4 uses ordinary HTML crossfades for dishes and oil. HB-3D-01–06 and HB-MOT-01–02.

| Step | Behavior |
| --- | --- |
| Static arrival | Render a responsive picture at its declared aspect ratio with HTML headings, actions and labeling intact. Warm crop, focal point and contrast are defined in the hero. |
| Eligibility | Wait for the responsive hero to settle, intersection, visible tab and motion/data preferences before loading WebGL. Use one lazy canvas for the approved composition and avoid per-product remounts if extended later. |
| Texture readiness | Resolve a device-appropriate local variant from the same manifest. Match crop, aspect and color with a single responsive UV transform and sRGB input. Fade only after texture decode and first rendered frame. The HTML photo remains mounted underneath. |
| Interaction | Orthographic plane and a small bounded depth, pan or scale transform. Use at most a second plane for an approved crossfade. Pointer and scroll inputs are decorative and disable with preference or capability. |
| Degradation | Fall back on context loss, image errors or a sustained frame budget breach. Pause invalidation offscreen and in hidden tabs. Attempt bounded recovery after context restoration; preserve fallback if recovery fails. |
| Disposal | Isolate texture ownership in the renderer and keep a bounded cache of current and incoming textures. Dispose only owned, unreferenced GPU textures and subscriptions on replacement/unmount. Return to HTML on unmount or switch-off. |

## One coordinated motion lifecycle

Use GSAP’s ticker as the enhancement clock. Set Lenis auto RAF off. Step Lenis once per tick using milliseconds, update ScrollTrigger through its scroll notification and publish the resulting scroll snapshot. When no Lenis instance exists, sample native scroll deltas at the next scheduled frame. Use GSAP context-local section effects and one R3F demand-render loop invalidated only by a changed scroll/pointer/texture/frame state. Keep interpolation in refs. Idle frames have no canvas work. Reduced motion keeps HTML and native scroll and skips the enhancement. Cleanup removes ticker subscription, GSAP context, ScrollTrigger registrations, scroll/pointer observers and context listeners. [Lenis coordination](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger), [R3F demand rendering](https://r3f.docs.pmnd.rs/advanced/scaling-performance)

Use a lightweight browser test for context loss, restoration and idle draw count. Verify actual photo parity at comfortable desktop and compact widths, plus slow texture arrival and decode errors. The procedural world is a reference for lifecycle ideas and is outside the proposed renderer.
