# 12 — Deep Clean

Date: 2026-12-10 · Full tracked-file audit (134 files) with reference checking before every deletion. No functional code changes; site behaviour identical after cleanup (verified by from-scratch build).

## Reference audit findings

- **Every tracked asset checked** by basename grep across `src/`, `index.html`, `vite.config.js`, `tests/`, `assets/site.webmanifest`, `.well-known/`: favicon set, og-image, manifest, 9 project icons, portrait — all referenced. `linkedin-banner.jpg` had **zero** references (owner upload source that was being shipped to dist by the wholesale static-copy step).
- **Dependencies:** `@stylexjs/stylex` looks unused by direct import but is a **peer dependency of `@astryxdesign/core`** (verified in core's `package.json`) — correctly a direct dependency, kept. All other deps grep-verified in use (`@astryxdesign/cli` via `npx astryx doctor` in `deploy:check`; theme/fontsource/auto-animate/lucide/react all imported).
- **Src exports:** `GITHUB`, `RESUME_URL` and all section/data modules have live callers; no dead src files found.
- `GEMINI.md` is a live Astryx-managed pointer to `AGENTS.md` — kept. `CHANGELOG.md`, `design-system/`, `brand/maithresh-mark-kit/` are referenced docs/brand sources — kept.

## Changes

| Action | Detail |
|---|---|
| Moved | `assets/brand/linkedin-banner.jpg` → `brand/linkedin-banner.jpg` (git rename). Preserved in repo as the LinkedIn upload source; no longer copied into `dist/` (the `assets/` wholesale copy step no longer ships it). Its previous public URL `/assets/brand/linkedin-banner.jpg` will 404 after deploy — nothing referenced it. |
| Deleted (9 evidence PNGs) | Duplicate/misfired captures with no report references: 08-evidence `desktop-1440-hero`, `desktop-1440-hero-after`, `mobile-390-hero`, `mobile-390-hero-top`, `mobile-390-after-touchfix`, `tablet-768-hero`, `logo-animated-early`, `logo-animated-front`; 09-evidence `mobile-390-top`. Kept per-cycle heroes/drawer/final-state evidence (report 08 evidence list updated to match). |
| Compressed | Kept large PNGs re-encoded via PIL (max 1400px wide): glow hover 1578→443 KB, desktop full-time 1704→521 KB, hero-top 564→429 KB, stack 460→288 KB. |
| Local only | Removed `.playwright-mcp/` tool state and local `.DS_Store` files outside `My-Work/` (all gitignored; `My-Work/` untouched). |

Net tracked saving ≈ 5.5 MB of binary evidence/asset weight; no source files deleted.

## Verification

- `rm -rf dist && npm run build` from scratch: pass (proves no stale artifact dependencies), plus `tests/verify.js`, lint, unit tests 10/10 — all after cleanup.
- Post-push: live homepage serves the same JS/CSS hashes as the clean local build. Removed banner URL: **404 on the GitHub Pages build** (verified); Cloudflare production still served the cached copy at last check (`cf-cache` + 1-year immutable header; no `CLOUDFLARE_API_TOKEN` in this env to list/purge deployments) — new Cloudflare deployments no longer include the file, so it clears on cache expiry/purge. All referenced assets (favicons, manifest icons, og-image, project icons, portrait, resume PDF) resolve from dist as before.
