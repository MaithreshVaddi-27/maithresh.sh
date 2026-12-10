# 07 — Animation & Interaction Recommendations

Date: 2026-12-10 · Scope: motion inventory audit + fixes applied this cycle. No content changes.

## Motion inventory (verified in code)

| Mechanism | Location | Reduced-motion gate |
|---|---|---|
| Scroll-progress bar (`animation-timeline: scroll()`) | `monograph.css` `.header-progress` | **Was ungated — fixed this cycle** (wrapped in `prefers-reduced-motion: no-preference`) |
| JS scroll-progress writes (fallback) | `Navbar.jsx` scroll effect | **Was ungated — fixed** (skipped when reduced-motion matches) |
| JS smooth scrolling | `Navbar.jsx` `scrollAndFocusSection` + desktop retry | **Was hardcoded `smooth` — fixed** (behavior chosen by `matchMedia`) |
| Hero settle keyframes (460/540/420ms) | `monograph.css` hero block | ✓ killed in reduce block, delays zeroed |
| Signal draw (620ms) | `monograph.css:497` | ✓ killed + dashoffset end-state forced |
| Contrib cell staggered enter / bar rise | `monograph.css` contrib block | ✓ in kill-list, `opacity:1!important` end-state |
| View-timeline reveals (rows, section rules) | `monograph.css` `@supports (animation-timeline: view())` | ✓ doubly gated (`no-preference` + `@supports`) |
| View Transitions (180ms named) | `viewTransition.js` + CSS | ✓ JS checks preference before starting |
| auto-animate (drawer, grids) | `useAutoAnimateReducedMotion.js` | ✓ `setEnabled` synced to live media changes |
| ~25 CSS transitions + press scale | throughout `monograph.css` | ✓ blanket `transition:none!important` (`*`) in reduce block |
| Astryx-internal keyframes (StatusDot pulse, Skeleton shimmer, Spinner) | library internals | **Was uncovered — fixed** (blanket `animation-duration:0.01ms; iteration-count:1` on `*` in reduce block) |

## Fixes applied this cycle

1. **Scroll-progress timeline gated** — `@supports` block wrapped in `@media (prefers-reduced-motion: no-preference)`.
2. **JS smooth scroll gated** — `scrollAndFocusSection` and the desktop lazy-anchor retry now pick `auto` under reduced motion instead of forcing `smooth` over the CSS override.
3. **JS progress writes gated** — fallback `--scroll-progress` writes skipped when reduced-motion matches (scrollspy rect work unchanged).
4. **Blanket animation end-state rule** — catches Astryx-internal animations the class list can't reach. Verified by emulation: StatusDot `animation-duration` computes to `1e-05s`, hero headline opacity stays `1` (fill end-states hold), chip transitions `0s`.

## Recommendations evaluated, not implemented

- **Roving-focus heatmap grid** (per-cell tab stops): correct pattern long-term, but replaces a verified single-tab-stop + arrow-key + live-readout design (D2) with a large interaction rewrite. Current pattern works with keyboard; role corrected `img → group` this cycle. Revisit only if SR-user testing demands it.
- **More scroll-linked reveals**: rows/rules/headers already animate on view timelines. Additional scrub effects (parallax, pinned sections) were considered and rejected — decorative motion on a dense engineering portfolio hurts scanability.
- **Merging the three typography rules** (`.editorial-heading`/`.section-title`/`.hero-headline` share family/optical/tracking): cascade-risk outweighs the ~6 lines saved. Documented, left as-is.
- **Removing `!important` on `.contrib-cell.is-dimmed`**: specificity analysis suggests it would still win, but verifying requires legend-hover runtime state; risk/benefit unfavorable. Left as-is.

## Interaction states verified this cycle

- Hover/focus parity on nav links (D2) unchanged; `(hover:none)` neutralization list current after Token migration (`.astryx-token:hover` included).
- Monthly bars are true toggles (`aria-pressed`, click-to-pin) — unchanged.
- Drawer: opens, links ≥44px targets, activation scrolls + focuses destination (D2), Escape returns focus (code-verified).
