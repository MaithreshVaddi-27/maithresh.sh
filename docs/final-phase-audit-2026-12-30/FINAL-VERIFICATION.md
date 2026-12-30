# Final Verification Report — `maithresh.sh` (`v4.1.1`)

**Date:** 2026-12-30  
**Tested Target:** Fresh production `dist/` served at `http://127.0.0.1:4176/` via `npx vite preview`  
**Note on `Context7`:** Per workspace global rules (`context7` permanently removed), library checks used installed `node_modules`, `npx astryx component`, and official Vite 8/Rolldown docs via web search.

---

## 1. Automated Build, Lint, Unit & Doctor Gates

| Check | Result | Details |
| :--- | :--- | :--- |
| `npm run lint` (`oxlint src`) | **PASS** | `0 warnings, 0 errors` (31 files, 128 rules) |
| `npm test` (`tests/contribStats.test.js`) | **PASS** | `10/10` pass (`0` fail, `0` skipped) |
| `VITE_BASE=/maithresh.sh/ npm run build` | **PASS** | Rebased `href="/maithresh.sh/assets/..."`, `src="/maithresh.sh/theme-init.js"`, and CSS `url(/maithresh.sh/fonts/*.woff2)` verified |
| `npm run deploy:check` (root `/`) | **PASS** | `lint` + `vite build` + `tests/verify.js` + `npx astryx doctor --built dist` |
| `npx astryx doctor --built dist` | **PASS** | `25 pass, 0 warn, 0 fail, 13 info` (`button-actions` skipped due to `My-Work/Github-repo's/SignatureSense/frontend/src/components/nav2.jsx`; `core-props` skipped — no TypeScript) |
| `node` platform shortcut test (`src/utils/platform.js`) | **PASS** | `7/7` pass (`MacIntel`/`iPhone`/`macOS` → `⌘K`; `Win32`/`Linux x86_64`/`Windows` → `Ctrl+K`) |

---

## 2. Production Bundle Metrics (Root `/` Build)

- **Total JS:** `1,023,509 B` raw / `333,008 B` gzip (`22` chunks; lazy below-the-fold sections split cleanly)
  - `index-*.js`: `232,260 B` raw / `74,714 B` gz
  - `react-vendor-*.js`: `218,221 B` raw / `67,430 B` gz
  - `BackgroundAndContact-*.js`: `193,444 B` raw / `57,599 B` gz
  - `ArchitectureWorkbench-*.js`: `72,311 B` raw / `25,335 B` gz
  - `FeaturedSystems-*.js`: `27,332 B` raw / `10,138 B` gz
  - **`icons-*.js`: `14,645 B` raw / `5,505 B` gz (`hasReact: false` — leak fixed!)** (was `21,067 B` / `7,957 B` gz with React leaked inside)
- **Total CSS:** `377,908 B` raw / `61,920 B` gz (`0` inlined `data:` URIs; `paper-grain-*.svg` externalized)
- **Fonts:** `inter-latin.woff2` (`47 KB`), `jetbrains-mono-latin.woff2` (`31 KB`), `Newsreader Variable` latin normal (`132 KB`) + italic (`147 KB`) preloaded; **0 `Figtree` files emitted**.
- **Permissions:** `dist/resume/Resume.pdf` verified `-rw-r--r--` (`0644`).

---

## 3. Live Playwright Verification (Light & Dark Modes)

- **Console errors / warnings:** **`0` errors, `0` warnings** across navigation, theme toggling, Drawer, CommandPalette, Monthly mode, and reduced-motion checks.
- **Broken images:** **`0`**.
- **Viewport overflow sweep (`scrollWidth - innerWidth`):**
  - `320×700`: `0 px`
  - `390×844`: `0 px`
  - `768×1024`: `0 px`
  - `861×768`: `0 px` (`39 px` clean nav gaps verified earlier on same layout)
  - `1161×768`: `0 px` (`32 px` clean nav gaps verified earlier on same layout)
  - `1280×720`: `0 px`
  - `1440×900`: `0 px`

### Alpha-Aware Computed Contrast Ratios (WCAG AA ≥ 4.5:1)

| Element | Light Mode (`#f8f6f1`) | Dark Mode (`#0b0d11`) |
| :--- | :---: | :---: |
| Primary CTA button (`.hero-cta-row a`) | **`6.70:1`** | **`5.17:1`** |
| Ledger accent metric (`.ledger-val`) | **`6.70:1`** | **`7.25:1`** |
| Section meta (`.section-index-meta`) | **`7.02:1`** | **`8.13:1`** |
| Specimen key (`.specimen-k`) | **`7.58:1`** | **`7.71:1`** |
| Stage code (`.stage-code`) | **`7.02:1`** | **`8.13:1`** |
| Nav link (`.nav-link`) | **`7.02:1`** | **`17.38:1`** |
| Contribution footer (`.contrib-footer`) | **`7.58:1`** | **`7.71:1`** |
| Footer label / links / colophon | **`7.02:1`** | **`8.13:1`** |
| Blue Token (`.astryx-token[data-color="blue"]`) | **`7.17:1`** | **`10.21:1`** |
| Blue Badge (`DEEP DIVE`) | **`7.15:1`** | **`8.15:1`** |
| Info Badge (`CrimeSleuth`) | **`6.70:1`** | **`7.31:1`** |
| Neutral Badge (`IDLE`) | **`13.30:1`** | **`8.90:1`** |

### Interactive & Visual Flows Verified
- **Featured Systems order:** `CiteLatch` (`SYS-01`) → `CareerOS-Pro` (`SYS-02`) → `Open Skillbook` (`SYS-03`) → `Agentic DocuChat` (`SYS-04`) → `Resume Crew` (`SYS-05`).
- **Workbench tab order:** `01 · CiteLatch`, `02 · CareerOS-Pro`, `03 · DocuChat`, `04 · Resume Crew`; circular `10×10px` conduit dots; `Sample Trace JSON` `CodeBlock` works.
- **SystemDetailDrawer (`SYS-03` Open Skillbook inspected in Light mode):** Opens cleanly, top-right close `IconButton` works, Escape closes cleanly (`drawerClosed: true`), `Known limits & scope` amber box legible.
- **CommandPalette (`⌘K` on macOS, visually inspected in both Light and Dark modes):** `19` options, `30` SVG icons (`Navigate`, `Actions`, `Repositories` groups + external-link indicators), placeholder shows `(⌘K)` on macOS and `(Ctrl+K)` on Windows/Linux, Escape closes cleanly.
- **Contribution Monthly view:** `monthlyInspector` reads `"Hover or tap bars to inspect"`, `monthlySub` reads `"368d rolling window"`, `monthlyFooter` reads `"2026-01 → 2026-12 ..."`, legend hidden (`monthlyLegendGone: true`), and previously locked heatmap level resets (`lockedBefore: "true"` → `lockedAfterReturn: "false"`).
- **Education & Training (`§05` visually inspected in Light mode):** `NxtWave`, `Outskill — Generative AI Mastermind (Cohort C144)`, `AI 2.0 Mega Workshop`, `StudyComrade Workshop`, and `Figma UX Design Workshop` all match `My-Work/`.
- **Reduced motion (`prefers-reduced-motion: reduce`):** `brandBarAnim: none`, `heroArriveAnim: none`.
- **Untracked portraits:** `docs/portrait-concepts/` removed from git index (files intact on disk), both `docs/portrait-concepts/` and `docs/proffesional-passport-size-pic.png` gitignored.

---

## 4. Untested Scope (Honest Limits)
- Did **not** test on a real Windows/iOS/Android hardware device (OS shortcut tested via `src/utils/platform.js` matrix across 7 navigator mocks; touch sizing checked via CSS `@media (pointer: coarse)` rules).
- Did **not** run Lighthouse CI or test live Cloudflare Pages / GitHub Pages deployment edges (no push/deploy performed).
- Did **not** click external `target="_blank"` links inside CommandPalette against a real Safari popup blocker (code refactored to synchronous `window.open` inside `onValueChange` per spec).
