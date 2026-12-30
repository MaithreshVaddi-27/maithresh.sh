# ~/maithresh Design System — Systems Monograph

**Version:** `4.1.1`
**Foundation:** React 19 + Astryx (`@astryxdesign/core@0.7.17`, `@astryxdesign/theme-neutral@0.7.17`) + Vite 8 + `@formkit/auto-animate` + `lucide-react`
**Typography:** Newsreader Variable (optical editorial serif) · Inter · JetBrains Mono (`tabular-nums slashed-zero`, `text-wrap: balance/pretty`)
**Dual-Mode Palette:** Adaptive OS Light / Dark with top-bar toggle — **Dark:** Warm Obsidian (`#0b0d11`), Bone Ink (`#f4f2ed`), Cobalt (`#2563eb` / `#60a5fa`); **Light:** Archival Paper (`#f8f6f1`), Ink (`#111318`), Cobalt (`#1d4ed8`).

> **Live Sources:** Live site at `https://maithresh.pages.dev/`. Astryx theme overrides live in `src/theme/monographTheme.js`, zero-FOUC fallbacks and the universal `[data-astryx-theme]` token bridge live in `src/styles/tokens.css`, layout/motion/contrast/print rules live in `src/styles/monograph.css`, and machine-readable tokens live in `design-system/tokens.json`.

---

## 1. Design Philosophy

Systems Monograph combines two complementary disciplines:

1. **Editorial Monograph Hierarchy:** Optical serif headings (`Newsreader Variable`), asymmetric hero framing, generous measure (`58ch–78ch`), and 1px hairline-divided ledgers instead of monotonous card grids.
2. **Systems Engineering Rigor:** Numbered repository specifications (`SYS-01` through `SYS-05`) placed directly after the hero, followed by the interactive pipeline trace, automation breadth, stack inventory, and credentials.

---

## 2. Color, Contrast & Universal Theme Bridge

All accent surfaces use Cobalt Blue rather than green, pink, purple, or violet. Semantic amber and red remain reserved for warning, recovery, and abstain/error states.

| Role Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
| `--obsidian` (`--color-background-body`) | `#f8f6f1` | `#0b0d11` | Primary page canvas |
| `--surface` (`--color-background-surface`) | `#ffffff` | `#11141b` | Workbench, specimen panel, ledger cells |
| `--surface-elevated` (`--color-background-card`) | `#f1eee7` | `#141821` | Interactive chips and secondary controls |
| `--ink-primary` (`--color-text-primary`) | `#111318` | `#f4f2ed` | Primary headings and copy (>16:1 on canvas) |
| `--ink-secondary` (`--color-text-secondary`) | `#475569` | `#a1a8b5` | Subtitles and secondary prose (>6:1 on canvas) |
| `--cobalt-500` (`--color-accent`) | `#1d4ed8` | `#2563eb` | Primary CTA fill (`var(--color-on-accent)` foreground: `6.70:1` light / `5.17:1` dark) |
| `--cobalt-400` (`--color-text-accent`) | `#1d4ed8` | `#60a5fa` | Active pipeline stages, metrics, links, focus ring |
| `--hairline` (`--color-border`) | `#d8d2c7` | `#202634` | Structural dividers and grid borders |
| `--hairline-strong` (`--color-border-emphasized`) | `#64748b` | `#64748b` | Hover/active borders (≥3:1 non-text) |
| `--inset` | `#f3f0e8` | `#0d1016` | Dual-mode metric cells, stage nodes & `terminal-portrait.svg` viewport (light mode inverts + multiplies SVG) |
| `--media-icon-plate` | `#11141b` | `#11141b` | Matches baked `#11141b` tile inside `assets/project-icons/*.svg` |

**Universal `[data-astryx-theme]` bridge:** `src/styles/tokens.css` keeps `html[data-theme='dark'|'light']` fallbacks for zero-FOUC pre-mount paint, and derives every layout, wash, conduit, glow, scrollbar, and contribution heatmap token on `[data-astryx-theme]` directly from Astryx's active `--color-*` tokens via `color-mix(in srgb, ...)`. Swapping `<Theme theme={...} mode={...}>` automatically re-skins custom CSS surfaces without hardcoded hex overrides.

---

## 3. Typography & Browser Surfaces

- **Headings:** `'Newsreader Variable', Georgia, serif` with `font-optical-sizing: auto`, `font-weight: 400`, `-0.025em` tracking, and `text-wrap: balance`.
- **Prose:** `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` (self-hosted WOFF2) with `text-wrap: pretty`.
- **Specs & Metrics:** `'JetBrains Mono', ui-monospace, monospace` with `font-variant-numeric: tabular-nums slashed-zero`.
- **Browser Surfaces:** Theme-aware `::selection` (`--cobalt-500` / `--on-accent`), `caret-color: var(--cobalt-400)`, thin scrollbars, `text-underline-offset: 4px`, and `2px solid var(--cobalt-400)` `:focus-visible` rings.

---

## 4. Astryx Integration & External Assets

External stylesheets load in explicit order with zero inline `<style>` or `data:` URIs in emitted HTML/CSS:

1. `src/styles/tokens.css` (linked directly from `index.html`; `@font-face`, zero-FOUC fallbacks, `[data-astryx-theme]` bridge)
2. `@astryxdesign/theme-neutral/theme.css` (via `src/astryx-themes.js`; unused `fonts.css` virtual-emptied in `vite.config.js`)
3. `@astryxdesign/core/reset.css` and `@astryxdesign/core/astryx.css` (in `src/app/main.jsx`)
4. `@fontsource-variable/newsreader/opsz.css` & `opsz-italic.css` (in `src/app/main.jsx`)
5. `src/styles/monograph.css` (component, telemetry, high-contrast, reduced-motion, and print overrides)

UI primitives (`Theme`, `Heading`, `Text`, `Link`, `Button`, `Badge`, `Icon`, `IconButton`, `StatusDot`, `Skeleton`, `Spinner`, `TabList`, `Tab`, `SegmentedControl`, `MetadataList`, `Token`, `CodeBlock`, `CommandPalette`, `Drawer`, `MobileNav`, `HStack`, `VStack`, `Divider`) are imported per component from `@astryxdesign/core/*`.

---

## 5. Motion, Loaders, High Contrast & Print

- **Theme Motion & Focal Trace:** `monographTheme` sets `motion: { tempo: 0.85, character: 'crisp' }`. Workbench tab switches use progressive `document.startViewTransition` (`src/utils/viewTransition.js`), while simulations draw the SVG signal conduit (`620ms`) and cascade across 4 stages (`110ms` steps) with `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Lazy Section Loading & Prefetching:** Each below-the-fold section owns its own `<Suspense>` boundary backed by Astryx `<Skeleton>` placeholders (`SectionSkeleton.jsx`), warmed via `requestIdleCallback` and nav hover/focus (`src/utils/sectionLoaders.js`, Save-Data guarded). `@formkit/auto-animate` smooths Extended Systems Archive category filtering.
- **Blueprint Hairlines + External Paper Grain:** `.hero-section` applies a 48px CSS hairline grid plus an external content-hashed `assets/illustrations/paper-grain.svg` texture calibrated per theme (`0.06` dark / `0.032` light) — verified zero `data:` URIs in `dist/`.
- **Native Cursor Preserved:** Card Cobalt radial reveal glow runs via `rAF`-throttled `pointerEffects.js` without overriding OS cursors.
- **Reduced Motion, High Contrast & Print:**
  - `@media (prefers-reduced-motion: reduce)` collapses transitions/transforms/delays while keeping dimmed heatmap spotlighting intact.
  - `@media (prefers-contrast: more)` defines separate high-contrast overrides for `html[data-theme='dark']` and `html[data-theme='light']` (plus `[data-astryx-theme]` Astryx tokens).
  - `@media print` overrides `html[data-theme='dark'|'light']` and `[data-astryx-theme]` onto crisp white paper with dark ink.

---

## 6. Brand Mark & Icons

- **Symbol (`brand/maithresh-mark-kit/`):** Verified Monolith logo masters (256×256 pure-path M-chevron + verification channel + Cobalt pillar), lockups, and `USAGE.md`.
- **Adaptive Favicon (`assets/brand/favicon.svg`):** Uses `@media (prefers-color-scheme: light)` to flip Bone `#f4f2ed` → `#0b0d11` and `#60a5fa` → `#1d4ed8` on light browser tabs.
- **UI & Brand Icons:** `monographTheme.js` maps Astryx semantic icon names onto `lucide-react` via `defineTheme({ icons })`; `src/components/icons/BrandIcons.jsx` supplies CC0 inline monochrome marks (`GitHub`, `LinkedIn`, `LeetCode`, `HackerRank`).
- **Illustrations & Project Icons:** `assets/illustrations/terminal-portrait.svg` (CSS keyframes, reduced-motion-safe), `assets/illustrations/paper-grain.svg`, and **9** palette-matched `assets/project-icons/*.svg` marks.

---

## 7. Token Governance

- **Runtime source of truth:** `src/theme/monographTheme.js` + `src/styles/tokens.css`. `design-system/tokens.json` mirrors key values for docs/tooling.
- **Heading scale lives in theme tokens** (`--text-heading-1..4-size/weight/leading` in `monographTheme.js`). Sizes/weights/leading **must be plain strings** — `light-dark()` is color-only.
- **No hardcoded component button text:** `components.button['variant:primary'].color` references `var(--color-on-accent)` and `components.token` references `--color-*` tokens directly so any swapped theme keeps readable contrast.
- **Adaptive Light / Dark:** `public/theme-init.js` (external, CSP `script-src 'self'` compliant) reads `localStorage` or OS `prefers-color-scheme` before first paint with zero FOUC; `useThemeMode` syncs `<Theme mode={mode}>` live with OS changes until overridden via the navbar toggle.
