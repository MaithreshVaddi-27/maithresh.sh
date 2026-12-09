# Animation, Micro-Interaction & Performance Review

> Scope: `src/styles/monograph.css`, `src/styles/tokens.css`, `src/utils/viewTransition.js`, `src/features/*`, `src/components/layout/Navbar.jsx`.

## 1. What Currently Works Well
- `@formkit/auto-animate` is used cleanly for the mobile drawer (`Navbar.jsx:25`), archive expand/filter (`FeaturedSystems.jsx:28-29`), and contribution view switch (`BackgroundAndContact.jsx:52`).
- `runViewTransition` (`src/utils/viewTransition.js`) checks `prefers-reduced-motion: reduce` before calling `document.startViewTransition`.
- `monograph.css:1346-1395` has a comprehensive `@media (prefers-reduced-motion: reduce)` block disabling animations, delays, and hover transforms.
- Scroll-driven progress bar (`header-progress`) uses `transform: scaleX(...)` (GPU-composited) with CSS `animation-timeline: scroll()` progressive enhancement.

## 2. Issues & Polish Opportunities

1. **Missing `box-shadow` / subtle lift & accent indicator on `.system-row` hover (`monograph.css:575-612`):**
   - Currently `.system-row:hover` only changes `border-bottom-color`, `.metric-box` background, and `.system-icon` border.
   - Notice in `@media (max-width: 760px)` (`monograph.css:1261-1267`) and `@media (prefers-reduced-motion: reduce)` (`monograph.css:1384`), there are leftover rules referencing `.system-row::before` and `.system-row:hover .system-row-inner` that aren't even defined!
   - Opportunity: Add a clean left accent rail (`::before` or border-left indicator via `transform: scaleY` + `opacity` — GPU-composited) on `.system-row` hover/focus-within, and a subtle `transform: translateX(4px)` on `.system-row-inner` (already accounted for in the existing mobile & reduced-motion overrides!).
2. **`.specimen-card` & `.tech-chip` micro-interactions (`monograph.css:328-338`, `687-710`):**
   - `.specimen-card:hover` only changes border color, even though `reduced-motion` (`line 1383`) already has `.specimen-card:hover .specimen-portrait img`. Adding a subtle `transform: scale(1.015)` on `.specimen-portrait img` on hover (with `transition: transform var(--duration-panel) var(--ease-editorial)`) makes the hero card feel tactile.
   - `.tech-chip` can get a subtle `transform: translateY(-1px)` + background shift on hover (guarded by `prefers-reduced-motion`).
3. **Interactive SVG & Bar Chart polish (`monograph.css:970-1060`):**
   - `.contrib-cell:hover` currently only changes `stroke`. Adding a subtle `transform: scale(1.18)` on `.contrib-cell:hover` (already guarded in `reduced-motion` line 1387!) gives crisp tactile feedback when inspecting individual days.
   - `.contrib-legend-swatch:hover` can scale `1.18` (already guarded in `reduced-motion` line 1389!).
4. **Navbar brand glyph hover (`monograph.css:79-85`):**
   - `reduced-motion` line 1386 already references `.brand-mark:hover .brand-glyph`! Adding a subtle `transform: rotate(-6deg) scale(1.06)` transition on `.brand-mark:hover .brand-glyph` completes that interaction cleanly.
5. **Performance check:**
   - All proposed transitions/animations operate strictly on `transform`, `opacity`, `border-color`, and `background-color` — zero layout thrashing (`width`/`height`/`margin`/`top`/`left` are never animated).
   - Zero new dependencies added.
