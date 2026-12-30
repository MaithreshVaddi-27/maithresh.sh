# Final Phase — Deep Portfolio Audit, Visual Research & Implementation Plan

**Date:** 2026-12-30
**Target:** `maithresh.sh` (`https://maithresh.pages.dev/`) · Baseline commit `69b0b9b` (`main`)
**Mode:** **AUDIT & PLAN ONLY — NO SOURCE CODE, ASSETS, OR DEPENDENCIES MODIFIED**

> Note: `resume/Resume.pdf` was already modified locally before these reports were written (`M resume/Resume.pdf` in `git status -s`) and was inspected read-only.

---

## Documents in This Folder

| File | Purpose |
| :--- | :--- |
| [01-repository-and-ui-audit.md](./01-repository-and-ui-audit.md) | P0/P1/P2 findings, file-by-file observations, Playwright evidence, contrast, bundle & caching analysis |
| [02-research-icons-fonts-motion-systems.md](./02-research-icons-fonts-motion-systems.md) | Verified research for icons (incl. `kubai087/kubai-icons`), fonts, surfaces, animations, loaders, Astryx v0.7.17 components, and CSP-safe Light/Dark theming |
| [03-my-work-source-of-truth.md](./03-my-work-source-of-truth.md) | Full fact-check across **all 17 repos in `My-Work/`** plus updated `resume/Resume.pdf` |
| [04-implementation-plan.md](./04-implementation-plan.md) | Controlled 5-stage implementation plan, affected files, risks, QA checklist, and explicit exclusions |

---

## Locked Design & Technical Decisions (Per Owner Direction)

| Decision Area | Selected Choice | Rationale |
| :--- | :--- | :--- |
| **Typography** | **Keep `Newsreader Variable + Inter + JetBrains Mono`** (Option A) | Designed specifically for digital reading with optical sizing (`opsz`), crisp italics, superior `JetBrains Mono` numeric clarity, zero font-package migration risk, and works seamlessly in both **dark and light** modes. Pair with `tabular-nums`, `slashed-zero`, `text-wrap: balance/pretty`, Newsreader preload, and removal of unused `Figtree` (~69 KB). |
| **Background Surface** | **Blueprint Hairlines + Paper Grain** (Option C, dual-mode calibrated) | Clean 48px architectural rules + `<500 B` inline SVG `feTurbulence` grain on the Hero/surface substrate eliminates dark-mode gradient banding and reads distinctly as an engineering monograph (without noisy shaders or neon). Flat calm canvas behind dense prose sections (`§01`–`§06`). |
| **Theme Mode** | **Adaptive Light / Dark Mode + Top Navbar Toggle** | Defaults to OS `prefers-color-scheme` (with `localStorage` persistence), zero-FOUC via tiny external CSP-safe `theme-init.js` (`script-src 'self'`), Astryx `defineTheme` true `[light, dark]` pairs + `<Theme mode={mode}>`, WCAG AA verified in **both** modes, plus `prefers-color-scheme`-aware `favicon.svg`. |
| **Icons** | **`lucide-react` (Primary, unified via Astryx `defineTheme({ icons })`) + inline CC0 Simple Icons SVGs (Social/Platform)** | Zero new npm dependencies, uniform 24×24 2px stroke across Astryx & custom icons, CSP/offline-safe. `kubai087/kubai-icons` excluded as core library (source-available license nuance + playful animations clash with monograph tone). |
| **Motion & Loaders** | **Native CSS + View Transitions + Scroll-Driven + `@formkit/auto-animate` (~3 KB) + Astryx `Skeleton`/`Spinner`/`StatusDot`** | Zero new runtime dependencies. No GSAP, Anime.js, full Motion, or artificial splash loaders. |
| **Astryx Structural Upgrades** | **`Drawer` / `BottomSheet` (deep-dive details), `MobileNav`, `CommandPalette` (`⌘K`), `CodeBlock` (sample trace JSON)** | All already ship in `@astryxdesign/core@0.7.17` (**0 new deps**). Cuts `§01` scroll bloat (`8,499 px` → scannable) and adds authentic senior-engineer UX. |
| **Custom Cursor** | **Keep subtle card-reveal Cobalt glow; restore native cursor** | Removes `cursor: none !important` so I-beam text selection, pointer affordances, and accessibility work natively across both themes. |

---

## Baseline Health Snapshot (Read-Only)

- `npm run lint`: **0 warnings, 0 errors** (25 files)
- `npm test`: **10/10 pass** (`tests/contribStats.test.js`)
- `npm run verify`: **Pass**
- `npx astryx doctor --built dist`: **Pass** (`button-actions` & `core-props` skipped as `info` — no TypeScript installed)
- Live Playwright (`127.0.0.1:4173`): **0 console errors/warnings**, **0 px overflow** at `320`, `390`, `768`, `1024`, `1280`, `1440 px`, live GitHub fetch `200 OK` (`1568 contributions`, `2026-12-30`).

---

## Approval Gate

**Status: WAITING FOR FINAL APPROVAL.** No source code, assets, configs, dependencies, or existing docs have been changed. Review [04-implementation-plan.md](./04-implementation-plan.md) and approve to begin Stage 1.
