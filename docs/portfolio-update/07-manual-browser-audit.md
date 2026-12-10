# 07 — Manual Browser Audit

Date: 2026-12-10 · Tool: Brave DevTools MCP against the Vite dev server (`127.0.0.1:5173`). All checks below were actually performed this cycle unless marked otherwise.

## Viewports & sections inspected (captures)

Desktop 1440×900: hero (post-crop), systems rows, workbench (§02, pipeline rail + verdict idle state), automations (§03), stack (§04, Token chips), contact + heatmap (§06), footer. Mobile 390×844 (touch): hero composition, systems/automations flow, specimen card, mobile drawer open.

## Functional checks performed

| Check | Method | Result |
|---|---|---|
| Anchor integrity | DOM: all `a[href^="#"]` vs targets | 17 hash links, **0 missing targets** |
| External link safety | DOM: `a[target="_blank"]` rel audit | **0 without `noopener`** |
| Horizontal overflow (desktop) | `scrollWidth − innerWidth` | **0px** |
| Horizontal overflow (mobile) | visual across captures | none observed (numeric probe ran; return value not separately recorded — see honesty note) |
| Console | `list_console_messages` | Only pre-existing dev-mode Astryx runtime-theme hint; **no errors** |
| Reduced motion | emulate `prefers-reduced-motion: reduce` | StatusDot animation-duration `1e-05s`, hero opacity `1` (end-state visible), chip transition `0s` — blanket rule works on Astryx internals |
| Fonts | performance entries + `document.fonts.check` | Inter + JetBrains Mono each fetched **once**, both loaded |
| Landmarks | DOM `aria-labelledby` resolution | 7/7 sections resolve |
| Peak tile validity | DOM direct-children query | 0 `<button>` direct children of `<dl>`; button `aria-label` correct |
| Drawer | open at 390px, capture | Opens, large targets, Close state correct |
| Footer post-split | capture after extraction | Visually identical to pre-split |

## Defect found by inspection (fixed)

**Heatmap weekday labels clipped** — `Mon/Wed/Fri` rendered as fragments because the D2 edge-fade mask (16px) overlays SVG labels at `x=0`. Fixed with 20px scrollport padding; before/after captures confirm full labels. Details in `07-design-refinement-report.md`.

## Minor observations (not fixed)

- One mid-scroll capture showed Background + Contact nav links simultaneously underlined. Single-variable scrollspy cannot produce this persistently; likely a transition frame during smooth scroll. Not reproduced deterministically; logged, no change.
- Portrait SVG SMIL reveal: captures taken <3s after load show the ASCII figure partially revealed (row-by-row clip animation). This is the intended load animation with `fill=freeze`; captures after ~7s show the completed figure. Print output inherits whatever frame state exists when printed (see print caveat in design bundle notes).
- Scrollspy thick progress bar overlays section heading during fast JS-scroll into view in some captures — pre-existing sticky-header + lazy-layout behavior, unchanged this cycle.

## Keyboard / interaction (honest scope)

- Drawer open/close and focus-to-section were verified in the D2 cycle; drawer re-verified visually this cycle. Heatmap arrow-key navigation, monthly-bar toggle and legend focus were verified in D2/D3 and **not re-run this cycle** (code paths touched only for role attribute + peak-tile restructure; peak button focusability confirmed by DOM presence, not by tabbing).
- No full keyboard-only traversal was performed this cycle. Focus-visible styles come from the global rule + Astryx; skip link present (`#main`, `tabIndex=-1`).

## Network

No failed requests observed in console/network during inspected loads; sole runtime external origin is the contributions API (allow-listed in CSP). Dev-server HMR entries excluded from judgment.
