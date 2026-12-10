# 07 — Code & Security Audit

Date: 2026-12-10 · Sources: dedicated security-reviewer agent (read-only) + code-reviewer agent + own DOM/grep verification. No files were edited by the auditors; fixes listed were applied separately and re-validated.

## Summary

- **Shipped-site risk: LOW.** 0 critical, 0 high in the deployed bundle.
- **This cycle: `npm audit` went from 7 high / 1 moderate → 0 vulnerabilities** (lockfile-only updates within declared semver ranges; `package.json` unchanged).

## Findings & disposition

### Medium 1 — GitHub Pages mirror had no security headers (FIXED)
`_headers` (CSP, X-Frame-Options, nosniff, HSTS, COOP/CORP, Permissions-Policy) only applies on Cloudflare Pages; GitHub Pages ignores it, and the mirror had no meta fallback.
- **Fix:** build-only CSP `<meta>` injected by a Vite plugin (`apply: 'build'`, so dev/HMR is unaffected). Policy mirrors `_headers` minus `frame-ancestors`/`upgrade-insecure-requests` (invalid in meta). Verified present exactly once in `dist/index.html`.
- **Residual:** `X-Frame-Options` cannot be expressed in meta; clickjacking protection on the mirror remains partial. Canonical host (Cloudflare) is fully headered. Accepted.

### Medium 2 — High advisories in dev toolchain (FIXED)
`vite` launch-editor advisories, `wrangler → miniflare → sharp/undici/ws`. **Fix:** `npm audit fix` (lockfile-only). Re-audit: **0 vulnerabilities** across 327 packages. None of the affected packages ship in the browser bundle; production runtime deps (React 19.2 etc.) were clean before and after.

### Low 3 — CSP `style-src 'unsafe-inline'` (accepted)
Required by Astryx StyleX runtime injection + React inline styles. `script-src 'self'` without `'unsafe-eval'` is strict; no unsafe-HTML sink exists for style injection to abuse. Defense-in-depth debt only.

### Low 4 — `My-Work/` nested `.env.example` files (owner glance needed)
Gitignored workspace clones contain `.env.example`/`.env.test` files; a few values are longer than obvious placeholders (flagged by length/class only — no values reproduced here). They never reach `dist/` (only allow-listed static entries are copied). **Action for owner:** one-time manual glance at `CrimeSleuth/backend/.env.example`, `MCP_Agentic_DocuChat/.env.example` in your local clones if that folder is ever shared/zipped.

### Low 5 — CI actions pinned by mutable tags; weekly auto-commit workflow (accepted)
Least-privilege permissions already (`contents: read` deploy; concurrency guard). Auto-committed data is contributions JSON rendered through React escaping only. Pinning action SHAs was evaluated and deferred as blind-edit risk outweighs the low residual.

### Low 6 — Third-party contributions API trust (HARDENED this cycle)
Fetch already validated envelope (ok/array/length/total). **Fix:** per-item schema filter added — items must have string `date` and finite numeric `count` before entering state/rendering. All render paths are React-escaped text/attributes; no HTML sink exists.

## Verified clean (evidence)

- **Secrets:** scoped grep of `src/`, configs, workflows, `dist/` bundle — 0 hits (keys, tokens, JWTs, private keys). No root `.env`. No sourcemaps in dist.
- **Unsafe HTML:** 0 `dangerouslySetInnerHTML` / `innerHTML` writes / `eval` / `Function` / `javascript:` hrefs / iframes in `src/`.
- **External links:** all 11 `target="_blank"` occurrences carry `rel="noopener noreferrer"` (agent grep + own DOM check: 0 missing).
- **Headers (Cloudflare, live-verified by agent):** nosniff, XFO DENY, strict Referrer-Policy, restrictive Permissions-Policy, HSTS preload, COOP/CORP same-origin, CSP as documented.
- **Third-party runtime origins:** exactly one — `github-contributions-api.jogruber.de` (preconnect + CSP allow-list). Fonts self-hosted. No analytics/CDN scripts.
- **Input surface:** no forms, no URL-param handling, no storage APIs. Clipboard writes a constant. Contributions fetch is the only external-data boundary.

## Code-quality findings carried into fixes

From the code-reviewer pass (details in `07-design-refinement-report.md` / `07-animation-effect-recommendations.md`): invalid `<dl>` peak tile (fixed), SVG `role="img"` on interactive element (fixed to `group`), reduced-motion gaps in scroll-progress + JS smooth scroll + Astryx-internal animations (fixed), unthrottled `MutationObserver` in Navbar (routed through RAF scheduler), sections without landmarks (fixed), inconsistent new-tab warnings (fixed). Deferred with reasons: roving-focus heatmap grid, typography-rule merge, `!important` removal on dimmed cells, BackgroundAndContact deeper split (state-shared heatmap core kept whole; static sections extracted).

## Dependency changes this cycle

`package-lock.json` only (1003 insertions / 877 deletions from `npm audit fix` within existing `^` ranges). No `package.json` changes, no new dependencies. Build + tests + doctor re-validated after the update.
