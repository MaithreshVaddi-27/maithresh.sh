# Project Inventory & Fact-Check (`My-Work` vs `maithresh.sh`)

> Generated from read-only inspection of `My-Work/Github-repos/` and `src/data/`.

## 1. Repository Inventory (`My-Work/Github-repos/`)

Total repositories found: **19** (including profile repo `MaithreshVaddi-27`):
- **Core Solo AI / Systems (6):** `TrustRAG`, `CareerOS-Pro`, `ApplyOS`, `MCP_Agentic_DocuChat`, `Resume_Crew`, `open-skillbook`
- **MCP CLI Agents (4):** `MCP_SkillMap_Agent`, `MCP_SalaryInsights_Agent`, `MCP_CourseFinder_Agent`, `MCP_Email_Inbox_Summarizer`
- **Multi-Agent Crews, Voice & Speech (4):** `AI-Game-Dev-Crew`, `Ai-Blog-Writer-Crew`, `home-credit-lap-voice-agent`, `F5-tts-podcast-generator`
- **Automations (1 umbrella repo, 13 workflows):** `Ai-Workflow-Automations` (10 n8n, 2 Make.com, 1 Automation Anywhere)
- **Team ML Builds (2):** `CrimeSleuth`, `SignatureSense`
- **Early Frontend (1):** `FoodMunch`
- **GitHub Profile (1):** `MaithreshVaddi-27`

## 2. Factual Discrepancies & Corrections Needed

| Project | Current Portfolio Claim | Verified Fact in `My-Work` | Action |
|---|---|---|---|
| **TrustRAG** | `models.yaml` **v1.29** (`src/data/projects.jsx:90`) | `TrustRAG/README.md:108` and `TrustRAG/apps/api/config/models.yaml` are at **v1.30** | Update `v1.29` → `v1.30`. |
| **ApplyOS** | `14 provider entries (6 aggregators + 8 ATS adapters)` and `Bun 1.4.3 · TypeScript workspace` (`src/data/projects.jsx:143,152,157`) | `ApplyOS/README.md:30,47,62` documents **two** engines: `applyos-rs` (Native Rust CLI / TUI / `stdio` MCP server with SQLite + FTS5) AND `applyos` (Bun TypeScript workspace), with **16 providers** (6 aggregators + 10 ATS providers). | Update to `16 providers` and accurately mention the Rust (`applyos-rs`) + Bun (`applyos`) engines. |
| **Open Skillbook** | Missing from `MORE_PROJECTS` and `StackMatrix` | `My-Work/Github-repos/open-skillbook/` is an active repo: portable `agentskills.io` engineering skills (`52` skills / `52` golden cases, `86` unit checks, `npx skills add MaithreshVaddi-27/open-skillbook`). | Add `Open Skillbook` to `MORE_PROJECTS` (Extended Systems Archive) with a matching filter or under Systems. |
| **Hero Ledger** | `13+ Solo-built AI & agentic systems` (`src/features/hero/HeroSection.jsx:12`) | Verified count: 6 core systems + 4 MCP CLI agents + 2 CrewAI pipelines + 1 Retell voice agent + 1 F5-TTS notebook = 14 solo AI/agentic repos (`13+` is accurate, or `14` solo repos). | Keep `13+` or tighten to exact verified wording without hype. |
| **TrustRAG / CareerOS / DocuChat / Resume Crew / Automations** | Metrics: 750 tests / 64 modules, 261 cases / 17 suites, 102 unit tests, 52 tests / 8 modules, 13 workflows | Verified across respective READMEs and `MaithreshVaddi-27/README.md`. | Preserve exact verified numbers; do not invent new ones. |
