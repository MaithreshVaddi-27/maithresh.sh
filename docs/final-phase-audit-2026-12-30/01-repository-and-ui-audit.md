# 01 — Complete Repository & Live UI Audit

**Date:** 2026-12-30 · **Audited Commit:** `69b0b9b` · **Live Target:** `http://127.0.0.1:4173/` (`dist/`)

---

## 1. P0 Findings (Factuality, Brand Integrity, Privacy, Broken Behavior)

| ID | Issue | File / Evidence |
| :--- | :--- | :--- |
| **P0-1** | **OG share card still displays retired `TrustRAG` brand** | `assets/og-image.jpg` (`85 KB`, visually inspected) prints `SYS-01 · TrustRAG` in bottom-left tile. |
| **P0-2** | **Open Skillbook counts outdated (`52` skills / `86` checks)** | `src/data/projects.jsx:188-214`, `llms.txt:18` vs `My-Work/open-skillbook` `v1.9.0` (`2026-12-29`): **68 skills, 62 stdlib helpers, 219 ref playbooks, 85 golden rubrics, 177 trigger queries, 21 verifier tasks, 177 unit tests**. |
| **P0-3** | **CiteLatch metrics, retry cap, branch link & solo label contradict `My-Work/citelatch-rebrand`** | `src/data/projects.jsx:45-85`, `src/data/workbench.jsx:14-28`, `llms.txt:14`: still cites `solo`, branch `feature/citelatch-rebrand` (merged to `main` at `cb29013`), `≤2` retries (`models.yaml:273` ships `max_recovery_attempts: 1`), `1,176` tests / `84.06%` (Dec 26 @ `62b6e9e` verified `1,206` backend / `84.51%` + `134` Vitest), and `v1.33` MLX `17/27` (`v1.39` MLX is `22/27`, `1.0000` on `16/19`). `CITATION.cff` lists **6 authors**; `git shortlog -sn` shows Maithresh `747` commits (~95%) + 3 teammates `40` commits. |
| **P0-4** | **Resume Crew workbench copy claims `ngrok` share (removed in repo)** | `src/data/workbench.jsx:139` says *"public ngrok share is optional and password-protected"*. `My-Work/Resume_Crew` commit `be4eeb3` **removed ngrok** and uses Gradio's authenticated public tunnel (`GRADIO_SHARE=true`, requiring `GRADIO_AUTH_USER` + `GRADIO_AUTH_PASS`). |
| **P0-5** | **SignatureSense claims `"wrote integration tests"` with 0 test files in repo** | `src/data/sections.jsx:49` vs `My-Work/SignatureSense`: **0** test files found across the repository. Needs factual check/softening. |
| **P0-6** | **Hero portrait SMIL animation bypasses `prefers-reduced-motion: reduce`** | `assets/illustrations/terminal-portrait.svg` (`36 KB`) contains **106 `<animate>` + 106 `<set>` + 53 `<clipPath>`** tags. Loaded via `<img src>`, external SVG SMIL ignores page CSS reduced-motion rules (verified live under Playwright `reducedMotion: 'reduce'`). |
| **P0-7** | **Invalid Astryx `<Text color="muted">` prop silently renders white `#f4f2ed`** | `src/features/background/SiteFooter.jsx:43-106`. `npx astryx component Text` only allows `'primary' | 'secondary' | 'disabled' | 'placeholder' | 'accent' | 'inherit'`. Confirmed `SECTIONS`, `PROFILES & CONTACT`, and copyright render `rgb(244,242,237)`. |
| **P0-8** | **Updated `resume/Resume.pdf` still exposes personal phone number & omits full-time / Backend Engineer** | Read-only inspection of locally modified `resume/Resume.pdf`: now includes **CiteLatch** and **Open Skillbook** (great!), but still reads *"Seeking AI/ML, GenAI and data internships"*, omits *Backend Engineer*, exposes a personal phone number (`[REDACTED]`) publicly, and has a hyphenation/ligature artifact (`localfirst`) in the text layer. |

---

## 2. P1 Findings (Performance, Caching, Build, Subpath Deploy, UX)

| ID | Issue | File / Evidence |
| :--- | :--- | :--- |
| **P1-1** | **Unused `Figtree` font bloat (~69 KB, 8 WOFF2 files, 20 CSS rules)** | `src/astryx-themes.js:8` imports `@astryxdesign/theme-neutral/fonts.css`. Site renders `Newsreader Variable`, `Inter`, and `JetBrains Mono` only. |
| **P1-2** | **Duplicate assets emitted in `dist/assets/`** | `vite.config.js` lets Vite emit hashed copies (`favicon-*.svg`, `site-*.webmanifest`, `terminal-portrait-*.svg`, 9 project icons) **and** runs `cpSync('assets', 'dist/assets')`. |
| **P1-3** | **1-year `immutable` cache header applied to unhashed assets** | `_headers:16-17` applies `public, max-age=31536000, immutable` to all `/assets/*`, trapping unhashed `og-image.jpg` (and any static files) on Cloudflare cache for up to a year. |
| **P1-4** | **GitHub Pages subpath (`/maithresh.sh/`) breaks font preloads & `@font-face` URLs** | `index.html:18-19` and `src/styles/tokens.css:7-18` hardcode root-absolute `/fonts/...` instead of base-relative URLs. `Newsreader Variable` (`129 KB` normal + `143 KB` italic) is not preloaded (`FCP 740 ms` on localhost). |
| **P1-5** | **Custom cursor hides native I-beam / pointer / resize / not-allowed cursors** | `src/styles/monograph.css:920-923` sets `html.has-custom-cursor * { cursor: none !important; }`. `pointerEffects.js` also calls `getBoundingClientRect()` on every `pointermove`. |
| **P1-6** | **Workbench conduit dots stretch into ovals & stage numbering clashes** | `ArchitectureWorkbench.jsx:110-161`: `preserveAspectRatio="none"` on `<svg viewBox="0 0 1000 18">` distorts `<circle r="4">` into wide horizontal ellipses; cards 1–3 read `STAGE 01-02`, `03-05`, `06-08` while card 4 reads `STAGE 04 // VERDICT`. |
| **P1-7** | **`manualChunks` leaks React runtime into `icons` chunk** | `dist/assets/icons-Cy_ALV1g.js` is `18,087 B` for 7 Lucide icons — starts with `Symbol.for('react.transitional.element')`. |
| **P1-8** | **High DOM count (`1,964`) & `390` inline `style` attributes** | SVG contribution heatmap emits 365+ `<rect>` + 365+ `<title>` (~730 DOM nodes) + per-cell `style="--col: N"`. `BackgroundAndContact` chunk is `195,502 B`. |
| **P1-9** | **Desktop nav lazy-scroll uses arbitrary `400 ms` `setTimeout`** | `Navbar.jsx:163-176` lacks focus transfer and breaks if a chunk loads slower than 400 ms. |
| **P1-10** | **CSS bundle size (`365 KB` / `373,124 B`) & Astryx guideline drift** | `@astryxdesign/core/dist/astryx.css` (`307 KB`) + `theme-neutral` (`30 KB`) + `fonts.css` (`3.7 KB`) + `monograph.css` (`1,927` lines, `27 !important`). `src/` contains `136` raw `<div>`/`<span>` tags and `94` `#hex` literals. |

---

## 3. P2 Findings (Polish, Consistency, Minor A11y, Docs Drift)

| ID | Issue | Evidence |
| :--- | :--- | :--- |
| **P2-1** | **Peak Day tile has `cursor: pointer` on whole tile, but only the number is a `<button>`** | `BackgroundAndContact.jsx:315-333`. |
| **P2-2** | **Intensity legend (`Less…More`) stays visible in `Monthly` bar-chart mode** | Legend does not filter bars. |
| **P2-3** | **Coarse-pointer target heights** | `SegmentedControl size="md"` renders `24 px` high; `.contrib-legend-swatch` is `24×24 px` without coarse-pointer enlargement. |
| **P2-4** | **Footer duplicates `"Maithresh Vaddi"` stacked vertically** | `SiteFooter.jsx:24-32`. |
| **P2-5** | **Astryx `Badge` & icon semantics** | `EducationLedger.jsx:47` puts date/location in `<Badge>` instead of plain metadata text. `FeaturedSystems.jsx:126` uses `'arrowUp'` instead of `'chevronUp'`. |
| **P2-6** | **Hero portrait intrinsic dimension mismatch & blank top rows** | `HeroSection.jsx:105-106` declares `840×875` (`0.96` ratio) vs SVG `820×810` (`1.012`); lines `r0`–`r4` are empty spaces. |
| **P2-7** | **Stack accent chip imbalance** | `src/data/stack.jsx`: only domain 1 (`LLM / Agentic AI`) highlights blue chips. |
| **P2-8** | **Docs / metadata drift** | `README.md`, `design-system/README.md`, and `brand/maithresh-mark-kit/USAGE.md` cite removed `assets/brand/maithresh-mark.svg`, moved `brand/maithresh-mark-kit/`, missing `favicon-16/32/48.png`, and `13`/`14` project icons (actual: **9**). Primary button contrast documented as `5.17:1` (`#fff`) but actually renders **`4.62:1`** (`#f4f2ed` on `#2563eb`). `sitemap.xml` `lastmod` is `2026-12-09`. `.oxlintrc.json` ignores `my-Projects` instead of `My-Work`. `refresh-contrib.yml` comment misstates `deploy-pages.yml` behavior. |
| **P2-9** | **`tests/verify.js` blind spots** | Checks `dist/assets/brand/favicon.svg` instead of emitted hashed `<link rel="icon">`; skips `dist/fonts/*` and Astryx prop validity. |
| **P2-10** | **Long, flat `§01` scroll (`2,422 px` / `8,499 px` total) & missing social/domain icons** | Five stacked rows look identical; `CONTACT_LINKS` lacks icons on LinkedIn/GitHub/LeetCode/HackerRank; `StackMatrix` and `AutomationsAndTeam` lack domain glyphs. |
| **P2-11** | **CareerOS-Pro caveat omission** | `My-Work/CareerOS-Pro/README.md:103-105` explicitly clarifies the HTTP API does not yet expose the `human_review` approval/resume workflow. Should be stated honestly. |
| **P2-12** | **Light-mode favicon legibility** | `assets/brand/favicon.svg` uses Bone `#f4f2ed` M-chevron with no `@media (prefers-color-scheme: light)` override — low contrast on light browser tabs. |

---

## 4. Live Playwright Measurements (`127.0.0.1:4173`)

- **Viewport overflow sweep:** `0 px` at `320×700`, `390×844`, `768×1024`, `1024×768`, `1280×720`, `1440×900`.
- **DOM & timing:** `1,964` DOM nodes, `8,499 px` scroll height, `390` inline `[style]` nodes, `35` SVGs, `42` links (`23` `target="_blank"`, `0` missing `noopener`), `first-paint: 556 ms`, `FCP: 740 ms`, `domContentLoaded: 98 ms`.
- **Contrast (computed):** `.section-index-meta` `5.81:1`, `.specimen-k` `5.50:1`, `.stage-code` `5.69:1`, `.contrib-axis-label` `7.17:1`, `.contrib-footer` `5.50:1`, `.nav-link` `8.13:1`, `.ledger-val` `7.25:1`, primary `.astryx-button` `4.62:1` (tight AA — `#ffffff` ink raises to `5.17:1`).
- **Reduced motion reload:** `has-custom-cursor: false`, `dotCount: 0`, `brandBarAnimation: none`, `heroArriveAnimation: none` — **but** `terminal-portrait.svg` SMIL still animates.
- **Section heights (1440 px):** Hero `723 px`, `§01 Systems` `2,422 px`, `§02 Workbench` `1,001 px`, `§03 Automations` `1,209 px`, `§04 Stack` `800 px`, `§05 Background` `1,111 px`, `§06 Contact` `809 px`, Footer `354 px`.
- **Scratch captures (gitignored `.playwright-mcp/`):** hero `1440×900`, full-page `1440×900`, workbench idle & simulated, contact `12M` & `Monthly`, mobile `390×844` hero & open drawer.

---

## 5. File-by-File Quick Map

- **`package.json`:** Clean React 19.2 / Vite 8.3 / Astryx 0.7.17. `@stylexjs/stylex` is an Astryx peer dep — keep.
- **`vite.config.js`:** Fix wholesale `cpSync` duplication + `manualChunks` React leak.
- **`_headers`:** Strong CSP/COOP/CORP/HSTS; split caching rule so unhashed static files (`og-image.jpg`, `robots.txt`, `llms.txt`) do **not** get `immutable`.
- **`index.html`:** Fix root-absolute font preloads + add `Newsreader` preload + external CSP-safe `theme-init.js`.
- **`src/astryx-themes.js`:** Stop bundling unused `theme-neutral/fonts.css` (`Figtree`).
- **`src/theme/monographTheme.js`:** Upgrade to true dual-mode `[light, dark]` pairs + register Lucide semantic `icons`.
- **`src/styles/tokens.css` & `monograph.css`:** Add light-mode tokens, blueprint/grain surface, typography craft (`tabular-nums`, `slashed-zero`, `balance`/`pretty`), remove `cursor: none !important`, prune `!important` overrides.
- **`src/data/projects.jsx`, `workbench.jsx`, `sections.jsx`, `stack.jsx`:** Sync strictly to `My-Work/` (see [03-my-work-source-of-truth.md](./03-my-work-source-of-truth.md)).
- **`assets/brand/favicon.svg`, `assets/og-image.jpg`, `assets/illustrations/terminal-portrait.svg`:** Adaptive light/dark favicon; regenerate `og-image.jpg` for CiteLatch; trim portrait whitespace + fix reduced-motion SMIL bypass.
