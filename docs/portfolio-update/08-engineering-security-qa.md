# 08 — Engineering, Accessibility, Performance & Security Audit + QA

Date: 2026-12-10 · **Nothing committed/pushed/deployed.** Live site build hash (`index-BUWbO9TC.js` at audit start) matched local `dist/` — the deployed site is this codebase.

## Commands run (actual results, this cycle)

| Command | Result |
|---|---|
| `npm run lint` (oxlint `src`) | Clean (before and after edits) |
| `npm test` (`node --test tests/contribStats.test.js`) | **10 pass / 0 fail** |
| `npm run build` (vite + `tests/verify.js`) | **Pass** — after each edit batch |
| `npx astryx doctor --built dist` | **25 pass / 0 warn / 0 fail**, 13 info |
| `npm audit` | **0 vulnerabilities** |
| `gh api user` / `gh repo list` | Authenticated; profile + 22 public repos read (see 08-source report) |
| Open Skillbook `pytest --collect-only` | 86 tests collected (verifies portfolio claim) |
| CareerOS-Pro `pytest --collect-only` | **Failed to collect in this env** (16 import errors — deps not installed here). 261-case claim rests on the repo's own `requirements.txt` record, not re-execution |
| TrustRAG suites | **Not executed** (no `.venv` in the local clone). Counts verified by source counting (827 `def test_` / 71 files) |

## Architecture review

Single-page React 19 + Astryx + Vite. `App.jsx` lazy-loads five sections with idle/proximity prefetch (`sectionLoaders.js`, skipped on Save-Data/2G); per-section `ErrorBoundary`. Data is split by domain (`data/projects.jsx`, `sections.jsx`, `stack.jsx`, `workbench.jsx`); features by section. Largest files: `monograph.css` (~1,790 lines after this cycle's additions), `BackgroundAndContact.jsx` (510 — already split in the `07` cycle; `EducationLedger`/`SiteFooter` extracted), `Navbar.jsx` (244). Line counts are within the repo's established pattern; a further split of `BackgroundAndContact` was considered and rejected — the remaining mass is the telemetry state machine, which would fragment into prop-drilling without benefit. No restructuring performed this cycle.

Dead-code check: all `src/` exports are imported (grep-verified for the small utils/data modules); no `TODO`/`FIXME`/`console.*` in `src/`; no tracked `.DS_Store` (gitignored). `assets/brand/linkedin-banner.jpg` ships in `dist/` via the static-copy plugin — intentional owner upload asset (per `07` report), left alone. Root `brand/` and `design-system/` are not deployed.

## Performance (measured build output)

- `dist/` total **2.3 MB**. Largest: react-vendor 210 kB (65 kB gzip), BackgroundAndContact chunk 196 kB (59 kB gzip — Astryx SegmentedControl/Spinner graph), index JS 130 kB, CSS 363–371 kB (58 kB gzip, Astryx core styles dominate).
- Fonts: Inter + JetBrains Mono self-hosted from `/fonts/*.woff2` with preloads matching `@font-face` URLs exactly (verified single-fetch in earlier Brave network log; this cycle's network list shows fonts served 304 from preview cache). Newsreader Variable via fontsource (latin 132 kB + italic 147 kB emitted; unicode-range means browsers fetch only needed subsets).
- No change made: bundle composition is Astryx-driven and was accepted in prior cycles; trimming would mean replacing Astryx components, which the task forbids unnecessarily. **Residual:** the 196 kB Background chunk is the largest lazy chunk; it loads on idle prefetch, not first paint.

## Accessibility (performed this cycle)

- Landmarks/headings: single H1; H2 per section with `aria-labelledby` resolving (Brave a11y snapshot); skip link to `#main`.
- Links: every `target="_blank"` in `src/` (9) carries `rel="noopener noreferrer"` (grep count parity). External links have descriptive `aria-label`s ("opens in new tab").
- Contrast (computed): primary 17.38:1, secondary 8.13:1, body `#b8bfcc` 10.52:1, subtle 7.57:1, muted 5.81:1, accent `#60a5fa` 7.65:1, token blue 9.85:1, white-on-cobalt 5.17:1 — all ≥ AA thresholds for their text sizes.
- Reduced motion: Brave emulation → hero opacity 1 / animation none / smooth-scroll off. `useAutoAnimateReducedMotion` keeps auto-animate in sync with OS setting. View Transitions gated on the same preference (`viewTransition.js`).
- Touch targets: fixed to 44px for all link/button CTAs except the telemetry SegmentedControl (24px, AA-minimum; §08 design report).
- Interactive checks in Brave: mobile drawer opens (`aria-expanded=true`, 7 links); workbench tab switch + sim verdict; archive expand + Voice filter (2 cards); heatmap 90D (live total updates) + Monthly (12 bars); copy-email flips label + live region announces. Console: **no errors** on the production preview build.
- **Keyboard verification (added on continuation, Brave `press_key`):** Tab order logical from skip-link through nav/hero/systems (2px solid outline on every sampled stop); a full Tab cycle from mid-page reached the footer and wrapped to the skip link with no traps or outline-less stops; Shift+Tab steps back correctly. Mobile drawer: Escape closes and returns focus to the Menu toggle; drawer link click closes, smooth-scrolls, and moves focus to the target section (`tabindex=-1` set by handler). Heatmap grid: ArrowRight/Left/Down/Up move ±1 week/±1 day correctly, End→last day, Home→first day, Escape clears the inspector to its default readout; SVG focus outline solid 2px. Workbench tabs: arrows move focus (manual activation), Enter activates the panel — valid ARIA tabs pattern.
- **Scrollspy sweep (continuation):** at 15 settled scroll positions exactly one `.nav-link.is-current` (zero above the first section, `#contact` at page bottom). The recurring "dual underline" screenshot is `:hover::after` coinciding with `is-current::after` during the scaleX transition — explained, not a defect.

## Security (performed this cycle)

- **Live headers verified** (`curl -sI https://maithresh.pages.dev/`): `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; … object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests`, HSTS preload, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, COOP/CORP `same-origin`, strict Referrer/Permissions policies. Matches `_headers` in repo.
- Build-only CSP `<meta>` fallback for GitHub Pages mirror (`vite.config.js`) — `tests/verify.js` asserts dist index carries it once.
- No `dangerouslySetInnerHTML` / `innerHTML` assignment in `src/` (grep: none). No hardcoded secrets pattern matches in `src/`/`index.html`/`vite.config.js` (grep for key patterns: none).
- Contributions fetch (`BackgroundAndContact.jsx`): 6s abort timeout, response shape validated (`Array.isArray`, per-item `date` string + finite `count`, ≥300 entries) before replacing the bundled snapshot; failure falls back silently to the snapshot. Sole runtime external origin, allow-listed in CSP `connect-src`.
- Resume PDF opens with `rel="noopener noreferrer"`; all repo/external links likewise.
- `npm audit`: 0 vulnerabilities.
- **Residual (accepted, documented):** `style-src 'unsafe-inline'` is required by StyleX/runtime-injected Astryx styles; `font-src data:` serves fontsource fallbacks. Neither was changed.

## SEO / metadata

Title, description, canonical, OG/Twitter cards, JSON-LD `Person`, `robots.txt` (`Allow: /` + sitemap), `sitemap.xml` (single URL, `lastmod 2026-12-09`), `llms.txt`, `.well-known/ard.json`, webmanifest — all present and consistent with the unified title (verified by reading files; `tests/verify.js` gates dist copies).

## Repository cleanup

None performed this cycle beyond the three targeted fixes — prior `07` cycle already removed orphan icons/favicons and split oversized components, and this audit found no new dead files/deps (every dependency in `package.json` is imported: react, astryx core/theme, fontsource newsreader, auto-animate, lucide-react, stylex runtime via Astryx). `My-Work/` untouched (read-only). Untracked this cycle: only `docs/portfolio-update/08-evidence/*.png` (screenshots) plus the three `08-*.md` reports.

## Change inventory (working tree, uncommitted)

| File | Change |
|---|---|
| `src/styles/monograph.css` | `(pointer: coarse)` 44px floor extended to link-buttons (`.ledger-head a`, `.system-top`, `.hero-cta-row`, `.contact-actions`); new ≤768px nav breakpoint rule |
| `src/components/layout/Navbar.jsx` | Menu auto-close threshold 760 → 768px (matches CSS) |
| `src/data/projects.jsx` | TrustRAG 827 wording/scoping (2 lines) |
| `assets/illustrations/terminal-portrait.svg` | SMIL `begin` times ×0.2384 (5.9s → 1.5s reveal); glyph content unchanged |
| `docs/portfolio-update/08-*.md` + `08-evidence/` | This audit's reports + Brave captures (new) |

## Unresolved / owner-manual

1. GitHub profile README proof strip outdated ("6 featured / ~1,200 tests") — flag-only per owner answer.
2. LinkedIn: headline omits "Backend"; profile has no Education/Experience/Skills sections; About's MCP-agents local-runtime phrase is unsupported by those repos. Verified read-only on continuation — owner-manual edits (details in `08-source-verification-and-content.md`).
3. Resume PDF headline/contents diverge from portfolio (no .tex source in-tree) — owner to regenerate.
4. CareerOS-Pro 261-collected and TrustRAG JS-suite totals not re-executed here (missing local envs) — claims kept only where source-countable.
5. SegmentedControl 24px height; portrait SMIL vs reduced-motion (1.5s accepted); dual nav-underline single-frame sighting.
6. Commit/push/deploy: **not done** — awaiting explicit approval per task constraints.
