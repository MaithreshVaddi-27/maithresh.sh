# Final Verification Report — `maithresh.sh` (`v4.2.0`)

**Date:** 2026-12-31
**Tested Target:** Fresh production `dist/` served at `http://127.0.0.1:4181/` via `npx vite preview`
**Browser Tool Used:** Attempted **Brave DevTools MCP first** (`list_pages`) → blocked by macOS (`EPERM: operation not permitted, open '/Users/maithresh/Library/Application Support/BraveSoftware/Brave-Browser/DevToolsActivePort'`). Used **Playwright MCP** for all live rendering, contrast, interaction, and responsive evidence.

---

## 1. Automated Build, Lint, Unit & Doctor Gates

| Check | Result | Details |
| :--- | :--- | :--- |
| `npm run lint` (`oxlint src`) | **PASS** | `0 warnings, 0 errors` (32 files, 128 rules) |
| `npm test` (`tests/contribStats.test.js`) | **PASS** | `10/10` pass (`0` fail, `0` skipped) |
| `VITE_BASE=/maithresh.sh/ npm run build` | **PASS** | Subpath assets & `/maithresh.sh/fonts/*.woff2` verified |
| `npm run deploy:check` (root `/`) | **PASS** | `oxlint` + `vite build` + `tests/verify.js` + `npx astryx doctor --built dist` |
| `npx astryx doctor --built dist` | **PASS** | `25 pass, 0 warn, 0 fail, 13 info` (`button-actions` skipped on gitignored `My-Work/Github-repo's/SignatureSense/.../nav2.jsx`; `core-props` skipped — no TypeScript) |

---

## 2. Production Bundle & Cleanup Verification (`dist/assets/`)

- **9 duplicate unused `project-icons/*.svg` files eliminated** from `dist/assets/` (inline dual-mode `ProjectMarks.jsx` replaces `<img src>` copies; original `assets/project-icons/*.svg` preserved on disk).
- **Emitted key assets:** `index-CkeqODP6.css` (`381.95 KB` raw / `60.78 KB` gz, `-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)` verified), `icons-D3c9Tc01.js` (`14.64 KB` raw / `5.54 KB` gz, zero React leak), `Newsreader Variable` normal + italic preloaded, `paper-grain-*.svg` externalized, `0` `Figtree` files, `0` `data:` URIs.

---

## 3. Live Playwright Verification (Dark Mode First, Then Light Mode)

- **Console messages:** **`0 errors, 0 warnings`** (deprecated `browsing-topics` Permissions-Policy warning resolved).
- **Broken images:** **`0`**.
- **External links (`target="_blank"`):** **`25/25`** carry `noopener` (`unsafeExternal: []`).
- **Fonts loaded:** `JetBrains Mono (normal)`, `Inter (normal)`, `Newsreader Variable (normal)`, `Newsreader Variable (italic)`.
- **Project ordering verified live:**
  - `§01 Featured Systems`: `CiteLatch` (`SYS-01`) → `Open Skillbook` (`SYS-02`) → `Agentic DocuChat` (`SYS-03`) → `Resume Crew` (`SYS-04`) → `CareerOS-Pro` (`SYS-05`)
  - `§02 Workbench tabs`: `01 · CiteLatch` → `02 · DocuChat` → `03 · Resume Crew` → `04 · CareerOS-Pro`
  - `CommandPalette` (`19` options): `SYS-01 CiteLatch` → `SYS-02 Open Skillbook` → `SYS-03 Agentic DocuChat` → `SYS-04 Resume Crew` → `SYS-05 CareerOS-Pro`
- **Typography, CSS & Dialog checks:**
  - HTML text nodes `< 12px`: **`0`** (was `175`)
  - Featured system solid primary buttons: **`0`** (was `5` competing)
  - `.stack-note` computed size: **`13px`** (was `14px`)
  - Mobile `CommandPalette` `<input>` at `390×844`: **`16px`** (was `14px`)
  - `.site-header` `backdropFilter`: **`blur(16px)`** (was `none`)
  - `html` `scrollPaddingBlockStart`: **`84px`**
  - `dialog.astryx-dialog` `overscrollBehavior`: **`contain`**
  - SVG conduit `<linearGradient>` `gradientUnits`: **`userSpaceOnUse`** (renders cobalt→amber/red cleanly)
- **Responsive overflow (`scrollWidth - innerWidth`):**
  - `1440×900`: `0 px`
  - `768×1024`: `0 px`
  - `390×844`: `0 px`
  - `320×700`: `0 px`
- **Interactive flows visually inspected:**
  - Dark mode full-page `1440×900`, `03 · Resume Crew` `Simulate skill-gap rejection` (red active button + cobalt→red conduit + `Skill-Gap Flag` + `TRACED`).
  - Light mode full-page `1440×900`, `§01` (`ProjectMark` warm parchment plates + bordered `secondary` CTAs), Extended Systems Archive expanded (`4` dual-mode marks), `§02` `Simulate unverified-claim recovery` (amber active button + cobalt→amber conduit + warm JSON `CodeBlock`), `CiteLatch` Drawer (clean `box-decoration-break: clone` code wraps, single `Open Source Repository` footer button), `§06` Monthly telemetry (`369d rolling window`, cobalt bars, adjacent `Copy email`), `768×1024`, `390×844`.
- **Alpha-Aware Light Mode Contrast Highlights (Measured Live):**
  - `body`: `16.44:1` (`#181614` on `#f7f4ee`) · `.hero-copy`: `11.26:1` (`#38342e`) · `.stack-note` / footer links: `7.24:1` (`#575046`) · `.contrib-footer`: `6.58:1` (`#635b50` on `#fffdf9`)
  - Primary CTA: `6.70:1` (`#fff` on `#1d4ed8`) · `.ledger-val`: `7.88:1` (`#1a44bf`) · Blue token/badge: `8.98:1` (`#1e3a8a` on `#e8effd`) · Neutral badge: `7.67:1` (`#4a443c` on `#ebe5d9`) · Inline `code`: `6.58:1` (`#1e40af` on `#e6dfd2`)
  - Heatmap ramp: `["#e6dfd2", "#9ec0f5", "#548ce8", "#2255cc", "#193680"]` (pure Cobalt, zero lavender drift)
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `heroAnim: none`, `brandBarAnim: none`, `dotAnim: none`, `scrollBehavior: auto`.

---

## 4. Untested / Honest Limits
- **Brave DevTools MCP:** Blocked by macOS file permission on `DevToolsActivePort` (grant terminal/IDE Files & Folders access to Brave to re-enable).
- **Real mobile/desktop hardware & screen readers:** Physical iOS Safari, Android Chrome, Windows Chrome, NVDA, and VoiceOver were **not** tested.
- **No push/deploy executed:** Live `https://maithresh.pages.dev/` still serves the previous commit (`01c90c6`) until the owner authorizes commit/push/deploy.
