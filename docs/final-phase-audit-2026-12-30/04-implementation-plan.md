# 04 — Prioritized Implementation Plan (Pending Approval)

**Date:** 2026-12-30 · **Status:** **NOT STARTED — AWAITING EXPLICIT OWNER APPROVAL**

---

## Recommendation Tiers

### Essential Fixes (Stages 1–2)
- Sync `CiteLatch`, `Open Skillbook`, `Resume_Crew`, `CareerOS-Pro`, and `SignatureSense` strictly to `My-Work/`.
- Regenerate `assets/og-image.jpg` (`1200×630`) with `CiteLatch` & updated counts (plus adaptive caching).
- Fix invalid `<Text color="muted">` in `SiteFooter.jsx` and remove duplicate `"Maithresh Vaddi"`.
- Fix `terminal-portrait.svg` SMIL reduced-motion bypass, trim blank rows `r0`–`r4`, and fix `820×810` intrinsic dimensions.
- Fix `ArchitectureWorkbench.jsx` oval signal dots & `STAGE 04 // VERDICT` numbering.
- Fix `BackgroundAndContact.jsx` Peak Day button, hide intensity legend in `Monthly` mode, improve coarse-pointer touch targets.
- Fix `Navbar.jsx` `400 ms` scroll hack (replace with proper scroll-and-focus).
- Fix `EducationLedger.jsx` metadata `<Badge>` & `FeaturedSystems.jsx` `'arrowUp'` → `'chevronUp'`.
- Eliminate unused `Figtree` font (~69 KB), eliminate duplicate `cpSync` assets in `dist/assets/`, fix `_headers` immutable caching for unhashed files, fix root-absolute `/fonts/...` for GitHub Pages subpath (`VITE_BASE`), fix `manualChunks` React leak in `icons`, preload `Newsreader Variable`.

### High-Value Improvements (Stages 3–4)
- **Adaptive Light / Dark Mode + Top Navbar Toggle:** True `[light, dark]` pairs in `monographTheme.js` + `<Theme mode={mode}>`, external CSP-safe `public/theme-init.js` (zero FOUC), top-bar `Sun`/`Moon` toggle, adaptive `assets/brand/favicon.svg` (`prefers-color-scheme`), primary button ink `#ffffff` (`5.17:1` dark / `6.70:1` light).
- **Blueprint Hairlines + Paper Grain Surface (Option C):** Dual-mode Hero/accent backdrop (`0` extra deps, `<500 B` inline SVG grain).
- **Unified Icon System:** Register Lucide icons inside `monographTheme.js` `defineTheme({ icons })`, add inline CC0 Simple Icons SVGs for social/platform links (`GitHub`, `LinkedIn`, `LeetCode`, `HackerRank`, optionally `n8n`/`Make`).
- **Astryx Built-In Structural Upgrades (0 New Deps):**
  - `Drawer` (with mobile touch reveal / `BottomSheet`) for `§01` deep-dive architecture, benchmarks, failure modes & caveats — shortens main scroll dramatically.
  - `MobileNav` replacing hand-rolled mobile drawer `<div>`.
  - `CommandPalette` (`⌘K` / `Ctrl+K` via `useHotkeys`) for instant section/repo/theme/email actions.
  - `CodeBlock` optional `"Sample Verdict Trace"` inside `ArchitectureWorkbench` (sanitized real CiteLatch JSON).
- **Cursor & Typography Polish:** Remove `cursor: none !important` (keep subtle card Cobalt radial glow), throttle card rect lookups with `rAF`, add `tabular-nums`, `slashed-zero`, `text-wrap: balance/pretty`, balance `StackMatrix` accent chips + Lucide domain icons, fix `390 px` hero ledger wrapping.
- **Docs & Test Gate Hygiene:** Sync `README.md`, `design-system/README.md`, `design-system/tokens.json`, `brand/maithresh-mark-kit/USAGE.md`, `.oxlintrc.json`, `refresh-contrib.yml`, `sitemap.xml`, `llms.txt`; strengthen `tests/verify.js`.

### Explicitly Not Recommended (Excluded)
- Adding `Kubai Icons` as core UI library (license nuance + animation clash).
- Adding `GSAP`, `Anime.js`, `Motion`, `Iconify`, `Tabler`, `Heroicons`, `nprogress`, or splash loaders.
- Replacing `Newsreader Variable + Inter + JetBrains Mono` with `Geist` or `Instrument Serif`.
- Rewriting Astryx or editing `resume/Resume.pdf` (owner-manual; no `.tex` source in repo).
- Pushing to GitHub or deploying without explicit approval.

---

## Staged Execution Sequence & Affected Files

### Stage 1 — `My-Work` Content Sync & Brand Assets
- **Files:** `src/data/projects.jsx`, `src/data/workbench.jsx`, `src/data/sections.jsx`, `src/data/stack.jsx`, `llms.txt`, `sitemap.xml`, `assets/og-image.jpg`, `assets/brand/favicon.svg`, `assets/illustrations/terminal-portrait.svg`.
- **Gate:** Re-verify every cited metric against `My-Work/` + inspect regenerated `og-image.jpg` visually + verify `favicon.svg` in light & dark tabs.

### Stage 2 — Build, Fonts, Subpath, Caching & Verification Gate
- **Files:** `vite.config.js`, `src/astryx-themes.js` (handled via Astryx-safe local theme without `theme-neutral/fonts.css`), `src/styles/tokens.css`, `index.html`, `public/theme-init.js` (new), `_headers`, `tests/verify.js`.
- **Risk:** Medium — dual build targets (`/` Cloudflare + `/maithresh.sh/` GitHub Pages).
- **Gate:** Test **both** default `npm run build` AND `VITE_BASE=/maithresh.sh/ npm run build`; confirm zero `figtree` WOFF2s, zero duplicate `dist/assets/` copies, React absent from `icons` chunk, `_headers` unhashed exclusion, and `script-src 'self'` CSP clean.

### Stage 3 — Dual-Mode Theme, Surface C, Icons & Pointer/CSS Fixes
- **Files:** `src/theme/monographTheme.js`, `src/app/App.jsx`, `src/app/main.jsx`, `src/styles/monograph.css`, `src/utils/pointerEffects.js`, `src/utils/useThemeMode.js` (new), `src/components/layout/Navbar.jsx`, `src/features/hero/HeroSection.jsx`, `src/features/background/SiteFooter.jsx`, `src/features/background/BackgroundAndContact.jsx`, `src/features/background/EducationLedger.jsx`, `src/features/stack/StackMatrix.jsx`, `src/features/workflows/AutomationsAndTeam.jsx`, `src/components/icons/BrandIcons.jsx` (new inline CC0 SVGs).
- **Gate:** Playwright visual + computed-contrast verification in **both Light and Dark modes** across `320`, `390`, `768`, `1024`, `1280`, `1440 px` + zero FOUC reload test.

### Stage 4 — Astryx Structural Upgrades (`Drawer`, `MobileNav`, `CommandPalette`, `CodeBlock`)
- **Files:** `src/features/systems/FeaturedSystems.jsx`, `src/features/systems/SystemDetailDrawer.jsx` (new), `src/features/architecture/ArchitectureWorkbench.jsx`, `src/components/layout/Navbar.jsx`, `src/components/common/PortfolioCommandPalette.jsx` (new).
- **Risk:** Medium — keyboard focus traps, Escape layering, mobile scroll lock.
- **Gate:** Test keyboard-only flow (`Tab`, `⌘K`, `Escape`, focus return), mobile `390 px` drawer & sheet interactions, and reduced-motion emulation.

### Stage 5 — Docs Sync & Final QA Certification
- **Files:** `README.md`, `design-system/README.md`, `design-system/tokens.json`, `brand/maithresh-mark-kit/USAGE.md`, `.oxlintrc.json`, `.github/workflows/refresh-contrib.yml`.
- **Gate:** `npm run lint`, `npm test`, `npm run build`, `npm run deploy:check` (`astryx doctor --built dist`), `VITE_BASE=/maithresh.sh/ npm run build`, full Playwright Light/Dark multi-viewport screenshots, console/network audit, and final before/after report.

---

## Expected Benefits & Risk Controls

| Risk | Mitigation |
| :--- | :--- |
| Light-mode contrast regressions inside Astryx components | Audit computed contrast in Playwright on **both** Light and Dark themes for every button, badge, token, tab, heatmap cell, and footer link |
| CSP violation from early theme script | External `public/theme-init.js` only (`script-src 'self'`), verified zero console CSP errors |
| GitHub Pages `/maithresh.sh/` asset 404s | Explicitly build and check `dist/index.html` + font URLs under `VITE_BASE=/maithresh.sh/` |
| `astryx doctor` failing if `src/astryx-themes.js` marker is altered | Use Astryx-supported theme authoring/override path and verify `astryx doctor --built dist` passes 100% |
| Over-engineering `CommandPalette` / `Drawer` bundle | Lazy-load `CommandPalette` / `CodeBlock` or keep lightweight imports; compare before/after chunk sizes |

---

## Open Questions Before Starting Stage 1

1. **Approve full plan (Stages 1–5)?**
2. **Default theme on first visit:** Follow OS `prefers-color-scheme` (adaptive, with navbar toggle overriding & saving to `localStorage`) — or always default to Dark until toggled?
3. **`SignatureSense`:** Confirm whether to remove *"wrote integration tests"* (since `My-Work/SignatureSense` has `0` test files).
4. **`home-credit-lap-voice-agent`:** Keep linking to the GitHub repo only (safer), or also link the live Retell AI tokenized demo URL from its README?
5. **`resume/Resume.pdf`:** Leave your updated PDF as-is for now (still mentions internships-only & phone number), and do **not** touch it?
