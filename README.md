# ~/maithresh — Systems Monograph Portfolio

Engineering portfolio for **Maithresh Vaddi** (AI Engineer, Generative AI Engineer, Agentic AI Engineer, Backend Engineer) — live at **[`https://maithresh.pages.dev/`](https://maithresh.pages.dev/)**. Open to full-time and internship opportunities in AI, Generative AI, Agentic AI and Backend — Hyderabad first, then Visakhapatnam, Vijayawada, Bengaluru and the rest of South India, on-site, hybrid, or remote.

Built with **React**, **Vite**, and the **Astryx Design System** (`@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@formkit/auto-animate`, `lucide-react`) in the **Systems Monograph** visual system: Newsreader Variable optical serif headings, self-hosted Inter & JetBrains Mono, and Cobalt Blue accents (`#2563eb` / `#60a5fa`) on warm obsidian (`#0b0d11`).

## Highlights

- **Hero & Specimen (`HeroSection.jsx`):** Asymmetric editorial hero (`5` core systems, `13` workflows, `8.0` CGPA) with `Resume PDF` access, `SPEC // MV-2027` hardware-spec card, and Verified Monolith SVG mark.
- **Featured AI & Agentic Systems (`FeaturedSystems.jsx`):** Five systems (`TrustRAG` with 827 tests and a frozen 25-query evaluation, `CareerOS-Pro`, `Agentic DocuChat`, `Resume Crew`, `Open Skillbook`) plus a 4-item Extended Systems Archive (`MCP Agents Suite`, `Home Credit LAP Voice Agent`, `AI Game Development Crew`, `F5-TTS Podcast Generator`) with `@formkit/auto-animate` category filtering.
- **Interactive Architecture Workbench (`ArchitectureWorkbench.jsx`):** 4-tab execution simulator (`TrustRAG`, `DocuChat`, `Resume Crew`, `CareerOS-Pro`) with WAI-ARIA `tablist` semantics, progressive `document.startViewTransition`, animated SVG signal conduit, and stage-by-stage nominal/recovery trace.
- **Workflow Automations & Scoped Team ML (`AutomationsAndTeam.jsx`):** Direct-linked automations across n8n (`10` workflows), Make.com (`2` workflows), PodEase Pro (`live`), and Automation Anywhere (`rpa`) alongside team systems (`CrimeSleuth`, `SignatureSense`).
- **Engineering Stack Matrix (`StackMatrix.jsx`):** Balanced four-domain tooling breakdown (`llm.sh`, `automation.sh`, `backend.sh` with `FastAPI` + `Uvicorn`, `cloud.sh`) backed by implemented repositories.
- **Education, Training, Workshops, Telemetry & Footer (`BackgroundAndContact.jsx`):** Track-grouped KMIT B.Tech CSE coursework (`CGPA 8.0/10`), `NxtWave` add-on training (GenAI/LLM Apps, MCP across Cursor/n8n/Agents, Automations, Python, Adv JS, DSA, MySQL/SQLite, Bootstrap) plus `Outskill AI Mastermind` certification training, 3 Workshops (`AI 2.0 [NxtWave]`, `StudyComrade`, `Figma UX [NxtWave]`), keyboard-accessible GitHub telemetry (`12M Matrix`, `90D Zoom`, `Monthly`), and a 3-column WCAG-compliant Astryx footer.
- **Discovery & Security:** Machine-readable `/llms.txt` and `/.well-known/ard.json` (ARD manifest), JSON-LD `Person` schema, `robots.txt` + `sitemap.xml`, and Cloudflare `_headers` (`script-src 'self'`, `object-src 'none'`, COOP/CORP, immutable `/assets/*` caching).

## Branches

- `main` / `systems-monograph` — Active React + Astryx Systems Monograph edition.
- `cyber-terminal` — Archived v2 cyber-terminal snapshot.

## Quick Start

```bash
npm install
npm run dev                   # Local development server
npm run lint                  # Static analysis (oxlint src)
npm run build                 # Production build (dist/) + verification suite
npm run deploy:check          # Lint + production build + Astryx doctor gate
npm run deploy                # Preflight check + deploy dist/ to Cloudflare main branch
npm run deploy:preview        # Preflight check + deploy dist/ to Cloudflare preview branch
npm run preview               # Preview built production output locally
npx astryx doctor --built dist
npm run refresh:contributions # Refresh bundled GitHub contribution snapshot
```

## Project Structure

```text
├── index.html                        # HTML shell with external CSS/JS, icons, ARD, SEO & JSON-LD
├── llms.txt                          # Agent-readable portfolio summary
├── robots.txt & sitemap.xml          # Crawler directives and canonical sitemap
├── _headers                          # Cloudflare Pages CSP (script-src 'self', object-src 'none'), COOP/CORP & caching
├── .node-version                     # Pins Node >= 22.13.0 for Cloudflare/Vercel/Netlify CI
├── wrangler.toml                     # Cloudflare Pages config (name = "maithresh", dist/)
├── vite.config.js                    # Vite 8 chunking & static asset copy into dist/
├── .well-known/
│   └── ard.json                      # Agentic Resource Discovery (ARD) manifest
├── assets/
│   ├── brand/                        # Verified Monolith icons, favicons, PWA icons, brand kit
│   ├── illustrations/                # Hero terminal portrait SVG
│   ├── project-icons/                # System and archive SVG badges
│   ├── og-image.jpg                  # OpenGraph & Twitter share card (1200x630)
│   └── site.webmanifest              # PWA manifest
├── design-system/
│   ├── README.md                     # Systems Monograph v3.4 design specification
│   └── tokens.json                   # Design tokens (palette, typography, radii, motion)
├── docs/
│   ├── README.md                     # Documentation index
│   ├── SYSTEMS_AUDIT_AND_UPGRADES.md # Design, UX, performance, and accessibility audit report
│   ├── free-deploy-options.md        # Cloudflare Pages & static deployment notes
│   └── portfolio-update/             # Phase 1–4 audits, content plans & QA reports
├── resume/
│   └── Resume.pdf                    # Compiled resume PDF copied into dist/resume/Resume.pdf
├── scripts/
│   └── refresh-contributions.mjs     # CLI job to update src/data/contributions.json
├── src/
│   ├── app/                          # App.jsx (idle-prefetched per-section Suspense) & main.jsx
│   ├── components/
│   │   ├── common/                   # ErrorBoundary.jsx & SectionSkeleton.jsx
│   │   └── layout/                   # Navbar.jsx (scroll spy, hover prefetch, ~/maithresh brand)
│   ├── data/                         # Verified projects, architecture simulation, stack, contributions
│   ├── features/
│   │   ├── architecture/             # ArchitectureWorkbench.jsx (View Transitions + StatusDot trace)
│   │   ├── background/               # BackgroundAndContact.jsx (Telemetry heatmap, monthly bars, inspector)
│   │   ├── hero/                     # HeroSection.jsx + SPEC // MV-2027 card
│   │   ├── stack/                    # StackMatrix.jsx
│   │   ├── systems/                  # FeaturedSystems.jsx (AutoAnimate filtering + external icons)
│   │   └── workflows/                # AutomationsAndTeam.jsx
│   ├── fonts/                        # Self-hosted Inter & JetBrains Mono WOFF2
│   ├── styles/
│   │   ├── tokens.css                # External head stylesheet: @font-face, tokens, obsidian ground
│   │   └── monograph.css             # External component, telemetry & scroll-driven motion rules
│   ├── theme/
│   │   └── monographTheme.js         # Astryx defineTheme overrides (crisp motion + Cobalt tokens)
│   └── utils/                        # sectionLoaders.js, viewTransition.js, contribStats.js
└── tests/
    └── verify.js                     # Automated structure, CSP, SEO, and dist/ verification gate
```

## Content & Inventory Policy

Public inventory counts match verified repositories (`5` core AI/agentic systems, `13` automation workflows across n8n, Make.com, and Automation Anywhere), while architectural specifications (`8-stage pipeline`, `url_hash + content_hash dedup`, `3-agent crews`) reflect exact repository implementations.

## Deployment

- **Cloudflare Pages (Recommended):** Project name `maithresh` (`https://maithresh.pages.dev/`), production branch `main`, build command `npm run deploy:check`, output directory `dist` (or CLI via `npm run deploy`). Security and immutable `/assets/*` headers are configured in [`_headers`](./_headers).
- **GitHub Pages:** Automated via [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) with `VITE_BASE=/maithresh.sh/`.

## License

Personal portfolio — code and content copyright Maithresh Vaddi.
