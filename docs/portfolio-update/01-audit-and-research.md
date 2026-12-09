# Portfolio Audit & Research Report (`maithresh.sh` vs `My-Work`)

> **Scope:** Read-only inspection of `My-Work/` (19 GitHub repositories, `Workshop/`, `Syallabus-kmit/`) and `maithresh.sh` (`src/`, `index.html`, `llms.txt`, `vite.config.js`, `_headers`, `robots.txt`, `sitemap.xml`, `.well-known/ard.json`, `tests/verify.js`, `AGENTS.md`).
> **Skills & References Applied:** `AGENTS.md` (Astryx v0.7.17), `ui-a11y`, `ui-review`, `ux-audit`, `seo-audit`, `unslop`, `web-design-guidelines`.

---

## 1. Executive Summary

- **Overall Architecture:** Strong foundation. React 19 + Vite 8 + Astryx (`@astryxdesign/core` v0.7.17 + `@astryxdesign/theme-neutral` extended via `monographTheme`) with lazy-loaded below-the-fold sections, self-hosted `Inter` / `JetBrains Mono` / `Newsreader Variable` fonts, strict CSP headers (`_headers`), and automated verification (`tests/verify.js`, `oxlint`, `npx astryx doctor --built dist`).
- **Content & Grounding:** All 19 repositories in `My-Work/Github-repos/` are real, well-documented builds. Verified metrics (e.g., TrustRAG's 750 test functions / 64 pytest modules, CareerOS-Pro's 261 pytest cases / 17 suites, DocuChat's 102 unit tests, Resume Crew's 52 pytest functions / 8 modules, 13 workflow automations) match source repositories.
- **Key Gaps Found:**
  1. **SEO / Metadata Drift:** `sitemap.xml` `<lastmod>` is `2026-11-27`; `index.html` JSON-LD `knowsAbout` omits `Rust` (present in `ApplyOS/applyos-rs`) and `Open Skillbook` is absent from `index.html` / `llms.txt` / `.well-known/ard.json` where appropriate.
  2. **Content Accuracy & Completeness:** `ApplyOS` has a major native Rust engine (`applyos-rs` with `ratatui` TUI, SQLite + FTS5, `stdio` MCP) and 16 providers; `Open Skillbook` (52 skills, 86 unit checks) is a notable repo in `My-Work/Github-repos/` that should stay surfaced accurately; `Workshop/` (`Ai-2.0_Workshop`, `Figma-OLA.pdf`) is not referenced in `StackMatrix` / `CERTS` where relevant.
  3. **Accessibility & Contrast:** `monographTheme` uses `#2563eb` Cobalt fill with `#ffffff` text (`>= 5.17:1` AA), and `monograph.css` includes `prefers-reduced-motion: reduce` and `prefers-contrast: more`. However, raw `<div>`/`<span>` tags are used in several layout wrappers where Astryx primitives (`Box`, `VStack`, `HStack`, `Text`) could be used, and `.contrib-cell` SVG `<rect>` elements lack `tabIndex={0}` / keyboard `onFocus` handlers (only mouse `onMouseEnter` + `onClick` are wired, whereas `.contrib-bar-col` has full `onFocus`/`onBlur`).
  4. **Performance & Animations:** `vite.config.js` splits vendor chunks cleanly (`react-vendor`, `icons`, `stylex-runtime`, `astryx-controls`, `astryx-ui`) and prefetches below-fold chunks via `requestIdleCallback`. All CSS transitions operate on GPU-composited `transform`/`opacity`/`border-color`/`background-color` without layout thrashing.

---

## 2. Discovered Skills & Applicable Standards

| Domain | Local Skill / Rule | Key Criteria Applied |
|---|---|---|
| **Design System** | `AGENTS.md` (Astryx v0.7.17) | Use Astryx primitives (`Heading`, `Text`, `Button`, `HStack`, `VStack`, `Divider`, `Badge`, `StatusDot`, `TabList`, `SegmentedControl`), CSS tokens over raw hex/px, validate with `npx astryx doctor --built dist`. |
| **Accessibility** | `ui-a11y`, `ui-review` | WCAG 2.2 AA contrast (4.5:1 normal, 3:1 large), 24x24px minimum / 44x44px coarse pointer targets, keyboard focusability (`focus-visible`), `prefers-reduced-motion`, semantic landmarks (`header`, `nav`, `main`, `footer`). |
| **UX & Craft** | `ux-audit`, `web-design-guidelines` | Clear information hierarchy, consistent radius/accent/shadow language, visible system status (`aria-live`), mobile responsiveness without horizontal overflow. |
| **Content Quality** | `unslop` | Eliminate generic AI phrases, repetitive `"X, not Y"` contrasts, hollow superlatives, and wall-of-text summaries; keep claims strictly grounded in repo evidence. |
| **SEO & Discovery** | `seo-audit` | Canonical URL, OpenGraph/Twitter cards, JSON-LD `Person` schema, `robots.txt`, `sitemap.xml`, `llms.txt`, and `.well-known/ard.json`. |

---

## 3. Complete `My-Work` Inventory & Verification

### 3.1 `My-Work/Github-repos/` (19 Repositories)

| Repository | Verified Stack & Key Artifacts | Verified Metrics / Evidence | Portfolio Mapping |
|---|---|---|---|
| `TrustRAG` | FastAPI 0.115, Python 3.11–3.12, Pydantic v2, LangGraph, React 18, Vite 6, Tailwind 3, TanStack Query 5, Qdrant, MongoDB 7, ONNX Runtime (`bge-small`, `ms-marco-MiniLM-L-6-v2` int8), Ollama/llama.cpp/MLX, MCP JSON-RPC 2.0, `models.yaml` v1.30 | 8-stage pipeline; 64 pytest modules / 750 test functions, Vitest, Playwright, k6 | `PROJECTS[0]` (`src/data/projects.jsx`) |
| `CareerOS-Pro` | FastAPI 0.141, Python 3.12, SQLAlchemy 2, MySQL 8, Qdrant 1.19, React 19, Vite 8, Framer Motion, LangGraph 1.2, Gemini | 6 job sources + async `scrape_url()`, 261 collected pytest cases across 17 suites, ruff + oxlint | `PROJECTS[1]` (`src/data/projects.jsx`) |
| `ApplyOS` | Rust (`applyos-rs`: CLI, `ratatui` TUI, SQLite + FTS5, `stdio` MCP), Bun 1.4.3 TypeScript workspace, Python 3.10+, `lualatex` | 16 providers (6 aggregators + 10 ATS), 9 gates / 4 dimensions / 5 bands, 4 offline eval suites, `verify_pdf.py --check-ats` | `PROJECTS[2]` (`src/data/projects.jsx`) |
| `MCP_Agentic_DocuChat` | Python 3.10–3.13, LangChain, LangGraph, ChromaDB, SQLite, Gradio, Composio MCP, Tavily, Ollama/llama.cpp/MLX/Gemini | v3.2.1; 102 unit tests, DeepEval checks, single-agent latency `6.8 s → 1.9 s` (`−68%` tokens) | `PROJECTS[3]` (`src/data/projects.jsx`) |
| `Resume_Crew` | CrewAI 1.15, Python 3.12+, MLX-LM, Ollama, Gemini, Gradio, `pypdf`, `python-docx`, `fpdf2`, Docker | v1.4.0; 9 exported artifacts per run, 52 pytest functions across 8 suites, telemetry disabled | `PROJECTS[4]` (`src/data/projects.jsx`) |
| `open-skillbook` | Python stdlib auditors, `agentskills.io` spec, GitHub Actions (Ubuntu/macOS/Windows) | 52 skills / 52 golden cases, 86 unit checks, `npx skills add MaithreshVaddi-27/open-skillbook` | `MORE_PROJECTS` (`src/data/projects.jsx`) |
| `MCP_SkillMap_Agent` | Python 3.11+, LangChain, LangGraph, Composio MCP (Tavily), RapidAPI JSearch, Gemini | Multi-turn CLI agent, thread checkpointing | `PROJECTS[5]` (`src/data/projects.jsx`) |
| `MCP_SalaryInsights_Agent` | Python 3.11+, LangChain, LangGraph, Composio MCP (Firecrawl), Gemini | Scrapes Glassdoor, AmbitionBox, PayScale, Levels.fyi | `PROJECTS[5]` & `MORE_PROJECTS` |
| `MCP_CourseFinder_Agent` | Python 3.10+, LangChain, LangGraph, Composio MCP (Tavily, YouTube), Gemini | Retry with backoff on transient errors | `MORE_PROJECTS` |
| `MCP_Email_Inbox_Summarizer` | Python 3.11+, LangChain, LangGraph, Composio MCP (Gmail 5 tools), Gemini | Drafts only — never sends | `MORE_PROJECTS` |
| `AI-Game-Dev-Crew` | CrewAI, Gemini, Serper, Pygame, `pygbag` (0.9.3 preloader patch), ngrok | 3 sequential agents; auto-strips unterminated code fences | `MORE_PROJECTS` |
| `Ai-Blog-Writer-Crew` | CrewAI, Gemini, Python 3.10+ | 3 sequential agents; `--topic`, `-o`, `--model` | `MORE_PROJECTS` |
| `home-credit-lap-voice-agent` | Retell AI, Prompt engineering, RAG context | Bilingual Hindi/English; 7-item checklist, 4 hard stops, ₹75L cap, 7 transcripts | `MORE_PROJECTS` |
| `F5-tts-podcast-generator` | F5-TTS, Kaggle T4, PyTorch `2.4.0+cu121`, Transformers `4.44.2`, Gradio | 6-step reproducible notebook; 4 emotion audio samples | `MORE_PROJECTS` |
| `Ai-Workflow-Automations` | n8n (10 flows), Make.com (2 flows), Automation Anywhere (1 flow), Gemini, Groq Whisper, MurfAI, Redis | 13 workflows total; PodEase Pro live at `podease-pro.lovable.app` | `AUTOMATIONS` (`src/data/sections.jsx`) |
| `CrimeSleuth` | React, Vite, Flask, MongoDB, PyTorch (`.pth` 14-class classifier), YOLO, Gemini | KMIT RTRP 2024–25 team project (4 members) | `GROUP_PROJECTS[0]` (`src/data/sections.jsx`) |
| `SignatureSense` | React, Vite, Node.js, Express, MongoDB, Flask, TensorFlow/Keras (`.h5`) | Team project (4 members); inference integration | `GROUP_PROJECTS[1]` (`src/data/sections.jsx`) |
| `FoodMunch` | HTML5, CSS3, Bootstrap 4.5 | Early responsive restaurant landing page | `MORE_PROJECTS` |
| `MaithreshVaddi-27` | GitHub profile README + SVGs | Mirrors portfolio metrics and system topology | Reference |

### 3.2 Other `My-Work/` Directories
- `My-Work/Workshop/`: `Ai-2.0_Workshop/` (storytelling, branding, MVP, RACEF prompt framework) and `Figma-OLA.pdf` (aligns with Figma UX research/wireframing note in `StackMatrix`).
- `My-Work/Syallabus-kmit/`: KMIT KR23 B.Tech CSE 1st–4th year syllabi (confirms coursework listed in `BackgroundAndContact.jsx`: DSA, OS, DBMS, CN, SE, Cloud/AWS, Cyber Security).

---

## 4. Detailed Findings by Audit Area

### 4.1 Content Accuracy, Missing Information & Copy Quality
- **Finding C1 (Verified & Accurate):** Core metrics across `TrustRAG`, `CareerOS-Pro`, `DocuChat`, `Resume Crew`, `Automations`, and `KMIT` (CGPA 7.96/10) match `My-Work` documentation.
- **Finding C2 (Minor Gap — `index.html` / `llms.txt` / `StackMatrix`):** `ApplyOS`'s native Rust (`applyos-rs`) and SQLite+FTS5 layer is present in `projects.jsx`, but `Rust` is not yet listed in `index.html` JSON-LD `knowsAbout` or `src/data/stack.jsx` (`Backend & Data` chips).
- **Finding C3 (Minor Gap — `ARCHIVE_FILTERS`):** `FeaturedSystems.jsx:10-15` filters `MORE_PROJECTS` by `all`, `crewai`, `mcp`, `systems`. `Open Skillbook` falls into `Systems & Voice` because its tag is `solo · agent skills · Python`, which is acceptable, though an `Agents & Skills` label could be clearer if archive grows.
- **Finding C4 (Copy Tone):** Most AI-slop and repetitive `"X, not Y"` phrasing has been cleaned up; remaining copy is concise and technically grounded.

### 4.2 Architecture, Astryx Design System & Code Quality
- **Finding A1 (Astryx Compliance):** `App.jsx` wraps the app in `<Theme theme={monographTheme} mode="dark">`, `main.jsx` imports `@astryxdesign/core/reset.css` and `@astryxdesign/core/astryx.css`, and `npx astryx doctor --built dist` passes 25/25 checks (`0` warnings, `0` failures).
- **Finding A2 (Raw `<div>`/`<span>` Usage):** `AGENTS.md` advises against raw `<div>` for layout. Existing components still use semantic `<div className="monograph-container">`, `<div className="hero-grid">`, `<div className="systems-ledger">`, etc. for CSS Grid/editorial layout. These are intentional architectural wrappers tied to `monograph.css`, so replacing them wholesale risks breaking responsive grids, but any new layout blocks should prefer Astryx `VStack`/`HStack`/`Box`.
- **Finding A3 (No TypeScript):** `astryx doctor` notes `core-props` is skipped because TypeScript is not installed (`js`/`jsx` project). Not a bug, but an informational limitation.

### 4.3 Animations, Interactions & Performance
- **Finding P1 (Chunking & Lazy Loading):** `vite.config.js` + `src/utils/sectionLoaders.js` lazy-load all 5 below-the-fold sections with `SectionSkeleton` fallbacks and `requestIdleCallback` prefetching (respecting `navigator.connection?.saveData`).
- **Finding P2 (CSS Performance):** Transitions and keyframes (`hero-settle`, `panel-enter`, `signal-draw`, `contrib-cell-enter`, `contrib-bar-rise`, `monograph-view-enter`) animate only `transform`, `opacity`, `stroke-dashoffset`, `border-color`, and `background-color` — zero layout thrashing.
- **Finding P3 (Reduced Motion):** `monograph.css` (`prefers-reduced-motion: reduce`) and `src/utils/viewTransition.js` properly disable animations, view transitions, delays, and hover transforms when requested.

### 4.4 Footer, Navigation & Responsiveness
- **Finding N1 (Navigation):** `Navbar.jsx` implements sticky header with scroll progress bar (`--scroll-progress`), active section tracking via `requestAnimationFrame` + `MutationObserver`, keyboard `Escape` + outside-click close for mobile drawer, and section prefetching on hover/focus.
- **Finding N2 (Footer):** `BackgroundAndContact.jsx` provides a 3-column responsive footer (`footer-grid` collapsing to 1 column at `max-width: 760px`) with identity/availability, section links, external profile links + email, and `Back to top`.
- **Finding N3 (Responsive Breakpoints):** Tested breakpoints at `1040px`, `960px`, `760px`, `640px`, `480px`, plus `@media (pointer: coarse)` enforcing `44px` minimum touch targets on nav links, footer links, and interactive metric tiles.

### 4.5 Accessibility, SEO & Metadata
- **Finding S1 (Keyboard Accessibility Gap in SVG Heatmap):** In `BackgroundAndContact.jsx:406-425`, each `<rect className="contrib-cell">` has `onMouseEnter`, `onMouseLeave`, and `onClick`, but lacks `tabIndex`, `onFocus`/`onBlur`, or keyboard activation (`Enter`/`Space`). Keyboard-only users can inspect the 4 summary tiles and the `Monthly` bar chart (`<button>` elements), but cannot tab through individual heatmap cells. *(Note: making 365 SVG rects tab-stops would hurt tab navigation; instead, exposing a keyboard-accessible summary or roving `tabIndex` is best practice.)*
- **Finding S2 (SEO Freshness):** `sitemap.xml` `<lastmod>` is `2026-11-27` (predates current December 2026 updates).
- **Finding S3 (JSON-LD & Discovery):** `index.html` has canonical link, OG/Twitter cards, and `Person` JSON-LD; `vite.config.js` injects `rel="ard"`, `rel="author"` (`llms.txt`), and `rel="sitemap"`. `.well-known/ard.json` and `llms.txt` are valid and aligned, though `Rust` could be added to `knowsAbout` in `index.html`.
- **Finding S4 (Security Headers):** `_headers` enforces strict CSP (`script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`), HSTS, COOP, CORP, and immutable caching for `/assets/*`.

---

## 5. Prioritized Recommendations & Risks

| Priority | Item | Recommendation | Risk if Unaddressed / Risk of Change |
|---|---|---|---|
| **P1 (High)** | Heatmap keyboard parity | Keep 365 SVG cells non-tabbable to avoid tab-trapping, or add an explicit keyboard note / roving `tabIndex` on the SVG container with arrow-key day stepping. | **Unaddressed:** Keyboard users cannot inspect individual days in 12M/90D views. **Change risk:** Low. |
| **P2 (Medium)** | `sitemap.xml` `<lastmod>` | Update `<lastmod>` in `sitemap.xml` to `2026-12-09` before next deploy. | **Unaddressed:** Stale crawl hint for search engines. **Change risk:** None. |
| **P2 (Medium)** | `Rust` in `StackMatrix` & JSON-LD | Add `Rust` to `Backend & Data` in `src/data/stack.jsx` and `knowsAbout` in `index.html` (backed by `ApplyOS/applyos-rs`). | **Unaddressed:** Search/structured data misses Rust capability. **Change risk:** None. |
| **P3 (Low)** | Archive filter label | Rename `'Systems & Voice'` filter in `FeaturedSystems.jsx` to `'Skills, Voice & Web'` to better describe `Open Skillbook`, `Home Credit LAP`, `F5-TTS`, and `FoodMunch`. | **Unaddressed:** Minor taxonomy ambiguity. **Change risk:** None. |
| **P3 (Low)** | Live browser E2E / Lighthouse | Run an automated Lighthouse / `axe-core` check against `npm run preview` before final deploy to verify runtime contrast and CLS = 0. | **Unaddressed:** Static checks cannot catch runtime layout shifts. **Change risk:** None. |
