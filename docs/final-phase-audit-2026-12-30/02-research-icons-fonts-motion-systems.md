# 02 — Visual, Icon, Font, Motion, Loader & Theme Research

**Date:** 2026-12-30 · **Status:** All recommendations verified against official docs, licenses, React 19 support, and bundle implications (via web search + `npx astryx`).

> Visual comparison sheets rendered during research (gitignored `.playwright-mcp/`):
> - Font pairings (11 live Google Fonts loaded): `page-2026-12-30T03-52-41-518Z.png`
> - Surface, texture & border options: `page-2026-12-30T03-52-51-984Z.png`

---

## 1. Icon Libraries Evaluation

| Library | URL / Repo | Approx. Count & Style | License | Version / Status | Bundle / Tree-Shaking | AI/ML & Dev Coverage | Decision |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Lucide** | [lucide.dev](https://lucide.dev/) · [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | ~2,100+ outline (24×24, 2px stroke) | **ISC** | Active (`1.96.0`; installed `1.81.0`) | ~0.5–1 KB/icon; clean ESM, React 19 OK | Excellent (`brain-circuit`, `cpu`, `bot`, `terminal`, `git-branch`, `workflow`, `sparkles`) | **ADOPT (Primary — already installed)** |
| **Kubai Icons** | [github.com/kubai087/kubai-icons](https://github.com/kubai087/kubai-icons) | Layered animated, duotone 16-grid, line 24-grid; badged/slashed modifiers (`5,300+` claimed across variants) | **Source-available Kubai Icons License** (non-competing engine/skill; generated outputs usable commercially; **not** OSI MIT for core engine) | Active agent-skill repo | ~1.1 KB gzip/icon modularly | Built for custom agent-generated functional icons | **SKIP for core UI** (license nuance + playful hover animations clash with editorial monograph tone) |
| **Phosphor** | [phosphoricons.com](https://phosphoricons.com/) · [phosphor-icons/react](https://github.com/phosphor-icons/react) | ~1,500+ × 6 weights (Thin → Fill, Duotone) | **MIT** | Active (`2.1.8+`) | Tree-shakes prod; Vite dev cold-start gotcha without `/dist/csr/...` | Very strong | **Alternative only** — unnecessary swap vs Lucide |
| **Tabler** | [tabler.io/icons](https://tabler.io/icons) · [tabler/tabler-icons](https://github.com/tabler/tabler-icons) | ~6,000–7,000+ outline & filled | **MIT** | Active (`3.62.0`) | Named imports tree-shake; large on disk | Very broad | **SKIP** — overkill, optical drift |
| **Heroicons** | [heroicons.com](https://heroicons.com/) · [tailwindlabs/heroicons](https://github.com/tailwindlabs/heroicons) | ~316–320 (Outline, Solid, Mini, Micro) | **MIT** | Active (`2.2.0`) | Tiny | Minimal | **SKIP** — lacks AI/workflow glyphs |
| **Iconoir** | [iconoir.com](https://iconoir.com/) · [iconoir-icons/iconoir](https://github.com/iconoir-icons/iconoir) | ~1,600–1,700+ outline | **MIT** | Active (`7.12.2`) | Clean ESM | Good | **SKIP** — no gain over Lucide |
| **Remix Icon** | [remixicon.com](https://remixicon.com/) · [Remix-Design/RemixIcon](https://github.com/Remix-Design/RemixIcon) | ~3,239 (Line & Fill) | **Apache 2.0** | Active (`4.9.1`) | Clean via wrapper | Good system icons | **SKIP** — more corporate tone |
| **Iconify** | [iconify.design](https://iconify.design/) · [iconify/iconify](https://github.com/iconify/iconify) | 200,000+ meta-registry | Per-set | Active (`6.0.5`) | Runtime fetch conflicts with CSP/offline | Aggregator | **SKIP** — unnecessary abstraction |
| **Simple Icons** | [simpleicons.org](https://simpleicons.org/) · [simple-icons/simple-icons](https://github.com/simple-icons/simple-icons) | ~3,480 brand logos | **CC0-1.0** (trademarks apply) | Active (`16.42.0`) | **0 KB npm dep** if extracted as inline static SVG | GitHub, LinkedIn, LeetCode, HackerRank, n8n, Make | **ADOPT (static inline SVGs only — zero runtime dep)** |
| **Lobe Icons** | [lobehub.com/icons](https://lobehub.com/icons) · [lobehub/icons](https://github.com/lobehub/icons) | 300+ AI/LLM logos | **MIT** (trademarks apply) | Active, React 19 OK | Static SVG package available | Gemini, Ollama, LangGraph, CrewAI | **Optional** — skip in initial pass unless needed |
| **Lucide Animated** | [lucide-animated.com](https://lucide-animated.com/) · [pqoqubbw/icons](https://github.com/pqoqubbw/icons) | Animated Lucide subset | **MIT** | Active | Requires `motion` | Matches Lucide | **SKIP** — avoids adding Motion solely for icon hovers |

**Chosen icon architecture:**
- Register Lucide components in `monographTheme.js` via Astryx's native `defineTheme({ icons })` so Astryx semantic names (`externalLink`, `menu`, `close`, `copy`, `checkDouble`, `chevronDown`, `chevronUp`, `arrowUp`, `sun`, `moon`, `search`) share identical geometry.
- Keep all **9 bespoke `assets/project-icons/*.svg`** marks — update their CSS/theme styling so tiles adapt cleanly in both **dark and light** modes!
- Add monochrome inline CC0 SVGs (from Simple Icons) for `GitHub`, `LinkedIn`, `LeetCode`, `HackerRank` (and optionally `n8n`, `Make.com`) using `currentColor`.

---

## 2. Typography Selection (SIL OFL-1.1)

| Pairing | Appearance | Verdict |
| :--- | :--- | :--- |
| **`Newsreader Variable + Inter + JetBrains Mono`** | Literary optical serif + crisp neutral UI + high-x-height tabular mono | **SELECTED (Option A)** — best balance of editorial identity, dual light/dark optical rendering, numeric precision, and zero extra bundle/package churn |
| `Source Serif 4 + IBM Plex Sans + IBM Plex Mono` | Slightly sturdier transitional serif, unified IBM Plex DNA | Runner-up (Option B) — strong, slightly heavier monograph feel |
| `Instrument Serif + Geist + Geist Mono` | Tall condensed display serif, Vercel-style sans | Rejected — spindly at H3/H4, overused in 2025–2026 AI portfolios |
| `Fraunces (SOFT 25) + IBM Plex Sans + IBM Plex Mono` | Warm expressive soft serif | Rejected — softer than verification-first engineering brand |
| `Geist + Geist + Geist Mono` | Pure neo-grotesque (no serif) | Rejected — loses *Systems Monograph* differentiation |
| `Newsreader Variable + DM Sans + IBM Plex Mono` | Slightly softer body & mono | Rejected — unnecessary swap over Inter/JB Mono |

**Typography craft upgrades (applied to selected stack):**
- `font-variant-numeric: tabular-nums` + `slashed-zero` on metrics, commit telemetry, and `SYS-01` tags.
- `text-wrap: balance` on H1/H2/H3; `text-wrap: pretty` on hero & project prose.
- Dark-mode halation guard: body `400`, inline emphasis `600`, avoid `700` on light-on-dark prose.
- Preload `Newsreader Variable` normal (and italic if hero italic `<em>` stays) with base-relative URLs.

---

## 3. Animation, Interaction & Loader Strategy

| Tool | URL / Version | License | Gzip Impact | Decision |
| :--- | :--- | :--- | :--- | :--- |
| **Native CSS + View Transitions + Scroll-Driven Animations** | W3C Baseline (Scroll-Driven ~90%+, View Transitions ~93%+) | Standard | **0 KB** | **PRIMARY (Keep & refine)** |
| **`@formkit/auto-animate`** | [auto-animate.formkit.com](https://auto-animate.formkit.com/) (`^0.11.0`) | **MIT** | **~3 KB** | **KEEP** (archive filter & collapsible transitions) |
| **Motion (`motion/react`)** | [motion.dev](https://motion.dev/) (`v15.x`) | **MIT** | ~5–22 KB (`LazyMotion`) / ~57 KB full | **SKIP** — CSS + View Transitions + Astryx cover needs |
| **GSAP** | [gsap.com](https://gsap.com/) (`v3.15.1`) | Proprietary No-Charge (Webflow non-compete) | ~23–26 KB+ | **SKIP** — intentionally removed in v3.0.0 |
| **Anime.js v4** | [animejs.com](https://animejs.com/) (`v4.5.0`) | **MIT** | ~12–13 KB core | **SKIP** — redundant |

**Loaders:** Retain Astryx `<Skeleton>`, `<Spinner>`, and `<StatusDot>`. Zero splash screens, zero artificial delays, zero extra loader packages.

---

## 4. Background Surface & Dual-Mode Adaptive Theme Architecture

### Surface Choice: **Option C — Blueprint Hairlines + Paper Grain (Hero + subtle frame)**
- **Dark mode (`#0b0d11` obsidian):** 48px hairline grid (`rgba(244, 242, 237, 0.045)`) + `<500 B` inline SVG `feTurbulence` grain (`opacity: 0.06`, `stitchTiles="stitch"`) + restrained cobalt radial wash (`rgba(37, 99, 235, 0.10)`).
- **Light mode (`#f8f6f1` warm archival paper):** 48px hairline grid (`rgba(15, 23, 42, 0.045)`) + subtle paper grain (`opacity: 0.035`) + soft cobalt wash (`rgba(37, 99, 235, 0.05)`).
- Dense prose sections (`§01`–`§06`) remain flat/clean for maximum reading comfort.

### Dual-Mode Palette (WCAG AA Checked Target Ratios)

| Token | Light Mode (Archival Paper) | Dark Mode (Systems Obsidian) | Role |
| :--- | :--- | :--- | :--- |
| `--color-background-body` | `#f8f6f1` | `#0b0d11` | Primary page canvas |
| `--color-background-surface` | `#ffffff` | `#11141b` | Workbench, specimen card, telemetry |
| `--color-background-card` | `#f1eee7` | `#141821` | Chips & secondary surfaces |
| `--color-background-muted` | `#e8e4da` | `#181d28` | Inline code & muted fill |
| `--inset` | `#f4f1ea` | `#0d1016` | Metric cells & stage nodes |
| `--color-text-primary` | `#111318` (>17:1) | `#f4f2ed` (>16:1) | Headings & primary copy |
| `--color-text-secondary` | `#475569` (>7.0:1) | `#a1a8b5` (>7.5:1) | Subtitles & metadata |
| `--ink-body` | `#334155` (>9.5:1) | `#b8bfcc` (>9.8:1) | Main prose |
| `--ink-muted` | `#525e70` (>6.0:1) | `#848d9c` (>5.5:1) | Labels & captions |
| `--color-accent` | `#1d4ed8` (`6.70:1` w/ `#fff`) | `#2563eb` (`5.17:1` w/ `#fff`) | Primary button fill |
| `--color-on-accent` | `#ffffff` | `#ffffff` | Primary CTA ink (fixes `4.62:1` → `5.17:1`!) |
| `--color-text-accent` | `#1d4ed8` (`6.2:1` on paper) | `#60a5fa` (`7.25:1` on surface) | Accent text, metrics, links |
| `--color-border` | `#d8d2c7` | `#202634` | Hairline dividers |
| `--color-border-emphasized` | `#64748b` (>4.3:1) | `#64748b` (>4.0:1) | Hover / active rules |
| `--color-success` | `#166534` | `#64af4c` | Verified / pass signals |
| `--color-warning` | `#b45309` | `#fbbf24` | Recovery / caution |
| `--color-error` | `#b91c1c` | `#ef4444` | Abstain / error |

### CSP-Safe Zero-FOUC Theme Toggle
1. External file `public/theme-init.js` loaded in `<head>` (strictly complies with `script-src 'self'` — **no inline `<script>`**). Reads `localStorage.getItem('maithresh-theme')` inside `try/catch`, falls back to `matchMedia('(prefers-color-scheme: light)')`, sets `document.documentElement.dataset.theme` and `style.colorScheme` before first paint.
2. React wraps `<Theme theme={monographTheme} mode={mode}>` and listens to OS `prefers-color-scheme` changes when no manual override is saved.
3. Top navbar renders a crisp `IconButton` / `Button` (`Sun` / `Moon` from Lucide, accessible label `"Switch to light mode"` / `"Switch to dark mode"`, `aria-pressed` or explicit text, `min-height: 44px` on coarse pointers).
4. `assets/brand/favicon.svg` embeds `@media (prefers-color-scheme: light)` to flip Bone → `#0b0d11` and `#60a5fa` → `#1d4ed8` on light browser tabs.
5. `assets/illustrations/terminal-portrait.svg` and `assets/project-icons/*.svg` adapt gracefully on light backgrounds (e.g., framed inside a dark terminal bezel in both modes *or* themed card container — keeping the terminal portrait inside an intentional dark console frame preserves crisp ASCII contrast in light mode!).

---

## 5. Astryx v0.7.17 Built-In Components Adopted (0 New Dependencies)

Verified via `npx astryx component`:
- **`CommandPalette`** (`@astryxdesign/core/CommandPalette` + `useHotkeys`): `⌘K` / `Ctrl+K` quick launcher (jump to sections, open any repo, copy email, toggle Light/Dark theme, open Resume PDF).
- **`Drawer`** (`@astryxdesign/core/Drawer`): Side-panel deep-dive inspector for `§01` systems (keeps main ledger crisp and scannable while exposing full verification prose, failure modes, benchmarks, and caveats on click; preserves Escape + focus return + reduced-motion!).
- **`MobileNav`** (`@astryxdesign/core/MobileNav`): Replaces custom hand-rolled `mobile-drawer` `<div>` with Astryx's native accessible drawer.
- **`CodeBlock`** (`@astryxdesign/core/CodeBlock`): Optional `"Sample Verdict Trace"` panel inside `ArchitectureWorkbench` showing a real sanitized CiteLatch output JSON.
- **`Theme`** (`@astryxdesign/core/theme`): Controlled `mode="light" | "dark"`.
- **`Collapsible`** (`@astryxdesign/core/Collapsible`): Available for progressive disclosures if preferred inside drawers/archive.
