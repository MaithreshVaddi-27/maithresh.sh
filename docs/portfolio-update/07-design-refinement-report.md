# 07 — Design Refinement Report

Date: 2026-12-10 · Method: Brave DevTools captures (1440px desktop, 390px mobile) + computed-style checks + token contrast computation. No palette, type, or copy changes made — refinements below are defect fixes and consistency repairs found by inspection.

## Defects found & fixed

### 1. Heatmap weekday labels clipped by edge-fade mask (visual bug)
- **Evidence:** desktop captures showed `Mon/Wed/Fri` rendering as `on/ed/ri`. Root cause: `.contrib-svg-scroll` edge-fade `mask-image` (16px transparent zone, added in D2) sits exactly where SVG weekday labels start (`x=0`, `gutterX=28`).
- **Fix:** `padding-left: 20px` on the scrollport so labels begin after the fade zone. One CSS line.
- **Verified:** before/after captures at 1440px (`shot-07-contact` vs `shot-07-footer-after`) — labels fully readable, no layout shift elsewhere.

### 2. Invalid `<dl>` structure in contribution metrics (semantics)
- **Evidence:** PEAK DAY tile was a `<button>` direct child of `<dl>` (invalid content model; AT may drop/mis-associate the tile), and its `aria-pressed` was driven by hover, not toggle state.
- **Fix:** tile is now `div > dt + dd` like its siblings; the preview trigger is a real `<button>` inside the value `<dd>` with a descriptive `aria-label` (`Peak day: 87 commits on …`), no `aria-pressed`. Click now previews idempotently (previous toggle-off-on-second-tap behavior conflicted with hover preview on touch).
- **Verified:** DOM check — 0 direct `<button>` children of the `<dl>`; button label present.

### 3. Interactive SVG mis-roled as image
- SVG heatmap carried `role="img"` while being focusable with keyboard handlers. Changed to `role="group"` (label + instructions retained). Cell-level roving focus evaluated and deferred (see 07-animation report).

### 4. Sections were not landmarks
- All seven `<section>` elements lacked accessible names. Added heading `id`s + `aria-labelledby` on each section (`hero-title`, `systems-title`, `workbench-title`, `automations-title`, `stack-title`, `background-title`, `contact-title`).
- **Verified:** runtime check — all 7 `aria-labelledby` values resolve to existing headings.
- Workbench tabpanel keeps `aria-label={pane.name}`: Astryx `Tab` renders no `id` (verified in DOM: `id=""`, `aria-controls` correct), so `aria-labelledby` has no target. Accepted.

## Consistency repairs (no visual change intended)

- **New-tab warnings completed:** D2 added `(opens in new tab)` accessible names to Systems/Automations buttons. This cycle added the same to the spots that lacked it: Navbar GitHub, hero Resume PDF, contact-link buttons, footer profile/resume links. Visible labels unchanged.
- **Archive toggle** gained `aria-controls="systems-archive-reveal"` + matching `id`.
- **Mobile toggle** `aria-controls` now present only while the drawer exists.
- **ErrorBoundary fallback** gained `role="alert"`.
- **Copy-email** keeps single announcement (visible label flip + sr-only status) — reviewed, accepted as intentional redundancy for sighted/SR parity.

## Token/contrast verification (recomputed this cycle)

Passing AA (≥4.5:1): `--ink-muted #848d9c` 5.8:1 on obsidian, `--ink-subtle #9aa2b1` 7.4:1, `--cobalt-400 #60a5fa` 7.65:1, white on `--cobalt-500 #2563eb` 5.17:1, warning 11.4:1, semantic error `#ef4444` ≈5.06:1 at 14px (AA pass, narrow margin on tinted active backgrounds).

Known accepted risks (unchanged, documented since D1):
- Contribution ramp level-0/level-1 vs surface: 1.30:1 / 2.11:1 for non-text graphical discrimination (WCAG 1.4.11). Mitigated by the text inspector readout for every cell; ramp steps distanced ≥1.41:1 from each other in D1.
- Hairline separators ~1.2:1 — decorative by intent; `@media (prefers-contrast: more)` boosts them.
- Footer links 26px targets / legend swatches 24px: pass WCAG 2.5.8 AA minimum (24px), not 44px AAA; coarse-pointer rules raise interactive targets to 44px.

## Observations left as-is

- **Dual nav underline moment:** one mid-scroll capture showed Background + Contact both underlined. Scrollspy stores a single current hash, so this is likely a capture during smooth-scroll transition; not reproduced deterministically. Logged as minor/unverified, no change made.
- **Typography rule triplication** (`.editorial-heading` / `.section-title` / `.hero-headline`): left unmerged — cascade risk exceeds value (see animation report).
- **Palette/type/layout:** no changes. D1 token governance (AA floors, heading scale) re-verified intact; captures at 1440/390 match pre-cycle rendering apart from fix #1.
