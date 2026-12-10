# 10 — Animation & Effects Audit (complete inventory, pre-implementation)

Date: 2026-12-10 · **Audit only — no implementation.** A draft pointer-effect implementation was reverted before this audit so measurements reflect the committed site (`cda060e` + logo/heading commits). Working tree held only this report, uncommitted, pending owner review.

## Method

Static inventory (`grep` over `src/styles/*.css`, `src/utils/*.js`, all features, used SVG assets) + Brave DevTools verification on a clean production preview (link classification by origin/type, computed animation names, reduced-motion emulation, console).

## 1. Animation inventory (every existing effect)

| # | Effect | Where | Mechanism | Duration / trigger | Reduced-motion handling |
|---|---|---|---|---|---|
| 1 | Logo M settle-in | Navbar mark | CSS `brand-m-in` | 480ms once, load | Inside `no-preference` gate + blanket reduce |
| 2 | Logo cobalt bar pulse | Navbar mark | CSS `brand-barlife` (matches GitHub profile hero) | 2.8s `ease-in-out infinite` | Same gate; verified static under reduce (`1e-05s`, transform none) |
| 3 | Header scroll progress | `.header-progress` | CSS `animation-timeline: scroll()` with JS rAF fallback (`--scroll-progress`) | Scroll-driven | Inside `no-preference`; JS fallback checks `motionMq` |
| 4 | Hero arrive (×2 delays) + ledger cells (staggered `--cell-delay`) | Hero | CSS `hero-settle` | 420–540ms, load | Blanket reduce sets `animation:none` (verified: heroAnim `none`, opacity 1) |
| 5 | Portrait row reveal | Specimen SVG (106 `<animate>` + 106 `<set>`) | SMIL inside `<img>` | Last begin 1.39s + 0.11s ≈ 1.5s total | **Not CSS-gated — known residual** (see §3) |
| 6 | System rows / ledger entries enter | Cards | Scroll-driven `monograph-view-enter` (`animation-timeline: view()`, `@supports`) | entry 0–22% | Inside `no-preference`; end-state visible where unsupported |
| 7 | Section rule draw | H2 titles | Scroll-driven `section-rule-draw` scaleX | entry 0–35% | Same gate |
| 8 | Workbench signal pulse + stage lighting | Signal conduit, stage nodes | CSS `signal-draw` (620ms) + `--stage-delay` steps 110ms | On sim run | Reduce: delays zeroed, pulse animation none |
| 9 | Workbench panel transition | Workbench body | Native View Transitions (`view-transition-name`, 180ms) via `runViewTransition()` | Tab switch | JS checks reduced-motion; CSS gated `no-preference`; reduce removes name |
| 10 | Contribution cells enter / monthly bars rise | Heatmap SVG/CSS bars | CSS `contrib-cell-enter` 200ms backwards (per-column `--col` delay), `contrib-bar-rise` 420ms | On reveal (IntersectionObserver adds `is-revealed`) | Reduce: animations none, `--col/--bar` zeroed, opacity forced 1 |
| 11 | Archive expand/filter + nav drawer enter/exit | Systems archive, mobile drawer | `@formkit/auto-animate` (200/220ms) synced via `useAutoAnimateReducedMotion` | On toggle/filter | Listener keeps `setEnabled(!reduced)` live |
| 12 | Hover suite (15 rules) | Brand glyph rotate/scale, nav underline grow, specimen img lift, system-row inner slide + rail grow + icon/metric border, token hover, ledger border, workbench frame, stage-node, contrib cell/bar/legend, peak tile | CSS transitions (`--duration-snap/panel`, editorial ease) | Hover | `hover:none` block removes sticky hover transforms; reduce kills transitions |
| 13 | Tactile press | All links/buttons except swatches/bars | `:active { transform: scale(0.985) }` | Press | Removed under reduce |
| 14 | Astryx internals | StatusDot pulse, Spinner, skeleton shimmer | Library CSS | Ongoing / loading | Blanket `*` reduce rule forces duration ~0s (verified in 08 cycle) |
| 15 | Smooth scrolling | Anchor nav, drawer links | `scrollIntoView({behavior})` + CSS `scroll-behavior:smooth` | Nav click | JS + CSS both switch to auto under reduce |

Counts: 9 keyframe definitions, 27 `transition:` declarations, 15 hover rules in site CSS (excl. repeat mentions in media blocks).

## 2. External-linking audit (Brave, by origin/type — counts vary with lazy/expanded sections)

| Class | Count at capture | New tab | noopener |
|---|---|---|---|
| In-page anchors (`#…`) | 17 | — (same-page navigation, correct) | — |
| Off-site https (github.com, podease-pro.lovable.app, linkedin.com, leetcode.com, hackerrank.com) | 15 visible (23 with archive expanded) | **15/15** | **15/15** |
| mailto | 2 | same-tab (correct) | — |
| Resume PDF (internal file) | 3 | 3/3 new tab | 3/3 |

**Verdict: "external linking only" is already satisfied** — every off-site link opens in a new tab with noopener; in-page anchors are navigation, not content links. No link changes needed.

## 3. Gaps & risks found

1. **Portrait SMIL** (row reveal) cannot be paused by `prefers-reduced-motion` CSS because it lives inside an `<img>` SVG. Bounded to ~1.5s and accepted by owner in the 08 cycle; only a static-frame asset fully closes it.
2. **Hover-only affordances without focus twin:** `.ledger-entry:hover` border has no `:focus-within` counterpart (system rows do). Any future pointer effect on ledger cards should include `:focus-within`.
3. **No pointer-tracking effects exist today** (no custom cursor, no spotlight/reveal, no tilt, no magnetism) — the opportunity area the owner pointed at. All current motion is scroll/load/hover-state driven.
4. Scroll-driven reveals (`view()`/`scroll()` timelines) are Chromium-only; elsewhere end states show immediately (`both` fill) — graceful, no content hidden.
5. Infinite animations: only `brand-barlife` (site-owned) + Astryx StatusDot pulse. Both are reduced-motion covered.

## 4. Candidate improvements — evaluated, **not implemented** (pending approval)

| Idea | Fit with Monograph tone | Effort | Perf risk | A11y handling | Verdict |
|---|---|---|---|---|---|
| **Pointer-reveal glow on cards** (cobalt radial following cursor on system-row/ledger-entry, hover + focus-within) | High — extends existing cobalt hover language | Low (CSS vars + one passive pointermove listener, rAF-throttled) | Low (contained repaint, transform/opacity only) | Fine-pointer only; static border/rail cues remain for touch/keyboard | **Recommend #1** |
| **Cursor accent** (dot + trailing ring supplementing native cursor; expands over interactive elements) | Medium — award-site feel, can read as noise on a recruiter portfolio | Medium (rAF lerp loop, lifecycle cleanup) | Low-medium (fixed elements, GPU transforms) | Never hide native cursor; disable coarse/reduced | Optional #2 |
| **Border beam** (conic-gradient light travelling card edges) | Low-medium — flashiest, least editorial | Medium-high (mask/compositing care) | Medium (edge repaint) | Same gating needed | Defer |
| **Micro-interaction pack** (specimen tilt ≤4°, magnetic primary CTAs, count-up hero ledger) | Medium — tilt/magnetism fight the existing hover-translate language; count-up is decorative on stat claims | Low-medium each | Low | Tilt/magnetic must be hover-fine only and transform-only | Defer / cherry-pick count-up only |
| Hide-native custom cursor (full replacement) | — | Medium | Low | **Fails accessibility litmus** (invisible cursor if JS stalls; discoverability loss) | **Reject** |
| Text scramble/decode headings, marquee ticker, sparkle trails | Off-brand for this site | — | — | Motion/noise cost | **Reject** |

## 5. Proposed phase-2 plan (only after owner approval)

0. **Audit (this report)** — done.
1. Implement approved items only, reusing existing tokens/eases (`--ease-editorial`, duration tokens) and the `no-preference` gating pattern; passive listeners + rAF; transform/opacity only.
2. Verify in Brave across the matrix: fine/coarse pointer × reduced/no-preference motion × mobile/desktop widths; keyboard focus visibility for any new hover affordance (add `:focus-within` twins).
3. Run locally for owner check; commit/push only on approval (owner's standing flow).

## 6. Held draft disclosure

A pointer-reveal + cursor-accent draft was written mid-conversation before the "suggest first" correction; it was **fully reverted** (`pointerEffects.js` removed, `App.jsx`/`monograph.css` restored) so this audit and the running preview reflect the committed site exactly. Nothing from it is active.
