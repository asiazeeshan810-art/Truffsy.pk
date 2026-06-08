---
name: Framer useScroll parallax freezes in Canvas iframe
description: Why scroll-linked parallax appears "dead" in artifacts previewed inside the non-scrolling Canvas iframe, and what to use instead.
---

Scroll-linked motion via framer-motion `useScroll({ target })` → `useTransform` can appear
completely frozen (no movement) when the artifact is viewed inside the workspace **Canvas
iframe**, which renders at a fixed size and does not scroll. `scrollYProgress` never
advances, so the parallax transform stays at its initial value. It is also commonly
accompanied by the dev warning: "Please ensure that the container has a non-static
position…".

**Why:** Canvas embeds the artifact in a fixed-dimension, non-scrolling iframe, so there is
no scroll progress to drive the transform. Users iterating in Canvas then report
"the animations/movement are gone" even though the code is technically correct in a normal
scrolling browser tab.

**How to apply:** For motion that must be visible in Canvas previews, do not rely solely on
scroll-position. Use scroll-*independent* motion — viewport-triggered entrance animations
(`useInView` + `whileInView`) and/or continuous CSS keyframe animations (e.g. a slow
ken-burns drift) gated behind `prefers-reduced-motion` / `useReducedMotion`. Keep these as
the source of visible movement; treat scroll parallax as an optional enhancement only.
