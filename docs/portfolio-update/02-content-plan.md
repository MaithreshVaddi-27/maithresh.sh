# Portfolio Content Plan (`My-Work` vs `maithresh.sh`)

> **Phase 2 — READ-ONLY Content Plan**
> **Sources:** `My-Work/Github-repos/` (19 repositories), `My-Work/Syallabus-kmit/` (KR23 CSE syllabi + user confirmation of 4-1 CSE coursework: Data Mining, Information Retrieval Systems [IRS], Data Visualization Techniques [DVT]), `My-Work/Workshop/` (`Ai-2.0_Workshop/`, `Figma-OLA.pdf`), and Phase 1 findings in [`01-audit-and-research.md`](01-audit-and-research.md).

---

## 1. Effective Technical Portfolio Content Practices

1. **Lead with concrete engineering mechanisms, not adjectives:** State *how* a system works (e.g., `"hybrid BGE-small ONNX + BM25 RRF"` or `"url_hash + content_hash deduplication"`) rather than `"cutting-edge"` or `"next-generation"`.
2. **Keep every metric verifiable and scoped:** Tie test counts, latencies, and provider counts to exact files/suites (`64 pytest modules / 750 test functions` in `TrustRAG`; `261 collected pytest cases across 17 suites` in `CareerOS-Pro`). State known limits explicitly.
3. **Avoid repetitive sentence templates:** Vary structure across cards instead of repeating `"X, not Y"` or identical section-header prefixes (`"Trade-off I can defend: ..."`).
4. **Separate featured systems from archive builds:** Feature 5–6 high-depth, multi-component systems with architecture/test rigor; group smaller single-purpose CLIs, notebooks, and early frontend work in the expandable archive.
5. **Back every listed skill with shipped code:** Only list languages, frameworks, and tools that appear in `My-Work` repositories, syllabi, or workshops — and label academic/lab-only tools honestly.

---

## 2. Portfolio Content Diff: Update, Add, Remove, Retain

### 2.1 Update
| Target | Current State | Planned Update | Source Reference |
|---|---|---|---|
| **KMIT Coursework** (`BackgroundAndContact.jsx:209-210`) | Lists `Data Structures & Algorithms · Operating Systems · DBMS · Computer Networks · Software Engineering · Cloud Computing (AWS) · Cyber Security` | Add **Machine Learning**, **Automata & Compiler Design**, **Data Mining**, **Information Retrieval Systems (IRS)**, and **Data Visualization Techniques (DVT)** (4-1 CSE completed). | `My-Work/Syallabus-kmit/KR23-B.Tech-CSE-2Year-Syllabus.pdf` + user 4-1 CSE confirmation |
| **`StackMatrix` (`Backend & Data`)** (`src/data/stack.jsx:31-35`) | Omits `Rust` and `SQLite FTS5` | Add `Rust` (backed by `ApplyOS/applyos-rs` 5-crate workspace using `ratatui`, `rusqlite`, `tokio`, `reqwest`, `clap`). | `My-Work/Github-repos/ApplyOS/applyos-rs/Cargo.toml` |
| **`index.html` JSON-LD `knowsAbout`** (`index.html:48`) | Omits `Rust`, `SQLite`, `Information Retrieval` | Add `Rust` to `knowsAbout` array. | `My-Work/Github-repos/ApplyOS/applyos-rs/Cargo.toml` |
| **`FeaturedSystems` Archive Filter** (`FeaturedSystems.jsx:10-15`) | `['systems', 'Systems & Voice']` | Rename label to `'Skills, Voice & Web'` (or add `'skills'` filter if archive expands) so `Open Skillbook` and `FoodMunch` fit clearly. | `src/features/systems/FeaturedSystems.jsx`, `src/data/projects.jsx` |
| **`sitemap.xml`** (`sitemap.xml:5`) | `<lastmod>2026-11-27</lastmod>` | Update to current release date upon implementation. | `sitemap.xml` |

### 2.2 Add
| Item | Where to Add | Verified Evidence |
|---|---|---|
| **Rust (`applyos-rs`)** | `StackMatrix` (`Backend & Data`), `index.html` (`knowsAbout`) | `ApplyOS/applyos-rs/Cargo.toml` (`crates/cli`, `crates/core`, `crates/providers`, `crates/docgen`, `crates/tui`) |
| **KMIT ML / IRS / Data Mining / DVT** | `BackgroundAndContact.jsx` coursework line | `KR23-B.Tech-CSE-2Year-Syllabus.pdf` (`23CC404PC`, `23CC401PC`) + user-confirmed 4-1 CSE (`Data Mining`, `IRS`, `DVT`) |
| **Product/UX Workshop grounding** | Optional brief mention in `StackMatrix` cloud/tools note or `CERTS` | `My-Work/Workshop/Ai-2.0_Workshop/` (RACEF prompt framework, MVP/CDD) & `My-Work/Workshop/Figma-OLA.pdf` (Discover → Define → Design wireframes) — already summarized concisely as `Figma (UX research, wireframing)` in `stack.jsx:48`. |

### 2.3 Remove / Clean Up
| Item | Current Location | Reason |
|---|---|---|
| Any remaining `"X, not Y"` / template filler | `src/data/projects.jsx`, `src/data/workbench.jsx` | Replace with direct statements of what the code does (e.g., `"Single agent over swarm"` → `"Single agent (1.9 s vs 6.8 s)"` in metric desc). |
| Stale `<lastmod>` date | `sitemap.xml` | Update when changes are shipped. |

### 2.4 Retain
- **All 6 Featured Systems** (`TrustRAG`, `CareerOS-Pro`, `ApplyOS`, `Agentic DocuChat`, `Resume Crew`, `MCP Agents Suite`) — they represent the strongest, best-tested engineering work in `My-Work/Github-repos/`.
- **All 9 Archive Builds** (`AI Blog Writing Crew`, `AI Game Development Crew`, `Email Inbox Summarizer`, `SalaryInsights Agent`, `CourseFinder Agent`, `F5-TTS Podcast Generator`, `Home Credit LAP Voice Agent`, `Open Skillbook`, `FoodMunch`).
- **4 Automations** (`PodEase Pro`, `n8n Workflow Suite`, `Make.com Automation Suite`, `Automated Email Reminder Bot`) and **2 Team ML Systems** (`CrimeSleuth`, `SignatureSense`).
- **Existing honest caveats** (`AWS / Kubernetes / Jenkins: academic coursework and lab environments`, `Resume Crew` deterministic score is not an ATS simulation, `CareerOS-Pro` in-memory health registry limitation, `Home Credit LAP` transcript/ASR caveats).

---

## 3. Feature vs. Archive Classification

| Tier | Projects | Rationale |
|---|---|---|
| **Featured (6)** | `TrustRAG`, `CareerOS-Pro`, `ApplyOS`, `Agentic DocuChat`, `Resume Crew`, `MCP Agents Suite` | Multi-module architectures, automated test suites (`pytest`, `Vitest`, `Playwright`, `k6`, `DeepEval`, `eval` runners), explicit failure-mode handling, and clear system boundaries. |
| **Archive (9)** | `Open Skillbook`, `Home Credit LAP Voice Agent`, `AI Game Development Crew`, `AI Blog Writing Crew`, `Email Inbox Summarizer`, `SalaryInsights Agent`, `CourseFinder Agent`, `F5-TTS Podcast Generator`, `FoodMunch` | Focused single-purpose agents, prompt-engineering/voice builds, notebooks, skill packages, and early frontend work. |

---

## 4. Verified Technical Contributions & Skills Matrix

| Skill / Technology | Supporting Repositories / Evidence in `My-Work` |
|---|---|
| **Python 3.10–3.12, FastAPI, Pydantic v2, SQLAlchemy 2, Flask** | `TrustRAG` (`FastAPI 0.115`), `CareerOS-Pro` (`FastAPI 0.141`, `SQLAlchemy 2`), `CrimeSleuth` & `SignatureSense` (`Flask`) |
| **Rust (`ratatui`, `rusqlite`, `tokio`, `reqwest`, `clap`)** | `ApplyOS/applyos-rs/` (5-crate workspace: CLI, TUI, SQLite+FTS5, MCP `stdio`) |
| **TypeScript / JavaScript, Bun, React 18/19, Vite, Tailwind, Astryx** | `ApplyOS/applyos/` (Bun 1.4.3), `CareerOS-Pro` (React 19, Vite 8), `TrustRAG` (React 18, Vite 6, TanStack Query 5), `maithresh.sh` (React 19, Astryx) |
| **RAG, IR & Verification (ONNX, Qdrant, ChromaDB, BM25+RRF, NLI)** | `TrustRAG`, `MCP_Agentic_DocuChat`, `CareerOS-Pro`, backed by KMIT `Information Retrieval Systems (IRS)` & `Data Mining` |
| **Agent Orchestration & MCP (LangGraph, LangChain, CrewAI, Composio, JSON-RPC 2.0)** | `TrustRAG` (MCP JSON-RPC 2.0 + LangGraph), `CareerOS-Pro` (LangGraph 1.2), `Resume_Crew` (CrewAI 1.15), `MCP_*` (4 Composio MCP CLI agents), `open-skillbook` |
| **Local Inference (Ollama, llama.cpp, MLX / MLX-LM)** | `TrustRAG`, `MCP_Agentic_DocuChat`, `Resume_Crew` |
| **ML / DL / CV & Voice (PyTorch, TensorFlow/Keras, YOLO, F5-TTS, Retell AI)** | `CrimeSleuth` (PyTorch `.pth`, YOLO), `SignatureSense` (Keras `.h5`), `F5-tts-podcast-generator`, `home-credit-lap-voice-agent` |
| **Databases (MySQL 8, MongoDB 7, SQLite/FTS5, Redis)** | `CareerOS-Pro` (MySQL 8), `TrustRAG` (MongoDB 7), `ApplyOS` (SQLite FTS5), `Ai-Workflow-Automations` (Redis) |
| **Testing & CI (pytest, Vitest, Playwright, k6, DeepEval, Ruff, oxlint, GitHub Actions)** | `TrustRAG` (750 pytest + Vitest + Playwright + k6), `CareerOS-Pro` (261 pytest + Ruff + oxlint), `MCP_Agentic_DocuChat` (102 tests + DeepEval), `Resume_Crew` (52 pytest), `open-skillbook` (86 unit checks) |

---

## 5. Improved Human-Written Content Suggestions (Drafts)

1. **KMIT Coursework (`src/features/background/BackgroundAndContact.jsx:209-210`):**
   > `Data Structures & Algorithms · Operating Systems · DBMS · Computer Networks · Automata & Compiler Design · Machine Learning · Data Mining · Information Retrieval Systems · Data Visualization · Cloud Computing (AWS) · Cyber Security`
   - *Source:* `KR23-B.Tech-CSE-2Year-Syllabus.pdf` + user-confirmed 4-1 CSE completion (`Data Mining`, `IRS`, `DVT`).

2. **DocuChat Metric Label (`src/data/projects.jsx:181`):**
   - Current: `['−68% tokens', 'single agent over swarm']`
   - Suggested: `['−68% tokens', '6.8 s → 1.9 s single agent']`
   - *Source:* `MCP_Agentic_DocuChat` README / `MaithreshVaddi-27/README.md`.

3. **Backend & Data Stack Chips (`src/data/stack.jsx:31-35`):**
   - Add `'Rust'` right after `'TypeScript'` (since `ApplyOS/applyos-rs` is a 5-crate Rust workspace with `rusqlite` FTS5 and `ratatui` TUI).

---

## 6. Unresolved Questions

1. **KMIT 3-1, 3-2, and 4th Year Elective Titles:** `KR23 CSE 3-1`, `3-2`, and `4th YEAR` PDFs had image/encoded tables that `pdftotext` did not extract beyond headers. You confirmed `Data Mining`, `IRS`, and `DVT` for 4-1 CSE — let me know if there are any other 3rd/4th-year electives (e.g., Deep Learning, NLP, Big Data) you want included in the KMIT coursework line.
2. **Open Skillbook Placement:** Currently placed in `MORE_PROJECTS` (Extended Systems Archive). Should `Open Skillbook` stay in the archive or be highlighted in `StackMatrix` / `CERTS`?
3. **Workshop Artifacts (`Ai-2.0_Workshop`, `Figma-OLA.pdf`):** Do you want a dedicated workshop/design line item under `Education & Applied Training`, or keep it represented under `Figma (UX research, wireframing)` in `StackMatrix`?

---

## 7. Highlights & Priorities

- **P1 — Update KMIT Coursework:** Add `Machine Learning`, `Automata & Compiler Design`, `Data Mining`, `Information Retrieval Systems`, and `Data Visualization` to `BackgroundAndContact.jsx` (100% grounded in KR23 syllabus + your 4-1 CSE confirmation).
- **P1 — Surface `Rust` in `StackMatrix` & JSON-LD:** `ApplyOS/applyos-rs` is a substantial 5-crate Rust implementation (`ratatui`, `rusqlite`, `tokio`); adding `Rust` to `stack.jsx` and `index.html` aligns skills with actual code.
- **P2 — Keyboard Accessibility & SEO Polish (from Phase 1):** Add keyboard navigation support for the contribution heatmap (`BackgroundAndContact.jsx`), update `sitemap.xml` `<lastmod>`, and refine the archive filter label (`'Skills, Voice & Web'`).
- **P3 — Confirm Unresolved Questions:** Confirm any remaining 3rd-year electives and whether `Open Skillbook` stays in the archive before Phase 3 implementation.
