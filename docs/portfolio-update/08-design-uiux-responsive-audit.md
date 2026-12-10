# 08 — Design / UI / UX & Responsive Audit (element-level)

Date: 2026-12-10 · Tool: Brave DevTools MCP against local preview (`127.0.0.1:4173`, identical build hash to live `maithresh.pages.dev`). Astryx remains the design system; no palette/type/layout replacement. Computed styles below are browser-reported, not read from CSS text.

## Computed-style baseline (1440px, measured)

| Element | Font | Size / line-height | Weight | Color on background |
|---|---|---|---|---|
| body | Inter | 16px / 24px | 400 | `#f4f2ed` on `#0b0d11` (17.38:1) |
| H1 hero | Newsreader Variable | 65.6px / 68.9px | 400 | `#f4f2ed` |
| H2 section | Newsreader Variable | 44px / 48.4px | 400 | `#f4f2ed` |
| Token chip (blue) | JetBrains Mono | 11px / 18.3px | 500 | `#93c5fd` on `#141821` (9.85:1) |
| Primary button | Inter | 14px / 20px | 500 | `#ffffff` on `#2563eb` (5.17:1) |

Secondary text `#a1a8b5` = 8.13:1, muted `#848d9c` = 5.81:1, accent text `#60a5fa` = 7.65:1 on obsidian — all pass WCAG AA for their sizes (computed, §08 engineering).

## Element-level findings

**Header/nav** — Brand `~/maithresh` + 6 links + GitHub pill + availability. **Defect found:** at 761–765px the desktop nav row overflowed the page by 5→1px (`.nav-actions` right edge = 766px at 761px viewport). Fixed (below). Mobile drawer opens with all 6 links + GitHub, `aria-expanded`/`aria-controls` correct, Escape/outside-click handlers present in code (open verified in Brave; Escape not re-keyed this cycle).

**Hero** — H1, location line, copy, 3 CTAs, 3-cell ledger (`5 / 13 / 8.0`), specimen card (`SPEC // MV-2027`). At 390px the location line stacks (the two `·` separators hide ≤640px), CTAs wrap, ledger stays 3-up. At ≤360px ledger becomes 2+1. No overflow at any tested width.

**Specimen portrait** — **Defect:** SMIL row-reveal ran ~5.9s (106 `<animate>`, last begin 5.83s); captures showed a near-empty card for seconds, and SMIL inside `<img>` cannot be paused by `prefers-reduced-motion` CSS. Owner chose "shorten to ~1.5s": all `begin` times scaled ×0.2384 (max begin now 1.390s + 0.11s duration = 1.50s total). Glyph content verified byte-identical except begin times; final frame screenshot in `08-evidence/portrait-after-15s.png`. Residual: still not CSS-disableable under reduced-motion — accepted tradeoff for a 1.5s reveal (static frame was the rejected option).

**Featured systems** — 5 rows: SYS code line, icon, title, Source Repo button, 3-up metric boxes, prose with inline `<code>`, Astryx Token chips. Metrics: 3-col → 2-col at ≤760px (3rd spans full row) → 1-col at ≤360px. Titles/prose wrap cleanly; chips wrap without overflow. **Touch defect:** "Source Repo" measured 28px tall on coarse pointers (the existing `(pointer: coarse)` 44px rule listed `.ledger-head button` etc. but Astryx href-Buttons render `<a>`, and `.system-top` wasn't listed at all). Fixed (below).

**Extended archive** — Expand/collapse + 4 filters. Verified in Brave: expands to 4 cards; "Voice & Speech" filter → Home Credit + F5-TTS only (2 cards). One initial read raced the re-render and showed 4 — re-test confirmed correct behaviour, **not a bug**.

**Workbench** — TabList (4 tabs) scrolls horizontally on small widths (scroll-container overflow only; page `scrollWidth == innerWidth`, no page h-scroll). Tab switch to DocuChat verified (tabpanel label changes); sim button → verdict `TRACED`. Pipeline rail: 4-col → 2-col (≤960px) → 1-col (≤760px).

**Automations / Stack / Education** — Ledger grids 2-col → 1-col at ≤960px. Token chips wrap; long chips ("MCP (JSON-RPC · stdio · Composio · Cursor · n8n)") fit at 320px. No clipping observed at 360/390/768.

**Commit telemetry** — 12M matrix / 90D zoom / Monthly all switch correctly (live data: 90D total 854, peak 87 on Dec 8, 2026 at audit time). Monthly renders 12 bars. Heatmap weekday labels not clipped (post-`07` fix still holds). SegmentedControl items measure **24px tall** on coarse pointers — passes WCAG 2.5.8 AA minimum (24px) but below the site's 44px pattern; left as-is (Astryx component internals; forcing min-height risks distorting the control) — **unresolved, low**.

**Contact / footer** — Contact buttons measured 28–32px on coarse before fix → 44px after. Footer 3-col → 1-col at ≤760px. Copy-email verified: label flips to "Email copied" with `aria-live` status.

**Global** — `:focus-visible` 2px cobalt outline; skip link → `#main`; `prefers-reduced-motion: reduce` emulation: hero opacity 1, animation `none`, `scroll-behavior: auto`. `(hover: none)` and `(prefers-contrast: more)` blocks present. Print stylesheet present (not re-rendered to PDF this cycle).

## Responsive sweep (Brave emulate, executed)

Widths: 320, 360, 390, 430, 768, 820, 1024, 1280, 1440, 1920, 2560 **plus breakpoint edges** 359/361, 479/481, 639/641, 759/761/763/765/767/769/771, 959/961, 1039/1041.

- Page-level horizontal scroll: **none at any width after fix** (before fix: 761–765px only, 1–5px).
- Nav mode flips ≤768px (after fix) / ≥769px desktop; hero grid 1-col ≤960px, 2-col above; container max-width 1180px, 1320px at ≥1600px (ultrawide 2560 verified, no stretch/overflow).
- The 360–430px "element overflow" readings were the TabList's internal scroll container (by design), confirmed by `scrollWidth == innerWidth`.

## Changes made this cycle

1. **`src/styles/monograph.css` — touch targets:** added `.ledger-head a` to the existing `(pointer: coarse)` group and a new group for `.system-top a/button`, `.hero-cta-row a/button`, `.contact-actions a/button` (`min-height: 44px; display:inline-flex; align-items:center`). After: hero CTA 44px, Source Repo 44px, ledger Repo 44px, contact 44px, mobile toggle 44px (all measured in Brave at 390px touch).
2. **`src/styles/monograph.css` + `Navbar.jsx` — 761–765px overflow:** new `@media (max-width: 768px)` nav rule (hide links, show toggle) after the 760px block; JS menu auto-close threshold 760 → 768. After: 759–767px hamburger, 769px+ desktop nav, overflow 0 at every edge width.
3. **`assets/illustrations/terminal-portrait.svg` — reveal 5.9s → 1.5s** (begin-times ×0.2384; content otherwise identical).

## Evidence

`docs/portfolio-update/08-evidence/`: `desktop-1440-hero-top.png` (final hero), `mobile-390-drawer.png`, `education-after.png`, `portrait-after-15s.png` (final frame). Duplicate/misfired captures (mid-scroll and blank-loading frames) were removed in the deep clean (report 12); the dual nav-underline observation from a mid-scroll capture is recorded in text above and in report 10.

## Unresolved (honest)

- SegmentedControl 24px target height (above).
- Portrait SMIL still ignores `prefers-reduced-motion` (mitigated to 1.5s by owner choice).
- Dual nav-underline: **resolved on continuation** — settled-position sweep shows exactly one `is-current` link everywhere; the screenshot artifact is `:hover::after` + `is-current::after` overlap during the scaleX transition. No change warranted.
- Keyboard: **verified on continuation** — full Tab cycle (no traps, visible outline on all stops), drawer Escape/focus-return, heatmap arrows/Home/End/Escape, workbench manual-activation tabs. Details in `08-engineering-security-qa.md`.
