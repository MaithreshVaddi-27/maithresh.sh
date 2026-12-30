# 03 — `My-Work` Full 17-Repository Source-of-Truth Verification

**Date:** 2026-12-30 · **Scope:** All **17 repositories** now inside `My-Work/` + updated `resume/Resume.pdf` (read-only).

---

## 1. Complete Repository Audit Matrix

| # | Repository (`My-Work/`) | Latest Commit | Verified Facts from Source / README | Portfolio Status & Corrections Needed |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **`citelatch-rebrand`** | `cb29013` (`main`, merged `feature/citelatch-rebrand`) | `config_version: "1.39"`, `app 0.1.0`, MIT. `max_recovery_attempts: 1` (`models.yaml:273`). `2026-12-26 @ 62b6e9e`: **`1,206` backend tests (`84.51%` cov)** + **`134/134` Vitest**; `0` mypy issues (133 files). Frozen `v1.39` 27-query baseline (`baseline-freeze-20261225/`): Ollama `granite4.2:3b` **`22/27`** (`3/3` abst., `0.7632` on `19/19`, `15.1s` p50), MLX `Llama-3.2-3B-Instruct-4bit` **`22/27`** (`3/3` abst., `1.0000` on `16/19`, `10.1s` p50), Llama App `SmolLM3-3B` `20/27` (`2/3` abst., `1.0000` on **`2/19`**, 7 literal `[Segment N]`). `CITATION.cff`: **6 authors**; `git shortlog -sn`: Maithresh `747` (~95%), 3 teammates `40`. Honesty status: `RESEARCH VALIDATED = NOT READY` (TMLR primary / JORS fallback, Q7 = 0 labels). | **UPDATE REQUIRED:** URL → `https://github.com/MaithreshVaddi-27/Citelatch` (`main`), retry cap **`1` by default** (not `≤2`), **`1,206` backend tests (`84.51%`)**, `v1.39` MLX `22/27` & Ollama `22/27` (with denominators), label **`lead author`** (not `solo`), update `og-image.jpg` (`TrustRAG` → `CiteLatch`), update `llms.txt` & `workbench.jsx`. |
| 2 | **`open-skillbook`** | `c991cf5` (tag `v1.9.0`, `2026-12-29`) | **68 skills** (13 backend, 5 rag, 11 security, 5 ui-ux, 6 web, 28 engineering), **62 standalone Python 3.10+ stdlib helpers**, **219 ref playbooks**, **85 golden rubrics**, **177 trigger queries (`68/68` pos/neg)**, **21 verifier-backed fixtures**, **177 unit tests** (0 runtime deps). Caveats: `skills.sh` still shows stale `v1.7` (`52`); live activation PASS on OpenCode & Antigravity CLI, BLOCKED/UNVERIFIED on others; `n=1` pilot `DIRECTIONAL_OR_INCONCLUSIVE`. | **UPDATE REQUIRED:** Replace `52 skills` / `86 checks` → **`68 skills` / `62 stdlib helpers` / `177 tests` / `219 playbooks`** in `projects.jsx`, `llms.txt`, `HeroSection` ledger if referenced; state `skills.sh` re-index caveat honestly. |
| 3 | **`CareerOS-Pro`** | `ff65524` | Self-hosted job-intelligence platform; **React 19** frontend, FastAPI, LangGraph, MySQL, Qdrant, Gemini. `17` test files (`218` `def test_`, `requirements.txt:6` confirms **`261`-test suite** incl. parametrize). **Important README caveat (`lines 103-105`):** *"The graph has a human-review interrupt, but the HTTP API does not yet expose a resume/approval workflow; treat match results as recommendations."* | **MINOR UPDATE:** Add honest note that the HTTP API does not yet expose the `human_review` approval/resume workflow; verify `React 19` in stack chip (currently generic `React`); remove unverified `Firecrawl` wording if not in current backend deps (double-check before editing). |
| 4 | **`MCP_Agentic_DocuChat`** | `df21685` | Local-first PDF RAG (`BAAI/bge-large-en-v1.5`, MMR, ChromaDB, SQLite, Ollama/llama.cpp/MLX/optional Gemini, optional Composio `TAVILY` tools). `5` test files, **`102` `def test_`**. Exact match. | **NO MAJOR CHANGE** (keep verified copy). |
| 5 | **`Resume_Crew`** | `b1998a8` | CrewAI evidence-focused matcher, MLX-LM/Ollama/Gemini, **9 exported artifacts** (`match_report.{md,pdf,docx}`, profiles, gap analysis, bullets, interview prep, `run_meta.json`), **`8` test files / `52` `def test_`**. **Commit `be4eeb3`: removed `ngrok`**, replaced with Gradio's built-in authenticated public tunnel (`GRADIO_SHARE=true`, requiring `GRADIO_AUTH_USER` + `GRADIO_AUTH_PASS`). | **UPDATE REQUIRED:** Fix `workbench.jsx:139` — replace *"public ngrok share"* with *"authenticated Gradio public tunnel (`GRADIO_SHARE=true`)"*. |
| 6 | **`Ai-Workflow-Automations`** | Verified on disk | Folder counts: **10 `n8n`** workflows (`historical-content-publisher`, `internship-applier`, `learning-journey-showcase`, `learning-path-generator`, `linkedin-job-tracker`, `news-summarizer`, `podcast-generator`, `shopping-assistant`, `social-media-automation`, `weather-daily-planner`), **2 `make.com`** (`resume-evaluator`, `social-media-automation`), **1 `automation-anywhere`** (`email-notification-system`). Total = **13**. Exact match. | **NO CHANGE** (exact count confirmed). |
| 7 | **`MCP_SkillMap_Agent`** | `a707fd8` | Multi-turn CLI agent over Composio MCP (`0` tests). | **OK** (grouped in Extended Archive). |
| 8 | **`MCP_SalaryInsights_Agent`** | `a26ef96` | Salary insights MCP agent (`0` tests). | **OK** (grouped in Extended Archive). |
| 9 | **`MCP_CourseFinder_Agent`** | `eab5895` | Course finder MCP agent (`0` tests). | **OK** (grouped in Extended Archive). |
| 10 | **`MCP_Email_Inbox_Summarizer`** | `94bd4ae` | Draft-only Gmail summarizer MCP agent (`0` tests). | **OK** (grouped in Extended Archive). |
| 11 | **`home-credit-lap-voice-agent`** | `a625b77` | Retell AI bilingual LAP voice agent (`0` tests); **README links a live deployed Retell AI agent demo** (`agent.retellai.com/orb/...?token=...`). | **OPTIONAL:** Keep GitHub repo link primary; optionally avoid publishing the tokenized share URL directly if it rotates/costs credits. |
| 12 | **`AI-Game-Dev-Crew`** | `edfdfa7` | 3-agent CrewAI → Pygame → `pygbag` WASM + `ngrok` (`gemini/gemini-3.1-flash-lite` default). `0` tests. | **OK** (exact match in Extended Archive). |
| 13 | **`F5-tts-podcast-generator`** | `551ce67` | Notebook-first F5-TTS Kaggle voice cloning (`0` tests). | **OK** (exact match in Extended Archive). |
| 14 | **`CrimeSleuth`** | `4f402b8` | Team of 4 forensic app: Flask REST + MongoDB + `yolov8n.pt` + Gemini reports. `0` test files (`1` `def test_` match). | **OK** (verify `14-class` claim only if owner confirms Colab notebook weights). |
| 15 | **`SignatureSense`** | `7b74fb0` | Team of 4: React/Vite + Express + MongoDB + Flask `model_predict.py` (`model_weights33.h5`). **`0` test files committed.** | **UPDATE RECOMMENDED:** Remove or soften *"wrote integration tests"* in `sections.jsx:49` unless tests exist outside this repo. |
| 16 | **`Ai-Blog-Writer-Crew`** | `16ebeb7` | Single-file 3-agent CrewAI blog writer (`0` tests). | **Keep excluded** (low signal vs 5 featured systems). |
| 17 | **`FoodMunch`** | `80c72ed` | Static HTML/CSS/Bootstrap restaurant landing page (`0` tests). | **Keep excluded** (legacy learning project). |

---

## 2. `resume/Resume.pdf` (Locally Modified, Inspected Read-Only)

- **Improved:** Now features **CiteLatch** (`27`-query fixture, `22/27`, `Recall@8 0.96`, ASQA/WikiContradict `-27–28 pp`, `1,100+` backend / `130+` frontend tests) and **Open Skillbook** (`68` skills, `62` stdlib helpers, `85` golden rubrics, `177` trigger queries).
- **Remaining discrepancies (owner-manual — no `.tex` source in repo):**
  - Summary still says *"Seeking AI/ML, GenAI and data internships"* (portfolio covers **full-time + internships** and **Backend Engineer**).
  - Exposes personal phone number **`+91 70752 98432`** on a publicly indexed URL.
  - Text extraction artifact: `localfirst` (check PDF hyphenation/soft-hyphen encoding).
  - `CiteLatch` text says `1,100+ backend and 130+ frontend` (accurate lower bound, though `1,206`/`134` is exact latest).

---

## 3. Portfolio Framing Check

- Hero / metadata / JSON-LD should stay anchored on **Agentic AI · Generative AI · LLM Systems & Backend Engineering**.
- Soften `"Solo-built repositories"` heading/subtitle in `FeaturedSystems.jsx` to accurately cover CiteLatch (`lead author`, 3 teammates contributed 40 commits / 6 authors in `CITATION.cff`) while preserving `solo` labels on genuinely solo builds (`CareerOS-Pro`, `DocuChat`, `Resume Crew`, `Open Skillbook`).
- Keep **all** honesty boundaries intact (no fake publication claims, no fake human-eval scores, `CareerOS-Pro` HTTP interrupt note, `Open Skillbook` `skills.sh` stale listing caveat).
