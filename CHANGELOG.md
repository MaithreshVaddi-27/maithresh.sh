# Changelog

All notable changes to `maithresh.sh` are documented here. Format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- **Critical bundle & DOM optimization:** Lazy-loaded `PortfolioCommandPalette` via `src/utils/sectionLoaders.js` (with `Save-Data`/2G-guarded idle and hover/focus prefetch), removing `CommandPalette` + `PROJECTS` data + extra Lucide icons from the initial `index-*.js` chunk; replaced ~368 nested SVG `<title>` nodes in the contribution heatmap with a single dynamic SVG `<title>` (~17% fewer total DOM nodes).
- **Runtime, UI & metadata polish:** Scoped `Navbar.jsx`'s `MutationObserver` to direct `#main` children (removing `subtree: true` thrashing on micro-interactions), aligned `PortfolioCommandPalette` row descriptions to the right edge (`.cmd-palette-row`), added `twitter:image:alt` to `index.html`, and updated `docs/SYSTEMS_AUDIT_AND_UPGRADES.md` status pointer.

## [4.2.0] — 2026-12-31

### Changed

- **Warm Archival Light Mode & Astryx-first theming (`monographTheme.js`, `tokens.css`, `useThemeMode.js`, `theme-init.js`):** Replaced `theme-neutral` cold-gray leaks (`--color-neutral`, `--color-background-gray`, `--color-background-popover`, `--color-overlay*`, `--color-shadow`, `--color-skeleton`, `syntax`, `button['variant:secondary']`, `segmented-control-item`) with a cohesive Warm Archival Paper palette (`#f7f4ee` canvas, `#fffdf9` surface + subtle paper elevation, `#ede7dc` recessed inset, `#181614` / `#38342e` / `#575046` / `#635b50` warm inks, `#1d4ed8` / `#1a44bf` cobalt, pure cobalt heatmap ramp `#e6dfd2` → `#193680`). Preserved Dark mode and restored calm `#b8bfcc` body prose. Added explicit `light-dark()` bridge pairs and synchronous transition suppression on theme toggle/OS change.
- **Project ordering & `My-Work` source-of-truth sync (`projects.jsx`, `workbench.jsx`, `sections.jsx`, `index.html`, `llms.txt`, `.well-known/ard.json`, `README.md`):** Moved `CareerOS-Pro` immediately after `Resume Crew` everywhere (`CiteLatch → Open Skillbook → Agentic DocuChat → Resume Crew → CareerOS-Pro`; Workbench: `CiteLatch → DocuChat → Resume Crew → CareerOS-Pro`). Aligned `CrimeSleuth` scope with committed `My-Work` code (`openai/clip-vit-base-patch16` + `yolov8n.pt` + Gemini, noting the resume's uncommitted Colab `.pth` caveat).
- **Dual-mode marks, typography & interaction polish (`ProjectMarks.jsx`, `FeaturedSystems.jsx`, `ArchitectureWorkbench.jsx`, `SystemDetailDrawer.jsx`, `BackgroundAndContact.jsx`, `monograph.css`):** Replaced dark-only `<img>` tiles with 9 dual-mode inline React SVG marks (keeping `assets/project-icons/*.svg` on disk; stopped emitting 9 duplicate unused SVGs into `dist/assets/`). Kept `terminal-portrait.svg` in an intentional `#11141b` obsidian bezel in both modes. Enforced `>= 12px` UI floor (`--font-size-xs: 0.75rem`, `0` HTML nodes `< 12px`), `16px` mobile CommandPalette input, `box-decoration-break: clone` inline `code`, `.stack-note` specificity (`13px`), generous section-rule descender spacing, quiet `secondary` row CTAs, adjacent `Copy email`, removed duplicate Drawer `Close` button, wrapped all `:hover` rules in `@media (hover: hover)`, scoped `0.96` `:active` scale, added `scroll-padding-block-start: 84px`, `overscroll-behavior: contain` on `dialog.astryx-dialog`, semantic active sim buttons, and progressive cobalt→amber/red SVG gradient conduits.

### Fixed

- Fixed zero-height horizontal SVG conduit `<linearGradient>` visibility by setting `gradientUnits="userSpaceOnUse" x1="12" y1="9" x2="988" y2="9"` (`ArchitectureWorkbench.jsx`).
- Fixed LightningCSS dropping unprefixed `backdrop-filter: blur(16px)` on `.site-header` by placing `-webkit-backdrop-filter` before `backdrop-filter` (`monograph.css`).
- Removed deprecated `browsing-topics=()` from `_headers` (`Permissions-Policy` console warnings: `1` → `0`).
- Removed dead `import.meta.glob` in `projects.jsx`, unused `.system-icon` / `.archive-icon` rules in `monograph.css`, and unused `--media-icon-plate` token in `tokens.css`.

## [4.1.1] — 2026-12-30

### Fixed

- **Vite 8 / Rolldown chunk isolation (`vite.config.js`):** Replaced deprecated `rollupOptions.output.manualChunks` with `rolldownOptions.output.codeSplitting.groups` using explicit priorities (`react-vendor` 30, `stylex-runtime` 20, `icons` 10). Stops React runtime (`react/cjs/react.production.js`) from leaking into `icons-*.js` (shrinking `icons` from 21 KB to 13 KB with 0 non-Lucide modules and eliminating the inverted `react-vendor → icons` import).
- **Contribution Monthly view copy (`BackgroundAndContact.jsx`):** Shows `"Hover or tap bars to inspect"` and the 12 displayed months (`YYYY-MM → YYYY-MM`) in `Monthly` mode instead of `"Hover cells or swatches"` and the 366-day matrix span.
- **Drawer top-right close button (`SystemDetailDrawer.jsx`):** Added an accessible `IconButton` close trigger to the drawer header row for mobile and short-viewport users.
- **DRY navigation helper (`src/utils/scrollToSection.js`):** Extracted duplicated scroll-and-focus polling logic shared by `Navbar.jsx` and `PortfolioCommandPalette.jsx`.
- **Dead token & discovery sync:** Removed unused `--media-dark-surface` from `src/styles/tokens.css`, added `Open Skillbook` (plus `Agent Skills` and `MLX`) to `index.html` JSON-LD and `.well-known/ard.json`, and synced `design-system/README.md`, `design-system/tokens.json` (adding Light palette), `docs/free-deploy-options.md`, and `docs/README.md`.
- **Verification gate (`tests/verify.js`):** Added regression assertions preventing React runtime leakage into `icons-*.js`, verifying `Newsreader Variable` preload links, webmanifest icon targets, `dist/resume/Resume.pdf` world-readable permissions (`0644`), and newly added modules.
- **OS-aware command palette & Drawer polish:** Added `src/utils/platform.js` so Navbar and `PortfolioCommandPalette` display `⌘K` on Apple devices and `Ctrl+K` on Windows/Linux (matching Astryx `useHotkeys('mod+k')`); added distinct Lucide/GitHub icons per command row and synchronous external `window.open` invocation (avoiding popup blockers); kept `SystemDetailDrawer` content mounted during exit animation.
- **`My-Work` project ordering & workshop enrichment:** Promoted `Open Skillbook` (`v1.9.0`) to `SYS-03` (`CiteLatch → CareerOS-Pro → Open Skillbook → Agentic DocuChat → Resume Crew`), aligned `ArchitectureWorkbench` tab order (`CiteLatch → CareerOS-Pro → DocuChat → Resume Crew`), synced `index.html`/`llms.txt`/`README.md`, and enriched `NxtWave`, `Outskill Cohort C144`, `AI 2.0 Mega Workshop` (`PocketVerse`/`Budget-Quest`), `StudyComrade` (23-cell Colab EDA), and `Figma UX` (`OLA`) entries directly from `My-Work/`.
- **Touch targets, Monthly reset, privacy & version alignment:** Added `@media (pointer: coarse)` 44 px floor on `SegmentedControl` radio items, reset heatmap `lockedLevel` in `Monthly` mode with rolling-window sublabel clarity, fixed `og:image:alt`, synced `package.json` / `design-system/*` to `4.1.1`, fixed `docs/free-deploy-options.md` `_headers` block count (`2` → `5`), cleaned `refresh-contrib.yml` stale comment, fixed `resume/Resume.pdf` permissions (`0600` → `0644`), redacted literal phone digits in working-tree audit reports, and untracked `docs/portrait-concepts/` + ignored `docs/proffesional-passport-size-pic.png` (kept locally on disk).

## [4.1.0] — 2026-12-30

### Changed

- **Theme bridge, contrast & hygiene (`8723346`):** Derived custom CSS roles from `[data-astryx-theme]` via `color-mix()`, verified WCAG AA badge contrast across both modes, tuned the responsive nav breakpoint (`860px`), externalized `assets/illustrations/paper-grain.svg` (zero `data:` URIs), cleaned obsolete evidence screenshots, and added initial dual-mode SVG portrait concepts in `docs/portrait-concepts/`.

## [4.0.0] — 2026-12-30

### Added

- **Adaptive Light / Dark Mode & Astryx Upgrades (`7569d00`):** Dual-mode `[light, dark]` theme pairs (`Archival Paper` `#f8f6f1` / `Obsidian` `#0b0d11`), CSP-safe external `public/theme-init.js`, `useThemeMode` OS-tracking hook, adaptive `assets/brand/favicon.svg`, `⌘K` `PortfolioCommandPalette`, `SystemDetailDrawer` (`Drawer`), `MobileNav`, `CodeBlock` trace JSON viewer, CC0 monochrome `BrandIcons.jsx`, and blueprint hairline + paper-grain hero backdrop.

### Changed

- **Repository Fact-Sync (`My-Work/`):** Updated `CiteLatch` (`main`, `lead author`, `max_recovery_attempts: 1`, `1,206` backend / `134` Vitest, `v1.39` `22/27` Ollama & MLX, regenerated `assets/og-image.jpg`), `Open Skillbook` `v1.9.0` (`68` skills, `62` stdlib helpers, `177` unit tests), `Resume Crew` (`GRADIO_SHARE=true` authenticated tunnel, ngrok removed), `CareerOS-Pro` (`human_review` HTTP API caveat), and `SignatureSense` (scoped frontend contribution).
- **Build, Fonts & UX:** Intercepted unused `@astryxdesign/theme-neutral/fonts.css` (`Figtree`), replaced wholesale asset copy with selective `STATIC_FILES`/`STATIC_DIRS`, added unhashed `Cache-Control` overrides in `_headers`, rebased subpath `/fonts/` URLs, converted `terminal-portrait.svg` from SMIL to reduced-motion-safe CSS keyframes (`820×735`), preserved the native OS cursor, fixed invalid `<Text color="muted">` in `SiteFooter.jsx`, and rendered perfectly circular HTML pipeline conduit dots.

### Earlier Unreleased (v3.x)

- **Contribution Telemetry (`BackgroundAndContact.jsx` & `contribStats.js`):** Redesigned the GitHub contribution cadence section with an Astryx `SegmentedControl` view switcher (`12M Matrix`, `90D Zoom`, `Monthly` bar chart), live computed KPI tiles (total, active days, longest streak, peak day), month/weekday axes, interactive day/month inspector bar, legend intensity spotlighting, and scroll-triggered SVG column cascades with reduced-motion bypass.
- **Deploy Gates:** Added `.node-version` (`22.13.0`), `engines.node` check in `package.json` + `tests/verify.js`, and `npm run deploy:check`.

### Changed

- **Education Cleanup & Ergonomics:** Removed the `labs.sh` Hands-on Labs entry from Education & Applied Training (`3 CREDENTIALS` symmetrical 3-column grid), added sticky-header `scroll-margin-top` offsets across sections, split interactive Astryx controls into a dedicated bundle chunk, and cleaned temporary files.
- **Responsiveness, Motion & Cleanup:** Added `@formkit/auto-animate` mobile drawer reveal, click-outside & resize auto-close, universal `--scroll-progress` reading indicator fallback, `480px` / `1040px` responsive breakpoints, Cobalt specimen card & featured row hover accents, `ErrorBoundary` reload action, responsive `SectionSkeleton` sizing, separated `stylex-runtime` bundle chunk, and `.DS_Store` static copy filtering in `vite.config.js`.
- **Identity & Target URL:** Updated navbar brand to `~/maithresh`, Cloudflare Pages project name to `maithresh` (`https://maithresh.pages.dev/`), canonical/OG/sitemap/ARD links, `README.md`, and `design-system/` spec (`3.4.0`).
- **Script Name Consistency:** Fixed `npm run refresh:contrib` comments in `scripts/refresh-contributions.mjs` and `src/data/contributions.json` to `npm run refresh:contributions`.

## [3.0.0] — 2026-11-27

### Added

- **Design system:** Migrated to the **Astryx Design System** (`@astryxdesign/core`, `@astryxdesign/theme-neutral`) and the **Systems Monograph** direction (Newsreader Variable serif headings, self-hosted Inter & JetBrains Mono, `#0b0d11` Obsidian ground, `#f4f2ed` Bone Ink, and WCAG AA Cobalt `#2563eb` / `#60a5fa`).
- **Brand kit:** Introduced Concept A (**Verified Monolith**) symbol, small-size favicon cut, and outlined lockups in `assets/brand/maithresh-mark-kit/`, plus matching OpenGraph social card (`assets/og-image.jpg`).
- **Loading & micro-interactions:** Added per-section `<Suspense>` boundaries with Astryx `<Skeleton>` fallbacks, idle + hover chunk prefetching, `<StatusDot>` and `<Spinner>` telemetry states, `@formkit/auto-animate` archive filtering, and reduced-motion-safe `document.startViewTransition` tab switching.
- **Discovery & deploy config:** Added `/llms.txt`, `/.well-known/ard.json` (ARD manifest), external `<link>` discovery headers, strict CSP (`script-src 'self'`, `object-src 'none'`, COOP/CORP in `_headers`), and `wrangler.toml`.

### Changed

- Reordered page sections for recruiter-first scanning (`Hero -> Featured Systems -> Architecture Workbench -> Workflows & Team ML -> Stack Matrix -> Education & Contact`).
- Harmonized hero terminal portrait SVG (`assets/illustrations/terminal-portrait.svg`) and all 14 `assets/project-icons/*.svg` assets to the Systems Monograph Cobalt & Bone palette.
- Converted GitHub contribution heatmap to an accessible single `<svg>` matrix with progressive live refresh, and removed `gsap`, `lenis`, and `@astryxdesign/theme-gothic`.

## [2.0.0] — 2026-11-19

### Added

- **Brand:** Contribution Mosaic logo system — parametric lattice master, transparent and compact cuts, horizontal/stacked lockups, favicon and PWA icon set, and a usage guide in `assets/brand/maithresh-mark-kit/`.
- **Deploy:** base-relative webmanifest paths, verified against both Cloudflare Pages root and the GitHub Pages `/maithresh.sh/` subpath.

### Changed

- **Architecture:** React 19 + Vite 8 SPA with GSAP/Lenis motion, modular section components, and an externalized stylesheet.
- **Design system:** cyber-terminal substrate with three accent colours (cyan, green, amber); violet and purple retired.
- **Accessibility:** labelled logo link, keyboard-reachable scroll regions, reduced-motion and high-contrast fallbacks.

### Fixed

- Webmanifest icon paths no longer 404 on the GitHub Pages subpath.

[Unreleased]: https://github.com/MaithreshVaddi-27/maithresh.sh/compare/v4.1.1...HEAD
[4.1.1]: https://github.com/MaithreshVaddi-27/maithresh.sh/compare/v4.1.0...v4.1.1
[4.1.0]: https://github.com/MaithreshVaddi-27/maithresh.sh/compare/v4.0.0...v4.1.0
[4.0.0]: https://github.com/MaithreshVaddi-27/maithresh.sh/compare/v3.0.0...v4.0.0
[3.0.0]: https://github.com/MaithreshVaddi-27/maithresh.sh/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/MaithreshVaddi-27/maithresh.sh/releases/tag/v2.0.0
