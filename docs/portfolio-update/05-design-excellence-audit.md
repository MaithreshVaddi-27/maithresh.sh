# Design Excellence — Research, Audit & Recommendations

**Date:** 2026-12-10 · **Status:** Revised per owner decisions (below) — awaiting implementation approval; no site changes yet

**Revision log (2026-12-10):** Owner directed: retain the full scope (all P0–P2 recommendations, visual and correctness tracks both); R10 resolved to a **distinct success green** adapted to obsidian; R13 **approved** (90D default heatmap view on narrow/coarse screens only — widget otherwise unchanged); R18 kept as an **optional later phase**, pattern-by-pattern with before/after captures. Nothing was dropped.
**Method:** three parallel read-only audits (design tokens/visual system; UX/interaction/responsive/a11y; external portfolio research) + direct visual evidence (live-site captures at 1440px desktop and 390px mobile via Brave) + runtime verification of key claims (computed styles, font network log).
**Hard constraints honored:** Astryx stays primary; no redesign/rewrite; no new dependencies; no content/copy changes in this phase; no screenshots added; contribution heatmap kept; uncommitted work preserved (tree was clean); nothing committed/pushed/deployed from this phase yet.

---

## Executive summary

**No redesign is needed. The Systems Monograph identity is already distinctive** — bone-on-obsidian, cobalt, hairline ledgers, serif/mono specimen system. What separates it from excellent is not taste but **four mechanical defects**:

1. **The type hierarchy the code asks for does not render.** Astryx `Heading` (0.7.17) has no `size` prop; 15 `size=` usages are dead. Verified at runtime: every `h3` computes to 17px and every `h4` to 14px, against a 44px `h2` — project titles are undersized by accident, not by design.
2. **Tokens exist in three hand-copied places and have drifted**, including a latent contrast trap: docs say `--cobalt-500` is `#2563eb` (5.17:1), code defines it as `#3b82f6` (3.68:1, fails AA) — currently unused, waiting to bite.
3. **Interaction details fight the user**: hover states stick on touch (no `(hover:hover)` guard anywhere in custom CSS), heatmap arrow keys move spatially inverted, legend swatches are 14–16px targets, monthly bars are buttons with no action.
4. **Mobile hero composition**: identity line wraps raggedly, hero ledger stacks into three full-width blocks, and each project's 3-metric grid leaves an empty orphan cell in the new 2-column mobile layout.

Everything below is refinement of the existing system. Prioritized, evidence-linked, ordered by impact ÷ complexity.

---

## Strengths to preserve (verified)

- **Contrast of core pairs is excellent**: bone `#f4f2ed` on obsidian 17.38:1; secondary ink 8.13:1; white on cobalt `#2563eb` 5.17:1; cobalt-400 on canvas 7.65:1.
- **Hairline ledger discipline**: 1px rules everywhere; the `gap:1px; background:hairline` metric-grid trick is elegant and consistent.
- **Accessibility engineering is real**: skip link, global `:focus-visible`, reduced-motion block that kills animations/stagger, `prefers-contrast: more`, coarse-pointer 44px bumps for major targets, `font-optical-sizing: auto` with opsz fonts actually imported. Heading order (h1→h2→h3→h4) is clean across all sections.
- **Section order and footer are complete** (sections, profiles, resume, back-to-top).
- **Workbench View Transitions + `view()` entrances** already implement what current award sites are praised for — scoped, feature-detected in spirit, reduced-motion aware.
- **Heatmap is already cobalt** (ramp `#171c26 → #60a5fa` in tokens), not GitHub-green. External research assumed otherwise; correction: the only heatmap color problem is low-end contrast (level 0 vs panel 1.08:1), not hue.

---

## Findings by area

### Tokens & color
- `design-system/tokens.json` is orphaned: nothing imports it, no generator script exists, and its naming scheme (`color.surface.panel`) matches neither `tokens.css` (`--surface`) nor Astryx (`--color-background-surface`). Version says 3.4.0 vs package 3.0.0.
- **Cobalt off-by-one trap**: `--cobalt-500: #3b82f6` in `tokens.css:27` vs documented `#2563eb`; the real primary hides in `--cobalt-600`. Zero current uses — latent AA failure.
- **Semantic collapse**: theme sets success = info = accent = `#60a5fa`. Any future Astryx "success" surface renders cobalt. Code already routes around it (`accent`/`blue` instead of `success` in 6 call sites). Neutral's real success green computes 7.20:1 on canvas — usable if distinctness is wanted.
- **Undocumented working tokens**: `--ink-body` (main prose color), `--ink-subtle`, `--ink-strong` exist in no token file/README. `--inset` is hardcoded instead of aliased like siblings.
- **Custom CSS consumes zero Astryx tokens directly** (0 `var(--color-*)`/`--spacing-*`/`--radius-*` in 1,580 lines of `monograph.css`); warning/error hexes hardcoded 8×; two different inline-code colors for the same element type; invented untokenised colors (`#1e2534` signal track, `#fca5a5` soft red).
- **Boundary contrast**: `--hairline` 1.29:1 and `--hairline-strong` 1.88:1 vs canvas — below the 3:1 non-text threshold; adjacent surfaces differ by only 1.03–1.06:1, so depth is border-only and borders are faint. Even `prefers-contrast: more` reaches only 2.57:1.
- **Badge palette leak**: `Badge variant="blue"` renders neutral's `#253c5a/#a1caff`, a visibly different blue from site cobalt.
- "Warm obsidian" in docs describes a blue-grey ground with warm ink — fine pairing, inaccurate label.

### Typography
- **Dead `Heading size=` ×15** (verified in `Heading.d.ts` and at runtime: h3=17px, h4=14px everywhere). `Heading type="display-*"` is used zero times. `.editorial-heading` sets family/weight/tracking but no size.
- **24 `!important`** in `monograph.css`, 12 of them fighting Astryx's own heading weights. Three trackings for one display face; hero clamp in code contradicts `tokens.json`.
- No type scale in custom CSS: 42 font-size declarations, 15 values including a one-off 14.5px on the most-read prose. Astryx `Text` used only 10 times vs 19 raw `<p>`, 51 `<span>`.
- 9–11px muted labels (`--ink-muted` 5.5:1) pass AA legally but are the least legible text on the page; small-text leading mostly unset.

### Spacing, surfaces, depth
- No spacing scale in the token layer at all; Astryx `--spacing-*` consumed only via `HStack/VStack gap` props. 125 ad-hoc px values (30 distinct, incl. off-grid 13/14/15/18/22/26/34/52/68px).
- Container 1180px/28px is a magic number in no token file. Three unrelated section rhythms (68px sections, 64/72px hero, 32px rows).
- Radii: token says 6/8/12/999px; CSS actually uses 9 values — containers alone use 12px, 10px, and 8px. Pill token used zero times.
- Shadows: 4 declarations, zero tokenised; the one elevation moment (scrolled header) is an untokenised one-off. Depth is honestly flat/border-only — maintainable, but the faint borders (above) make it fragile.
- Singletons: one `backdrop-filter: blur(16px)` header, one radial top glow (untokenised rgba). Generic dark-portfolio starter elements, mitigated by the ledger system elsewhere.

### Astryx integration
Used correctly where used (14 primitives). Bypassed in the middle: 94 `<div>`, 232 classNames, hand-rolled container/cards/grids/chips. Two chip systems coexist (Astryx `Badge` for tags, custom `.tech-chip` spans with unexplained cobalt-first-two highlighting).
Verified 1:1 replacements exist in installed 0.7.17: `Card`+`Layout` (specimen/workbench frames), `MetadataList` (metric `<dl>`s), `Token`/`Badge` (tech chips), `Grid` responsive form, `Section` (section padding/dividers), `Code` (inline code), `VisuallyHidden` (skip link), `ClickableCard` (metric tiles). Not all 94 divs should die — semantic `<article>/<dl>` and animation wrappers are legitimate. Present as optional pattern-by-pattern phase, not a migration.

### Navigation & IA
- **No Contact (or email) in the sticky header**; hero CTAs omit email too. The primary email action exists only after the full heatmap section at page bottom. Highest-intent recruiter action is hardest to reach.
- **Scrollspy lies at both ends**: initial state underlines "Systems" while in hero; the contact section force-maps to "Background" (contact isn't a nav target). 140px scrollspy threshold disagrees with 84px `scroll-margin-top`.
- **Dead-anchor window**: lazy section ids don't exist until chunks mount; mobile drawer lacks focus/touch prefetch; fast activation scrolls nowhere and nothing retries.
- **One ErrorBoundary for all below-fold content**: one chunk failure removes everything including footer/contact.
- Skip-link target `<main>` has no `tabindex="-1"`.
- Sticky 68px header never shrinks when scrolled.
- Drawer: Tab escapes behind it (no containment), no scroll lock, activating a link unmounts the focused element.

### Interactions & states
- **No `@media (hover:hover)` guard**: all 31 local hover rules stick on touch tap (Astryx internals guard correctly; custom layer doesn't).
- Hover affordances on non-interactive elements (chip `<span>`s lift, stage `<div>`s paint) teach that decoration is clickable.
- **Touch targets**: legend swatches 14px (16px coarse) fail even WCAG 2.5.8 AA 24px; Astryx `sm` buttons are 28px; ≤480px workbench buttons only reach 32px.
- Global `a:active,button:active{scale(.985)}` is indiscriminate (defeated on legend swatches by higher-specificity hover scale; no tap-highlight reset).
- Focus ≠ hover in places: desktop nav underline doesn't expand on `:focus-visible`; mobile current state is color-only; legend swatches have **no focus preview** (no `onFocus`) unlike monthly bars/peak tile.
- Heatmap legend hover vs locked render identically; hovering silently overrides the locked filter.
- Monthly bar `<button>`s have **no `onClick`** — keyboard activation is a no-op. Peak-day tile conflates preview and toggle with no `aria-pressed`.
- Sim Reset unmounts itself → focus drops to body.
- No disabled/loading states; copy-email feedback has no `aria-live`.
- Identical accessible names for distinct destinations ("Repo" ×4, "Inspect" ×4, "Source Repo" ×5); new-tab links have no programmatic warning.

### Motion
- **Triple-stacked motion** on single updates: heatmap switch runs View Transition + auto-animate FLIP + cell keyframes at once; workbench tab switch runs VT + panel-enter keyframe. Competing easings = mush.
- **Contrib-cell hover is dead after reveal**: `animation-fill-mode: both` final keyframe overrides the `:hover` transform forever.
- **Reduced-motion is partial**: transitions survive everywhere (no blanket `transition:none`); `::before` hover transforms uncovered; header progress itself not excluded. Auto-animate reads the media at mount only and call sites discard `setEnabled`, so OS toggles after mount are ignored.
- Dual scroll-progress systems (JS writes `--scroll-progress` every rAF frame *and* CSS `scroll()` timeline overrides where supported) — one of them is always wasted work, plus 5 `getBoundingClientRect` + subtree `MutationObserver` per frame.
- Motion tokens defined then ignored: `--duration-trace` used 0×, ~15 duration literals elsewhere, two easing dialects (`ease` ×12 vs the cubic-bezier ×31), theme `tempo:0.85` governs only Astryx-internal motion despite docs implying it drives simulations. A fourth system (auto-animate 220ms literals ×3) sits on top.
- `view()` entrances are transform-only (8px pop at full opacity) — nearly invisible where supported, absent in Firefox. Content is visible by default (good), effect is weak.

### Responsive
- Six breakpoints (1040/960/760/640/480/360) for a single-column page; 1040 and 360 exist for single elements. Gaps vanish instead of stepping (36px column-gap → straight to 1 column at 960).
- **Ultra-wide**: container capped at 1180px with type clamps stopped — at 2560px, ~690px dead gutters per side; grids frozen at laptop widths.
- **761–960px**: desktop nav row is near-fit with `overflow-x:hidden` silently clipping any overflow.
- **≤960px**: specimen card (~500px tall) stacks before the first H2; single-column ledgers make the page 12+ viewports on mobile.
- **Heatmap on mobile**: default 12M view is a 680px-minimum pan-inside-card (nested-scroll trap, ~48% visible at 360px, no edge hint, 10px cells while panning) — while the fitting 90d view exists but isn't default. Axis labels render ≈8.5px effective.
- Workbench tabs: last tabs hidden behind `overflow:auto` with no peek/fade hint on touch.
- **My captures (390px)**: identity line wraps raggedly (`Maithresh Vaddi ·` dangling / title / `· Hyderabad, India` starting a line); hero ledger stacks 1-column into three full-width blocks; 2-column project metrics leave an empty orphan cell beside the third metric.

### Accessibility (beyond 4C fixes already shipped)
- Heatmap keyboard model is **spatially inverted**: ArrowRight moves visually down, ArrowDown visually right (array is column-major). Active cell doesn't scroll into view inside the pan container; SVG is `role="img"` with tabindex and no `aria-activedescendant`.
- Monthly bars: focusable `<button>`s inside `role="img"` container — semantics at war with themselves.
- Inspector `aria-live` fed by per-cell mouseenter → announcement spam when sweeping.
- Tablist unnamed; tabpanel has no `aria-labelledby` back to its tab.
- StatusDot labels post-4C still duplicate adjacent text differently per site (generic "Availability" + text; "Active" next to "HYD · 2027" with no visible equivalent; double announcements in workbench verdict/live badge).
- Color-only residues: "primary" chips (color-only distinction, no legend), amber warn stage border/bg only.
- Landmark noise: decorative `<aside aria-label>`, nested `role="region"` per tabpanel, `aria-label` on generic div (ignored), sections without `aria-labelledby`, drawer links outside `<nav>`, mobile current link missing `aria-current`.
- Loading silent: skeletons `aria-hidden` with no `role="status"`/`aria-busy`.
- Contrast-more block retunes only 4 tokens; contrib fills and amber/red titles untouched.

### Performance-relevant UX
- Bulk idle prefetch imports all five lazy chunks ~1s after mount (Save-Data respected; no `effectiveType`, no proximity). Hover prefetch is then redundant after 900ms.
- **Skeleton heights guarantee CLS**: fallbacks assume 3/1/2/2/2 cards vs reality 5 rows / 1 tall workbench / 4+2 / 4 / multi-screen background chunk. Scrollspy rect math shifts under the user (the `MutationObserver` exists because of this).
- Fonts: `display:swap` with plain fallbacks and no metric overrides (`size-adjust`) — headline re-wrap on swap. No font/preload for hero portrait (LCP asset discovered only after JS mount). `noscript` = blank page. Preconnect warms the contributions API (needed near page bottom) instead of fonts.
- Backdrop blur over animated heatmap/view() content = continuous compositor cost on low-end mobile GPUs.

---

## External research — transferable principles (verified examples)

Award references verified during research: Stefan Vitasović Portfolio25 (Awwwards SOTD + Developer Award; repeating "motion motif"), Cyd Stumpel Portfolio 2025 (SOTD; View Transitions + scroll-driven animations, strict 2-colour palette), Roman Jean-Elie Portfolio '25 (single-page anchor nav, dated specimen steps), Griflan Labs (SOTD; two colours only). Principles that transfer to this system — and where this site already complies:

1. **Left-anchored layer-cake scanning** (NNGroup): index number + title in the same leftmost column everywhere; mono metadata column aligned. *Already mostly true — protect it; all asymmetry stays in margins/rules, never title starts.*
2. **Slim sticky chapter index** (NNGroup/Smashing): already have the sticky bar + scroll-margin; fix scrollspy truthfulness instead of adding chrome.
3. **One repeated motion motif**: translate Vitasović's motif to *the hairline draws in from its index number* (`scaleX`, compositor-only, early in viewport range, identical every section). *Not present today — the candidate signature move, enhancement-only.*
4. **Native scroll-driven animation, content visible by default**: Baseline 2026 (Chrome/Edge 115+, Safari 26+, Firefox 159+). Use `view()`/`scroll()` only inside `no-preference` + `@supports`, never hide content awaiting animation. *Site already does this correctly for entrances; apply to motif #3.*
5. **View Transitions scoped to the workbench**: *already implemented* — validates existing direction; keep scoped, don't go whole-page.
6. **Specimen numbering via CSS counters**: extend the workbench's numbered-figure captions (`§01`/`FIG. 02`) into one DOM-order counter system on section headings/groups. Generated metadata, no copy added, theme-token styled. *Distinctive identity detail available cheaply.*
7. **Anchor-positioned marginalia** (Baseline Jan 2026): only for existing notes, stacked fallback first. *Defer — browser floor + Astryx prop support unverified.*
8. **Two-value palette discipline**: cobalt already reserved for indices/active/links/heatmap ramp (verified corrected above). Remaining work is token hygiene + low-end ramp contrast, not recoloring.
9. **Progressive disclosure inside the workbench only**: primary path/disclose secondary on activation (keyboard-operable). Don't accordion the ledgers — hurts scanning/search/AT.
10. **Token-stepped asymmetry** at most: indent variation via spacing tokens on rules/margins, never headings. Lowest priority.

Explicitly avoided per research conflicts: preloaders/intro sequences, custom cursor, virtual/infinite scroll (breaks find-in-page/keyboard/SR), character-split headings, parallax (WCAG 2.3.3), image-led proof grids (also violates the no-screenshots constraint).

---

## Prioritized recommendations

### P0 — high impact, low/medium complexity (Phase D1)
| # | Recommendation | Evidence |
|---|---|---|
| R1 | **Restore the type hierarchy**: set heading sizes via theme tokens (`--text-heading-*-size/leading/weight`) and/or `Heading type="display-*"`, delete 15 dead `size=` props and the `!important` heading classes. Intended: h2 44px → project h3 visibly larger than 17px → h4 distinct. | Runtime-verified 17px/14px; `Heading.d.ts` has no `size` |
| R2 | **Single-source tokens**: generate `tokens.css` aliases + theme from `tokens.json` (small no-dep script) or demote JSON to docs explicitly; fix `--cobalt-500` trap; alias undocumented inks, radii, `--duration-signal`; consume `var(--color-warning/error)` etc. in CSS; unify the two inline-code colors. | Drift map §Tokens |
| R3 | **Pointer-safe hover + real targets**: wrap local `:hover` in `@media (hover:hover)`; 44px hit areas for legend swatches (visual stays small); include `sm` buttons in coarse-pointer block; nav-link `:focus-visible` underline parity; swatch `onFocus` preview. | 31 unguarded hovers; 14px swatches |
| R4 | **Heatmap keyboard fix**: ArrowRight/Left ↔ Up/Down to spatial axes; scroll active cell into view in pan container; bars get real toggle behavior (mirror peak tile) or lose button semantics; debounced/live-region discipline. | Inverted axes; no-op buttons |
| R5 | **Boundary & ramp contrast**: `--hairline-strong` → ≥3:1 (`#64748b` ≈ 4.09:1) everywhere, not only in contrast-more; contrib levels 0–1 separation; 9–10px muted labels → `--ink-subtle`. | Computed 1.88:1 / 2.57:1 / 1.08:1 |
| R6 | **Badge blue leak**: override `--color-background-blue/--color-text-blue` in theme to cobalt-derived values (or switch badges to `info`). | Neutral `#253c5a/#a1caff` |

### P1 — high/medium impact (Phase D2)
| # | Recommendation | Evidence |
|---|---|---|
| R7 | **Recruiter path**: Contact in sticky header (reuse footer link), scrollspy maps `#contact` correctly, threshold aligned to scroll-margin, `<main tabindex="-1">`. | §Navigation 1–2,6 |
| R8 | **Resilience + CLS**: per-section ErrorBoundaries; skeleton heights matched to real content counts; `role="status"` on fallbacks. | One boundary loses footer too |
| R9 | **Motion consolidation**: one system per update (drop `panel-enter` where VT runs; drop auto-animate on contrib stage); cell hover via fill `backwards`; blanket `transition:none` under reduce; wire auto-animate `setEnabled` to media listener; skip JS progress writes when `scroll()` supported. | Triple-stack §Motion |
| R10 | **Success semantics — RESOLVED (owner): distinct success green** adapted to obsidian (neutral `#64af4c` = 7.2:1). No current UI uses success surfaces, so nothing visible changes; stop routing OK states through `accent`/`blue` aliases where `success` is meant. | Theme tokens line 30 |
| R11 | **Mobile hero composition**: identity line stacks intentionally on ≤640px (name / role / location as deliberate lines, no dangling separators); hero ledger compact (3-col micro-cells or 2+1); mobile metric orphan cell spans full width. | 390px captures |
| R12 | **Names & labels**: tablist `aria-label`, tabpanel `aria-labelledby`, distinct accessible names for Repo/Inspect links (visible text unchanged), sr-only new-window note, specimen StatusDot gets visible/icon pair. | §A11y; WCAG 2.4.4 |
| R13 | **Drawer + defaults — APPROVED (owner, mobile default only)**: focus destination section on drawer activation; mobile default heatmap view = fitting 90d on narrow/coarse (widget itself kept per prior decision — this changes only the initial view on small screens); selected workbench tab scrolled into view. | §Navigation/Responsive |

### P2 — medium impact, higher complexity/risk (Phase D3, optional items flagged)
| # | Recommendation | Evidence |
|---|---|---|
| R14 | **Spacing/radii tokenisation**: migrate paddings/gaps to `--spacing-*` aliases; collapse container radii onto theme tokens (or define `--radius-panel`); header shadow via `var(--shadow-low)`. Screenshot-diff every breakpoint — visual regression risk is real. | 125 ad-hoc px values |
| R15 | **Specimen numbering system** (CSS counters `§01`/`FIG. 02`) + **hairline-draws-in motif** (`scaleX` on section rules via `view()`, enhancement-only, reduced-motion safe). The identity signature move from research. | Research #3, #6 |
| R16 | **Performance stability**: proximity-based prefetch (IntersectionObserver) replacing bulk idle; preload Newsreader latin + portrait; `@font-face` metric overrides; drop JS progress path when CSS timeline wins. | §Perf 1,4,5 |
| R17 | **Ultra-wide step**: container cap steps up once >1600px (e.g. 1320px) instead of frozen 1180px; grids reflow via breakpoints rather than dead gutters. | 2560px ≈ 690px dead gutters |
| R18 | *(Optional later phase — owner confirmed)* **Astryx pattern migrations** pattern-by-pattern: `MetadataList` (metrics) + `Token` (chips) first (low risk), `Card`+`Layout` frames later. Each needs before/after captures. Not a big-bang migration — AGENTS.md "keep template frame" rule respected. Runs only after D1–D3 settle. | §Astryx table |
| R19 | *(Defer)* Anchor-positioned marginalia for workbench annotations — browser floor Safari 26+/Firefox 147+, Astryx prop support unverified. Research only for now. | Research #7 |

### Explicit non-goals
No redesign or new visual identity search; no light mode (document dark-only as a decision, incl. a print stylesheet consideration); no screenshots/media additions; no content/copy changes (separate phase); no heatmap removal (prior decision — R13 only changes its small-screen default view); no new dependencies; no character-split/parallax/preloader/virtual-scroll effects.

---

## Proposed implementation phases (on approval)

- **D1 — Tokens & type** (R1, R2, R5, R6, R10): single-source tokens, restored hierarchy, contrast floors. Validate: computed-style checks vs intended scale, contrast recomputation, desktop+mobile captures vs current.
- **D2 — Interaction, motion & a11y** (R3, R4, R7, R8, R9, R12, R13): hover/touch/focus, heatmap keyboard, header/contact path, error boundaries/skeletons, motion consolidation. Validate: keyboard-only pass, Brave reduced-motion + coarse-pointer emulation, console clean, drawer/tabs/heatmap exercised.
- **D3 — Responsive & identity polish** (R11, R14, R15, R16, R17; R18 only if approved): mobile hero composition, spacing tokenisation with screenshot diffs, numbering/motif, prefetch/fonts, ultra-wide step. Validate: captures at 360/390/768/1440/2560, before/after comparison, build + doctor + tests.

Each phase: implement incrementally, run `npm run lint && npm test && npm run build`, Astryx doctor, and visual captures before reporting. No commit/push/deploy without explicit approval per phase.

---

## Implementation log

### D1 — Tokens & type (2026-12-10, owner-approved, uncommitted pending approval)
- **R1 done:** heading scale moved to theme tokens (`--text-heading-1..4-size/weight/leading` in `monographTheme.js`, plain-string values — `[light,dark]` pairs become `light-dark()`, which is color-only and silently collapsed headings to 14px when first tried; caught by computed-style check). Removed all 15 dead `Heading size=` props; removed size/weight/leading `!important` from `.hero-headline`/`.section-title`/`.editorial-heading` (family + letter-spacing `!important` retained — no Astryx tracking token exists). Verified at runtime (1440px): h1 65.1px/400/1.05, h2 44px/400/1.1, h3 22px/400/1.25, h4 17px/400/1.3 (before: h3 17px, h4 14px). ≤480px hero override verified winning at 480px (39.36px = 8.2vw); mobile leading 1.38 is Astryx's responsive token scaling, accepted as design-system behavior.
- **R2 done (with deviation):** `--cobalt-500` trap fixed (`#3b82f6` → `#2563eb`); semantic/radius/signal/error-soft aliases added in `tokens.css`; 24 hex/radius literals in `monograph.css` replaced with tokens (warning/error/signal-track/code color unified to cobalt-300, container radii to `--radius-container/element/panel/inner`), verified by asserted replacement counts + diff review. **Deviation:** no generator script — `tokens.css` + theme declared runtime source of truth, `tokens.json` synced manually and demoted to mirror (documented in `design-system/README.md` §7). Rationale: generator adds build failure modes for a 2-file token surface; sync-in-same-commit is enforceable in review.
- **R5 done:** `--hairline-strong` `#334155` (1.88:1) → `#64748b` (4.09:1) in theme + fallback + tokens.json; contrast-more `--hairline` → `#64748b`; contribution ramp re-based (`#232b3d/#1e40af/#2563eb/#3b82f6/#60a5fa`, adjacent steps ≥1.41:1, all ≥1.3:1 vs surface — was 1.08:1 at level 0); 9–10px contrib labels → `--ink-subtle`.
- **R6 done:** `--color-background-blue/text-blue/border-blue` overridden to cobalt-derived `#172554/#93c5fd/#2563eb` (8.15:1 pair); neutral's off-palette blue no longer leaks through `Badge variant="blue"`.
- **R10 done (owner-resolved):** `--color-success` = `#64af4c` distinct from cobalt accent/info; `--color-text-success` remains neutral dark green via base theme in dark mode.
- **Docs synced:** `tokens.json` v3.5.0 (success token, ink body/subtle/strong, heading scale, panel radius, ramp, hero clamp corrected to match code); `design-system/README.md` v3.5.0 (§7 governance: source-of-truth, plain-string rule for non-color tokens, dark-only decision, stylesheet load order incl. previously undocumented neutral layer).
- **Validation:** `npm run lint` clean; `npm test` 10/10; `npm run build` + verify pass; Astryx doctor 25 pass / 0 warn / 0 fail; Brave computed-style checks above; before/after captures at 1440px (project titles 17px → 22px) and 390px. One pre-existing artifact noted in after-capture: section heading can sit under sticky header immediately after JS `scrollIntoView` due to lazy-load layout shift — tracked as D2 skeleton/CLS work (R8), not a D1 regression.

### D2 — Interaction, motion & a11y (2026-12-10, owner-approved, uncommitted pending approval)
- **R3 done:** local hover transforms neutralised under `@media (hover: none)` (brand glyph, specimen portrait, system rows/icons, chips, contrib cells/swatches); legend swatches rebuilt as 24px hit areas with 14px visual `::before` (per-level `--swatch-color`); coarse-pointer `min-height:44px` extended to ledger-head/archive/workbench/toggle buttons; nav-link underline now expands on `:focus-visible`; mobile-nav-link focus style; swatch `onFocus/onBlur` preview; global `-webkit-tap-highlight-color: transparent`; press-scale excludes legend swatches and monthly bar columns.
- **R4 done:** heatmap arrows remapped to spatial axes (Right/Left = ±7 column steps, Up/Down = ±1 row steps, edge cells stop movement), active cell `scrollIntoView({nearest})` inside the pan container, `data-date` on cells; monthly bars are real toggles (`aria-pressed`, click-to-pin selection shown in inspector) and the invalid `role="img"` wrapper was removed; peak tile exposes `aria-pressed`. Verified in Brave: Right Dec 7→15 (+7d column), Down Dec 7→8 (+1d row), bar press false→true.
- **R7 done:** Contact added to primary nav (both desktop + drawer) with `#contact` scrollspy mapping (bottom force-map now `#contact`), threshold 140px→100px aligned to the 84px scroll-margin, initial scrollspy state `#top` (hero no longer falsely underlines Systems), lazy-anchor retry on click when target chunk hasn't mounted, drawer activation scrolls **and focuses** the destination section, `<main tabindex="-1">` for the skip link.
- **R8 done:** one ErrorBoundary per lazy section (a chunk failure now costs one section, not the page + footer); skeleton card counts/heights matched to real content (5×320 systems, 1×620 workbench, 6×180 automations, 4×200 stack, 6×240 background); skeletons exposed as `role="status"`.
- **R9 done:** one motion system per update — `panel-enter` keyframes deleted (workbench/archive; View Transitions + auto-animate remain), contrib-stage auto-animate removed (VT covers view switches), contrib-cell enter fill `both`→`backwards` (hover transform works again after reveal), blanket `transition:none` under reduced-motion, `useAutoAnimateReducedMotion` hook wires auto-animate `setEnabled` to live media changes (Navbar drawer, archive expand/filter grids), JS scroll-progress writes skipped when CSS `animation-timeline: scroll()` is supported (scrollspy rect work unchanged). Verified in Brave with reduced-motion emulation: transition-duration 0s, row animation none.
- **R12 done:** tablist `aria-label`, tabpanel `aria-label={pane.name}`, distinct accessible names + new-tab warning on all Source Repo/Repo/Inspect buttons (visible labels unchanged; verified `aria-label` in DOM), verdict StatusDot label shortened to outcome title, Automations live dot shortened to `Live`. (Live-region sweep spam on mouseenter left as-is: keyboard stepping announcements are intentional; documented trade-off.)
- **R13 done:** drawer links focus destination + gain `onFocus` prefetch parity; heatmap opens in 90D Zoom on ≤760px/coarse pointers (verified `is-zoom` at 390px; desktop still 12M); selected-tab-in-view is Astryx TabList's documented behavior — not reimplemented, not separately runtime-verified at mobile width.
- **Also:** copy-email confirmation now announced via `aria-live` sr-only status (`.sr-only` utility added); sim Reset returns focus to a remaining sim button instead of dropping to body.
- **Validation:** lint clean (hoisted Navbar helpers to module scope), tests 10/10, build + verify pass, Astryx doctor 25/0/0, Brave runtime checks above (accessible names, 24px swatches, spatial arrows, bar toggle, mobile default, reduced-motion emulation), console error-free (only pre-existing dev-mode Astryx theme-build hint).

### D3 — Responsive & identity polish (2026-12-10, owner-approved, uncommitted pending approval)
- **R11 done:** hero identity line stacks deliberately at ≤640px (name / role / location on separate lines, separator spans hidden — no dangling `·`); hero ledger is compact 3-column at ≤760px and 2+1 spanning at ≤360px instead of three full-width stacked blocks; project metric orphan cell now spans full width in the 2-column mobile grid; specimen portrait renders at container width (max 340px) on small screens instead of a fixed 220px.
- **R14 done (zero-visual-change migration):** 67 on-scale spacing literals in `monograph.css` migrated to Astryx `--spacing-*` steps (scripted with asserted counts; negative/clamp/calc values skipped), container padding to `--spacing-7`, off-scale structural values tokenised semantically (`--section-pad` 68px, `--section-pad-sm` 52px, `--container-pad-sm` 18px). Hero 64/72px paddings retained as documented editorial literals. Verified pixel-equivalent values at default root size via before/after captures.
- **R15 done:** specimen numbering system — `main` counter-reset + `.mono-section` increments render `§01…§06` mono eyebrows via `.section-title::before` (generated structural metadata, no copy added; skeletons increment too but recompute from live DOM on mount). Signature motif: 56px cobalt rule under each section title (`::after`) drawn in with `scaleX` on a `view()` timeline inside the existing `no-preference` + `@supports` entrance block; base state is fully visible, so unsupported/reduced-motion browsers simply see the static rule.
- **R16 done (partial, with reasons):** bulk idle prefetch now also skips slow-2g/2g connections (`effectiveType` gate alongside Save-Data in `sectionLoaders.js`). Font/portrait preloads **not** added: Vite hashes both assets, so a stable-URL preload would double-download; `--font-face` metric overrides skipped (fallback metrics not verified — fabricating `size-adjust` values would be worse than swap). Proximity-based IntersectionObserver prefetch deferred: fallback sections have no ids to observe without restructuring lazy mounting; hover/focus + idle prefetch remains the mechanism.
- **R17 done:** container steps to 1320px at ≥1600px viewports (verified computed width 1320px at 2560px viewport; was frozen 1180px with ~690px dead gutters per side).
- **Validation:** lint clean, tests 10/10, build + verify pass, Astryx doctor 25/0/0; Brave captures at 1440px (numbering + rule + 22px titles), 390px (stacked identity, 3-col ledger, spanning metric cell, §01), 2560px (1320px container). Known pre-existing item not in D3 scope: specimen portrait SVG internal whitespace makes the head small at mobile widths even at full container width (viewBox crop deferred — SVG coordinate audit needed).

### R18 — Astryx pattern migrations (2026-12-10, owner-approved)
- **MetadataList: MIGRATED** for featured-system metrics (`FeaturedSystems.jsx`): `MetadataList columns={3} label={{position:'top'}}` + `MetadataListItem label={val}` replaces the hand-rolled `<dl>`. Component nests its own grid `<dl>` inside the root `<div>`, so CSS restructured: root `.system-metrics` keeps only the hairline frame (`display:block` via `.system-metrics.astryx-metadata-list` compound selector), inner `> dl` owns the 3-column grid; ≤760px 2-column + orphan span and ≤360px 1-column rules retargeted to `> dl`/descendant selectors. Metric typography retargeted `.metric-val`/`.metric-desc` → `.metric-box dt/dd` (computed verified: JetBrains Mono 14px cobalt-400). Before/after Brave captures at 1440px and 390px are pixel-parity (mobile computed: dl cols 177.5px×2, third box 356px full-width span).
- **Token: TRIED, REVERTED.** Default `Token size="sm"` renders a sans-serif pill; `color="blue"` fills `#172554` (D1 cobalt-derived override) vs the monograph's squared mono chips. Migrating only the featured chip-row would split the chip voice from the other six `.tech-chip` sites; migrating everywhere changes the site typeface identity. Deferred pending an explicit voice decision — the audit's "low risk" assessment held for code, not for visual identity.
- **Card + Layout frames: NOT attempted.** The custom frames are the hairline ledger system itself; `Card` would dissolve the identity the frame exists to express. Deferred indefinitely unless the identity is revisited.
- **Validation:** lint clean, tests 10/10, build + verify pass, Astryx doctor 25/0/0, Brave before/after captures (desktop + mobile) above. D3 (448aa53) verified live: deploy run success, llms.txt HTTP 200.

### Attention pass — portrait presence (2026-12-10, owner-directed rethink toward top-1% designer feel)
- **Portrait crop (leftover, DONE):** canvas ink measurement showed ASCII figure ending at x≈570 of 840 viewBox with ~270px trailing whitespace. SVG frame cropped 840→640 (viewBox, rects, divider line, title recentered 420→320; glyph positions untouched). Figure renders ~1.3× larger and fills its terminal frame (verified Brave captures 1440px + 390px after full SMIL reveal; widest shoulder rows sit flush to the inner frame edge, reads as full-bleed). Desktop `.specimen-portrait img` cap raised 280px→340px.
- **Hero depth:** one subtle cobalt radial glow (`rgba(37,99,235,.11)`, top-right) on `.hero-section` — flat obsidian to lit-specimen feel without gradient kitsch.
- **Selection:** cobalt `::selection` replaces browser-default blue-grey — small designer-detail tell.
- **Token decision stands:** custom mono chips remain (consistent across all 7 sites); Astryx Token migration still deferred pending voice call.
- **Validation:** lint clean, tests 10/10, build + verify pass, doctor 25/0/0; Brave hero captures desktop/mobile before/after.

### Designer-details bundle (2026-12-10, owner-approved)
- **Token MIGRATED site-wide (R18 Token reversed with evidence):** theme `components.token` override makes Astryx Token reproduce the monograph chip exactly — base: JetBrains Mono 11px, 6px radius, 4/10 padding, `#141821` bg, `#cbd5e1` text, `#202634` border; `color:blue` variant: transparent bg, `#93c5fd` text, `rgba(96,165,250,.42)` border. Computed-style verified both variants; Brave captures (featured rows + stack matrix) pixel-parity vs `.tech-chip`. All 7 sites migrated (primary sites use `color="blue"`); `.tech-chip` CSS deleted, replaced by `.astryx-token` hover rules (lift + border-strong, blue hover cobalt-400) with hover:none/reduced-motion references retargeted.
- **Print stylesheet (new):** `@media print` light-paper version — ink/surface/hairline/cobalt vars flipped, Astryx `--color-*` text vars overridden, header/skip-link hidden, all `<button>`s + hero CTA row hidden (inert on paper), surviving link-buttons forced to readable ink, GitHub URLs appended after link labels, contrib ramp re-based for paper, `break-inside: avoid` on rows/cards. Verified via headless Chrome print-to-PDF: page 1 clean light layout, URLs appended, no invisible text (ghost-button washout found and fixed in the same pass). Caveat: headless print caught the portrait SMIL reveal mid-animation; in a real browser the `fill=freeze` end state prints complete.
- **Cleanup:** duplicate `::selection` block (pre-existing rgba + attention-pass solid) collapsed to the solid cobalt rule.
- **Validation:** lint clean, tests 10/10, build + verify pass, doctor 25/0/0; Brave captures featured/stack + all-token count; headless print PDF pages 1–2 inspected.

### Leftover completion (2026-12-10, owner-directed)
- **R16 proximity prefetch: DONE.** `SectionSkeleton` gained `prefetchKey` (renders `data-prefetch`); App observes skeletons with `IntersectionObserver` (rootMargin 600px) and calls the existing gated `prefetchSection` (Save-Data + slow-2g/2g still respected in `sectionLoaders.js`). Idle bulk prefetch remains as backstop. Caveat: on localhost chunks settle before observation is externally measurable; path mirrors the verified hover/focus prefetch.
- **R16 font preloads: DONE.** Fonts moved `src/fonts/` → `public/fonts/` (stable unhashed URLs); `@font-face` srcs now `/fonts/*.woff2`; matching `<link rel=preload as=font crossorigin>` in `index.html`. Dist verified: `dist/fonts/` present, CSS + preload reference identical URLs once each; Brave runtime: each font fetched exactly once (48.7KB / 31.6KB), `document.fonts.check` true for Inter + JetBrains Mono.
- **R16 metric overrides: FINAL SKIP.** `size-adjust`/ascent overrides for fallback metrics remain unverified; with swap + preloads the perceived cost is already covered. Fabricating metrics would be worse than the swap flash.
- **R18 Card frames: EVALUATED, NOT MIGRATED (final).** Astryx Card docs state cards are "NOT the default layout tool" and suit discrete interactive items; monograph frames are layout ledgers (hairline grids, animated borders, `<article>` semantics, hover system rows). Migration would trade identity for a wrapper div. Completion = decided against with component-guidance evidence.
- **R19 anchor marginalia: MOOT.** Grep verifies no annotation/margin-note elements exist in the workbench to anchor-position; nothing to implement.
- **Newsreader note:** no `@font-face` for Newsreader exists anywhere in the repo — headlines render via the self-hosted Newsreader Variable webfont (@fontsource-variable/newsreader imported in main.jsx) — an earlier note here wrongly claimed Georgia fallback; corrected 2026-12-10.
- **TrustRAG push item: RESOLVED (no-op).** `My-Work/Github-repos/TrustRAG` sits on `feature/trustrag-refined` synced with its remote (no ahead commits); the earlier main-branch divergence is superseded by the branch workflow.
- **Still manual (owner-only):** GitHub bio (needs `gh auth refresh -s user`), duplicate-repo archival (`CareerOS`, `Agentic_DocuChat_Pro`, `Maithresh.dev`), LinkedIn banner upload + profile edits (frozen by owner decision).
- **Validation:** lint clean, tests 10/10, build + verify pass, doctor 25/0/0, Brave font runtime check above.

### Hero portrait blend (post-07, owner-directed)
- **SVG de-chromed + tight-cropped:** removed terminal window chrome (gradient bg, border rect, divider, traffic dots, title text) from `terminal-portrait.svg`; viewBox tightened to measured ink (`12 34 572 822` from text baselines 48.1–851, ink right edge x≈570). SMIL row-reveal clips and all glyphs untouched; file 37.9KB → 37.2KB.
- **Resize:** removed `max-width` caps (340px base, 196px ≤480px) from `.specimen-portrait img` — portrait now renders at full well width (388×568px desktop measured, 328px mobile), sitting directly on the inset surface with no inner rectangle or double frame.
- **Correction (same day):** the first crop (right edge 584) was based on an early canvas measurement and clipped true ink extending to x=820 (computed from `textLength` advances + canvas Y-extent 38–853). Owner screenshot caught the live clipping. viewBox corrected to `10 30 820 831`; re-verified desktop + mobile with cache-busted reloads and 7s SMIL waits: full figure, no clipping either side.
- **Verified:** Brave captures desktop 1440 + mobile 390 after full SMIL reveal: no chrome, prompt line complete, console clean. Lint/build/tests pass.
- **Update:** terminal prompt last line (divider, `whoami` text, blinking cursor) removed from the SVG per owner request and footer identity de-terminalized (`~/maithresh` → editorial `Maithresh Vaddi`); viewBox height tightened to `10 30 820 810`. Re-verified desktop + mobile.
- **Leftover closures:** dual nav-underline explained (current-link underline + `:focus-visible` underline on the focused link are independent, intended); GitHub bio scope refresh initiated via `gh auth refresh -s user` (owner completes device-code entry).

## Validation criteria for "done"

Computed heading sizes match the intended scale (no dead props); zero `!important` in heading classes; cobalt-500 either removed or AA-safe; swatches ≥24px targets (44px hit area); heatmap arrows move spatially correctly and highlighted cell scrolls into view; reduced-motion emulation shows no non-essential animation *or* transition motion; mobile hero has no dangling separators or orphan metric cell; captures at five widths reviewed; console error-free; doctor/tests/build green.
