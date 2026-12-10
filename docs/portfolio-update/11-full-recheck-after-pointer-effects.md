# 11 — Full Recheck After Pointer Effects + Availability Wording

Date: 2026-12-10 · Builds on `09-full-recheck.md` and the `10-animation-effects-audit.md` inventory. Scope: availability wording update (internships → full-time & internships), pointer-reveal glow + full-replacement dot/ring cursor, repo cleanup, then a complete every-area recheck of the resulting build. No defects found requiring corrective fixes beyond the planned changes.

## Availability wording (all live spots)

| Spot | Before | After |
|---|---|---|
| Navbar badge, hero mobile badge | Open to Internships | Open to Full-time & Internships |
| Footer status | Open to AI/ML & Backend Internships | Open to Full-time & Internships |
| Contact subtitle, JSON-LD, README intro, llms.txt | Open to AI, Generative AI, Agentic AI and Backend internships — Hyderabad first… | Open to full-time and internship opportunities in AI, Generative AI, Agentic AI and Backend — Hyderabad first… |
| OG/Twitter descriptions | Open to internships — Hyderabad first… | Open to full-time roles and internships — Hyderabad first… |
| Email CTA subject | Internship opportunity — via… | Full-time / Internship opportunity — via… |

Untouched by design: the n8n workflow literally named "Internship Applier" (project name, not availability), historical docs. GitHub bio / LinkedIn headline still say internships-only — flagged in `08-source-verification-and-content.md`, not edited here.

## Pointer effects (approved: glow + full dot & ring, square/reticle rejected)

- Reveal glow on `.system-row`/`.ledger-entry` (`::after`, cobalt 10% radial at `--mx/--my`, hover + `:focus-within`, fine-pointer only). Ledger `:focus-within` border twin added (audit gap from report 10).
- Cursor: bone dot (instant) + cobalt ring (rAF lerp, ×1.7 over interactive, press → ring 0.75/dot 0.6). Native cursor hidden only under `html.has-custom-cursor`, added after successful fine-pointer/no-reduced-motion init; cleanup and motion-change restore it.

## Repo cleanup

- Deleted `assets/brand/maithresh-mark.svg` — unused since the navbar logo was inlined (218d99f); brand masters remain in `brand/maithresh-mark-kit/`. Verified zero references in src/index/vite/tests/scripts before deletion.
- Deleted obsolete experiment artifacts from `10-evidence/` (pointer-options demo HTML + screenshots, cursor-replace and reticle/supplement-era captures); kept `glow-fulldotring-hover.png` as the final-state evidence.
- Removed local `.DS_Store` files outside `My-Work/` (gitignored; `My-Work/` untouched per constraints).
- `git clean -nd` after cleanup: only intended new files remain. `dist/`/`node_modules/` gitignored as before.

## Recheck results (Brave + gates, executed on the new build)

| Area | Result |
|---|---|
| Gates | lint clean · tests 10/10 · build+verify pass · Astryx doctor 25/0/0 · npm audit 0 |
| Structure | H2s correct; 7/7 sections labelled; 0 imgs missing alt; console clean |
| Availability text | DOM: "Full-time" present, old badge text absent; nav badge visible ≥1440px, hidden ≤1040px by design (hero badge covers mobile), 0 overflow from longer text at 320–2560px |
| Responsive | 0px overflow at 320/390/761/768/1024/1440/2560 |
| Links | Off-site links all `_blank` + noopener (20/20 at capture incl. expanded states vary); mailto/hash correct |
| Interactions | Archive MCP Agents filter → 1 card; workbench CareerOS tab + sim → TRACED; heatmap Monthly → 12 bars, live subtitle now reads 1109 contributions with new full-time wording; copy-email → "Email copied" |
| Pointer matrix | Fine: cursor `none` computed, dot/ring track (ring scale 1.69 active), press shrink verified. Coarse reload: no elements, native `pointer`. Reduced-motion reload: no elements, logo bar static, hero opacity 1 |
| Keyboard | Tab stops solid outline (skip-link, brand, Systems) |
| Effects inventory | All 15 audited effects from report 10 still present and gated; no new motion outside the pointer system |

Evidence: `11-evidence/desktop-hero-fulltime.png`, `mobile-hero-fulltime.png`, plus `10-evidence/glow-fulldotring-hover.png`.

Residuals unchanged from reports 08–10 (SegmentedControl 24px, portrait SMIL vs reduced-motion, StudyComrade grouping, resume source, LinkedIn paste-ready fixes).
