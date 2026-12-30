# ~/maithresh Design System — Systems Monograph

**Version:** `4.0.0`
**Foundation:** React 19 + Astryx (`@astryxdesign/core@0.7.17`, `@astryxdesign/theme-neutral@0.7.17`) + Vite 8 + `@formkit/auto-animate` + `lucide-react`
**Typography:** Newsreader Variable (optical editorial serif) · Inter · JetBrains Mono (`tabular-nums slashed-zero`, `text-wrap: balance/pretty`)
**Dual-Mode Palette:** Adaptive OS Light / Dark with top-bar toggle — **Dark:** Warm Obsidian (`#0b0d11`), Bone Ink (`#f4f2ed`), Cobalt (`#2563eb` / `#60a5fa`); **Light:** Archival Paper (`#f8f6f1`), Ink (`#111318`), Cobalt (`#1d4ed8`).

> **Live Sources:** Live site at `https://maithresh.pages.dev/`. Astryx theme overrides live in `src/theme/monographTheme.js`, layout and motion rules live in `src/styles/monograph.css`, and machine-readable tokens are stored in `design-system/tokens.json`.

---

## 1. Design Philosophy

Systems Monograph combines two complementary disciplines:

1. **Editorial Monograph Hierarchy:** Optical serif headings (`Newsreader Variable`), asymmetric hero framing, generous measure (`58ch–78ch`), and 1px hairline-divided ledgers instead of monotonous card grids.
2. **Systems Engineering Rigor:** Numbered repository specifications (`SYS-01` through `SYS-06`) placed directly after the hero, followed by the interactive pipeline trace (`FIG 01`), automation breadth, stack inventory, and credentials.

---

## 2. Color & Contrast System

All accent surfaces use Cobalt Blue rather than green, pink, purple, or violet. Semantic amber (`#fbbf24`) and red (`#ef4444`) remain strictly reserved for warning, recovery, and abstain/error states.

| Token | Value | Role |
| :--- | :--- | :--- |
| `--obsidian` | `#0b0d11` | Primary page canvas |
| `--surface` | `#11141b` | Workbench, specimen panel, ledger cells |
| `--surface-elevated` | `#141821` | Interactive chips and secondary controls |
| `--ink-primary` | `#f4f2ed` | Primary headings and copy (>16:1 on canvas) |
| `--ink-secondary` | `#a1a8b5` | Subtitles and secondary prose (>7.5:1 on canvas) |
| `--cobalt-500` | `#2563eb` | Primary button fill (`#ffffff` foreground, 5.17:1 AA contrast) |
| `--cobalt-400` | `#60a5fa` | Active pipeline stages, metrics, links, focus ring |
| `--hairline` | `#202634` | Structural dividers and grid borders |
| `--hairline-strong` | `#64748b` | Hover/active borders (4.09:1 on canvas, meets 3:1 non-text) |

---

## 3. Typography & Browser Surfaces

- **Headings:** `'Newsreader Variable', Georgia, serif` with `font-optical-sizing: auto`, `font-weight: 400`, and `-0.025em` tracking.
- **Prose:** `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` (self-hosted WOFF2).
- **Specs & Metrics:** `'JetBrains Mono', ui-monospace, monospace` with `font-variant-numeric: tabular-nums`.
- **Browser Surfaces:** Custom `::selection` (`rgba(37, 99, 235, 0.38)`), `caret-color: #60a5fa`, thin scrollbars, `text-underline-offset: 4px`, and `2px solid #60a5fa` `:focus-visible` rings.

---

## 4. Astryx Integration & External Stylesheets

External styles load in explicit order:

1. `src/styles/tokens.css` (linked directly from `index.html` for instant obsidian substrate, `@font-face`, and CSS custom properties)
2. `@astryxdesign/theme-neutral/theme.css` (pulled in via `src/astryx-themes.js`; defines the base tokens the monograph theme overrides)
3. `@astryxdesign/core/reset.css` (in `src/app/main.jsx`)
4. `@astryxdesign/core/astryx.css` (in `src/app/main.jsx`)
5. `@fontsource-variable/newsreader/opsz.css` & `opsz-italic.css` (in `src/app/main.jsx`)
6. `src/styles/monograph.css` (component and layout overrides after Astryx base rules)

UI primitives (`Theme`, `Heading`, `Text`, `Link`, `Button`, `Badge`, `Icon`, `StatusDot`, `Skeleton`, `Spinner`, `TabList`, `Tab`, `HStack`, `VStack`, `Divider`) are imported per component from `@astryxdesign/core/*`, paired with tree-shaken `lucide-react` vectors via `<Icon icon={...} />`.

---

## 5. Motion, Loaders & Accessibility

- **Theme Motion & Focal Trace:** `monographTheme` sets `motion: { tempo: 0.85, character: 'crisp' }` in `defineTheme`. Switching tabs in `ArchitectureWorkbench` uses a progressive `document.startViewTransition` helper (`src/utils/viewTransition.js`), while simulations animate an SVG signal conduit (`620ms`) and cascade across 4 stages (`110ms` steps) with `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Lazy Section Loading & Prefetching:** Each below-the-fold section owns its own `<Suspense>` boundary backed by Astryx `<Skeleton>` placeholders (`SectionSkeleton.jsx`), warmed via `requestIdleCallback` and nav-link hover/focus (`src/utils/sectionLoaders.js`, Save-Data guarded). `@formkit/auto-animate` smooths Extended Systems Archive category filtering.
- **Scroll Progress & Reveals:** CSS `animation-timeline: scroll()` drives the 2px header progress bar, and `@supports (animation-timeline: view())` adds subtle scroll entrance under `@media (prefers-reduced-motion: no-preference)`.
- **Pointer-Safe Hover:** Outer hitboxes stay stationary; only inner rows (`translateX(4px)`) or borders respond.
- **Reduced Motion & High Contrast:** `@media (prefers-reduced-motion: reduce)` removes transforms, keyframe entrances, and stagger delays while keeping opacity and color state changes intact; `@media (prefers-contrast: more)` raises divider and border opacity cleanly.
- **Data Visualizations & Discovery:** The GitHub contribution telemetry panel pairs a `SegmentedControl` view switcher (`12M Matrix`, `90D Zoom`, `Monthly Bars`) with live computed KPIs (total, active days, longest streak, peak day), month/weekday axes, interactive day inspection, legend intensity spotlighting, scroll-triggered SVG column cascades (bypassed under reduced motion), and progressive live GitHub refresh (`AbortController`, `saveData` check). `/llms.txt` and `/.well-known/ard.json` provide machine-readable portfolio indexing.

---

## 6. Brand Mark — Verified Monolith

- **Symbol (`assets/brand/maithresh-mark.svg`):** 256×256 pure-path letterform (`#f4f2ed` 60° M-chevron + 20-unit verification channel + `#60a5fa` Cobalt anchor pillar).
- **Small-Size Cut (`assets/brand/maithresh-mark-kit/favicon-master.svg`):** Widened 24-unit channel for 16–48px browser tabs and favicons.
- **Full Kit (`assets/brand/maithresh-mark-kit/`):** Includes outlined horizontal and stacked lockups (`maithresh-mark-horizontal.svg`, `maithresh-mark-stacked.svg`), black, white/reversed, and Cobalt monochrome (`#2563eb`, `#60a5fa`) masters, plus PWA and favicon outputs in `assets/brand/`. See `assets/brand/maithresh-mark-kit/USAGE.md`.
- **Illustrations & Project Icons:** `assets/illustrations/terminal-portrait.svg` and all 13 `assets/project-icons/*.svg` tiles follow the same Systems Monograph palette (`#11141b` surface, `#202634` hairline, `#f4f2ed` Bone strokes, `#a1a8b5` muted details, and `#60a5fa` / `#2563eb` Cobalt highlights).

---

## 7. Token Governance (v3.5.0)

- **Source of truth at runtime is `src/styles/tokens.css` (`:root` aliases) + `src/theme/monographTheme.js`.** `design-system/tokens.json` is a synced mirror for tooling/docs — update both in the same change (no generator script; drift was the failure mode this replaces).
- **Heading scale lives in theme tokens** (`--text-heading-1..4-size/weight/leading` in `monographTheme.js`): h1 `clamp(2rem,4.8vw,4.1rem)`, h2 `clamp(2rem,3.4vw,2.75rem)`, h3 `1.375rem`, h4 `1.0625rem`, all weight 400. Astryx `Heading` has no `size` prop (0.7.17) — sizes come from tokens or it does not happen.
- **Theme token values:** colors use `[light, dark]` pairs (emitted as `light-dark()`); sizes/weights/leading/radii **must be plain strings** — `light-dark()` is color-only and invalid pairs silently collapse headings to the inherited size.
- **Success is distinct**: `--color-success` is `#64af4c` (7.2:1 on canvas). Cobalt remains accent/info/active. Do not route OK states through `accent`/`blue` aliases.
- **Semantic aliases for custom CSS:** `--semantic-warning`, `--semantic-error`, `--semantic-success` (in `tokens.css`), plus `--signal-track`, `--error-soft`, `--radius-panel` (10px), `--duration-signal` (620ms). Prefer these over hex literals in `monograph.css`.
- **Adaptive Light / Dark (`v4.0.0`):** `public/theme-init.js` (external, CSP `script-src 'self'` compliant) reads `localStorage` or OS `prefers-color-scheme` before first paint with zero FOUC; `useThemeMode` keeps `<Theme mode={mode}>` synced to OS changes until overridden via the navbar toggle.
- **Blueprint Hairlines + Grain:** `.hero-section` applies a restrained 48px hairline grid + `<500 B` inline SVG `feTurbulence` grain calibrated per theme.
- **Icons:** `monographTheme.js` maps Astryx semantic icon names onto `lucide-react` via `defineTheme({ icons })`; `src/components/icons/BrandIcons.jsx` supplies CC0 inline monochrome SVGs (GitHub, LinkedIn, LeetCode, HackerRank); **9** custom marks live in `assets/project-icons/*.svg`; `brand/maithresh-mark-kit/` holds logo masters.
- **Astryx Surfaces:** `CommandPalette` (`⌘K` / `Ctrl+K`), `Drawer` (deep-dive system architecture notes), `MobileNav` (slide-out mobile menu), and `CodeBlock` (sample trace payloads) — zero new npm dependencies.
- **Primary CTA Contrast:** `--color-on-accent` / primary button ink is `#ffffff` (`5.17:1` dark on `#2563eb`, `6.70:1` light on `#1d4ed8`).
- **Native Cursor Preserved:** Card Cobalt radial reveal glow runs via `rAF`-throttled `pointerEffects.js` without overriding OS cursors.

