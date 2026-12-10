# 07 — Repository Cleanup Report

Date: 2026-12-10 · Rule applied: nothing deleted without grep-verified zero references in `src/`, `index.html`, `tests/`, `scripts/`, `vite.config.js`. All changes uncommitted (per instructions).

## Deleted files (8)

| File | Evidence of non-use |
|---|---|
| `assets/project-icons/ai-blog-writing-crew.svg` | Basename hits = 0 outside eager glob; never selected by `mark()` in `projects.jsx` (9 of 14 icons used) |
| `assets/project-icons/coursefinder-agent.svg` | same |
| `assets/project-icons/email-inbox-summarizer.svg` | same |
| `assets/project-icons/foodmunch.svg` | same |
| `assets/project-icons/salary-insights.svg` | same |
| `assets/brand/favicon-16.png` | Zero references; `index.html` uses `favicon.svg` + `favicon.ico` + apple-touch-icon |
| `assets/brand/favicon-32.png` | same |
| `assets/brand/favicon-48.png` | same |

Effect verified in build: `dist/assets/project-icons/` now contains 9 files (was 14); favicon PNGs absent from `dist/assets/brand/`.

## Moved files

- `assets/brand/maithresh-mark-kit/` (14 files) → `brand/maithresh-mark-kit/`. The kit is brand source material, but `vite.config.js` blind-copies `assets/` into `dist/`, so it was shipping publicly. Moving it out of `assets/` stops the deploy copy while preserving the files; `index.html` source comment updated. Verified absent from `dist/assets/brand/`.
- `src/data/content.jsx` → `src/data/content.js` (no JSX remained after barrel removal); `tests/verify.js` required-path updated. Import in `Navbar.jsx` was extensionless and needed no change.

## Code deduplication & dead-code removal

- **Barrel dead re-exports removed** (`content.jsx` re-exported 8 names with zero barrel imports; all consumers import data files directly). File now exports only `GITHUB` + `RESUME_URL`.
- **`RESUME_URL` deduplicated:** was defined verbatim in `HeroSection.jsx` and `BackgroundAndContact.jsx`; now exported once from `data/content.js`.
- **Dead data fields removed (19):** `stack.jsx` `file:`×4 + `icon:`×4; `sections.jsx` `AUTOMATIONS[].icon`×4, `GROUP_PROJECTS[].file`×2, `CERTS[].file`, `WORKSHOPS[].file`×4 (former `.sh`-era metadata no renderer reads — grep-verified). `CONTACT_LINKS` icon slot dropped; both consumers simplified from `[href, , label]` to `[href, label]`. No rendered output changes (consumers never read the fields).
- **CSS dead code:** `.editorial-ledger-grid--three` base rule + responsive reference (0 JSX uses); redundant `.specimen-portrait img` duplicate inside ≤640px block (identical to base); split `.contrib-cell:hover` rules merged; hardcoded `620ms`/`420ms` durations tokenized to existing `--duration-signal`/`--duration-trace`; unused `--semantic-success` token deleted.
- **Unused imports removed** after split: `Badge`, `Link`, `Token`, `VStack`, `Text` in `BackgroundAndContact.jsx` (lint-verified).

## Component split

`src/features/background/BackgroundAndContact.jsx`: **695 → 504 lines**, via verbatim extraction (no logic changes):
- `src/features/background/EducationLedger.jsx` (103 lines) — static Education/Certs/Workshops section; zero state deps.
- `src/features/background/SiteFooter.jsx` (116 lines) — entire site footer incl. `FOOTER_NAV_LINKS` (moved with its only consumer); zero state deps.

The remaining component keeps the cohesive stateful core (contributions fetch, heatmap geometry/keyboard, monthly bars, legend, contact actions). Splitting the heatmap further was evaluated and deferred: `hoveredDay`/`hoveredMonth` state is shared across metrics tiles, inspector, bars and legend, so extraction would require prop-drilling that obscures the flow. `monograph.css` (1,773 lines) was **not** split: it is cascade-ordered by design (base → responsive → touch → contrast/reduced-motion → print), and splitting risks silent specificity/order changes for no runtime gain.

## Kept intentionally (verified references)

- `assets/brand/linkedin-banner.jpg` — unreferenced by the site, kept as the owner's manual-upload asset.
- `src/astryx-themes.js` `themeModes` export — generated file ("do not edit manually"); regen-owned, left alone.
- `design-system/tokens.json` — documented mirror of runtime tokens (D1 governance decision), synced manually.
- `.dl-reset` — alive (3 consumers).
- `My-Work/` — correctly gitignored, 0 tracked files; nested repo clones are workspace-local by design.
- `assets/.DS_Store` etc. — on disk only, untracked + ignored, filtered from dist by `skipOsFiles`.
- All dependencies: every `package.json` dependency has live imports (Astryx core/cli/theme-neutral, StyleX runtime via Astryx, fontsource Newsreader, auto-animate, lucide, React). `wrangler` is the documented Cloudflare deploy path. **No dependency removed**; lockfile updated by `npm audit fix` (see security report).

## Verification

`npm run lint` clean · `npm test` 10/10 · `npm run build` + `tests/verify.js` pass · Astryx doctor 25 pass / 0 warn / 0 fail · dist contents checked (9 project icons, no brand kit, fonts present). Working tree left uncommitted per instructions.
