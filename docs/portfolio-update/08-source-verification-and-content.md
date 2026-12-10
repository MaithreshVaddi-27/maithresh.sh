# 08 — Source Verification & Content Changes

Date: 2026-12-10 · Cycle per master task: capability discovery → source inspection → clarification → content → design → cleanup → QA. **Nothing committed, pushed, or deployed.** Git started clean (`main == origin/main`, no porcelain output); `My-Work/` was read-only throughout.

## Capability discovery (this session)

| Capability | Status |
|---|---|
| Brave DevTools MCP (`brave-devtools`) | **Available and used** — snapshot/screenshot/evaluate/emulate/console/network on local preview (page 18) and live-site header check |
| Playwright MCP, Lightpanda MCP, Scrapling MCP | Available in catalog; not needed once Brave worked |
| `gh` CLI | Authenticated as `MaithreshVaddi-27` (repo/workflow/read:org) — used for live GitHub profile + repo list + profile README |
| Astryx skill + `npx astryx` | Loaded skill instructions; `astryx doctor --built dist` run (§08 engineering report) |
| LinkedIn | **Verified read-only on continuation** via the logged-in Brave profile (plain HTTP fetch returns 999; no profile changes made). See "LinkedIn (verified read-only)" below |
| Local `My-Work/` | `My-Work/Github-repos/` (19 repos) + `NXT-learn/` PDFs + `Syallabus-kmit/` PDFs + `Workshop/` — all inspected read-only |

## Claim-by-claim verification (portfolio copy vs source)

| Portfolio claim | Verification method | Result |
|---|---|---|
| TrustRAG "827 tests", 71 modules | Counted `def test_` in 71 `test_*.py` files under `My-Work/Github-repos/TrustRAG` | **827 functions / 71 files — exact.** But JS suites are additional (~32 `it/test(` in 27 files), so "827 tests across pytest, Vitest, Playwright, and k6" conflated scopes → **reworded** (below) |
| TrustRAG 0.92 vs 0.68 coverage, frozen 25-query eval | `0.92` present in `TrustRAG/docs/evaluation/methodology.md` + eval JSONs; portfolio already scopes it "(single run)" | Traceable; kept as-is |
| CareerOS-Pro "261 collected cases / 17 suites" | `tests/` = 17 test files + conftest; `requirements.txt:6` records "the 261-test suite". `pytest --collect-only` in this env fails (16 import errors, deps absent) — **not re-executed** | Plausible & traceable (218 `def test_` → 261 collected incl. parametrize); kept, flagged as not re-run |
| DocuChat "102 tests" | Counted 102 `def test_`; repo README states 102 | Exact |
| Resume Crew "52 tests / 8 modules" | Counted 52 `def test_`, 8 test modules | Exact |
| Open Skillbook "52 skills / 86 checks" | 52 `SKILL.md` files; `pytest --collect-only` → **86 tests collected** | Exact (naive grep counts 88 defs incl. helpers — execution wins) |
| "13 workflows" (10 n8n + 2 Make + 1 RPA) | Folder count in `Ai-Workflow-Automations/` | Exact |
| Hero ledger "5 core systems" | `PROJECTS.length` = 5 in `src/data/projects.jsx` | Exact (ApplyOS exclusion see below) |
| CGPA 8.0/10, KMIT 2023–2027, NxtWave training, 4 workshops | `resume/Resume.pdf` text (pdftotext) + `My-Work/Workshop/`, `NXT-learn/`, `Syallabus-kmit/` | Consistent across resume, portfolio, GitHub bio. No external registry exists to check against — stated as owner-asserted, internally consistent |
| GitHub live repos vs portfolio links | `gh repo list` (22 public) | All 11 portfolio GitHub links resolve to public repos with matching names/descriptions. Public repos **not** in portfolio: `ApplyOS`, `Ai-Blog-Writer-Crew`, `FoodMunch`, `CareerOS` (pre-Pro), `MockInterview` — see decisions |

## Decisions taken (owner answers, this session)

1. **ApplyOS stays excluded.** Commit `c6a5686` (owner, today) deliberately removed it from featured systems, meta, llms.txt, ARD, README and assets. It remains public on GitHub (Rust `applyos-rs` + Bun TS, 16 providers) but is **not** re-added; "5 core systems" counts remain correct. This overrides the older `01`/`02`/`03` cycle plans that had featured it.
2. **GitHub profile drift — flagged only, not edited.** `MaithreshVaddi-27/MaithreshVaddi-27` README proof strip still says "6 featured projects, about 1,200 tests" (portfolio now: 5 featured; 827+261+102+52+86 = 1,328 counted checks across the five, scopes differ). Owner to update manually.
3. **LinkedIn — verified read-only on continuation; edits flagged only.** See below. No LinkedIn changes were made.

## Content changes made (only these)

`src/data/projects.jsx` (TrustRAG card):
- Highlight: "Backed by **827 tests** across pytest, Vitest, Playwright, and k6" → "Backed by **827 pytest tests** across 71 modules, plus Vitest, Playwright, and k6 suites."
- Metric box: `['827 tests', '71 pytest modules + E2E · k6']` → `['827 pytest tests', '71 modules · + Vitest / E2E / k6']`

Rationale: 827 is verified as the pytest-function count; the total incl. JS suites was not established by execution (no TrustRAG `.venv` locally), so no total is invented (`llms.txt` already worded this correctly: "827 test functions across 71 pytest modules + Vitest/Playwright/k6" — left unchanged). README's "827 tests" is not false and was left alone.

## Flagged, not changed (owner decisions)

- **Resume PDF** (`resume/Resume.pdf`, built Dec 9): headline reads "GenAI & Agentic AI Developer | AI/ML | Data & Automation" — differs from the portfolio's unified title; omits Open Skillbook and ApplyOS; contains a phone number on a public URL. Regenerating the resume is outside this repo's build (no source .tex in-tree — only `resume/README.md` placement note). Owner call.
- **GitHub profile README** proof strip (above).
- **LinkedIn** (see verification below): headline omits "Backend" (portfolio title includes it); no Education/Experience/Skills sections exist on the profile; About claims the four MCP agents "run locally (Ollama, llama.cpp, MLX)" — unsupported by those repos' READMEs (zero mentions; they are Gemini-API agents). All owner-manual.

## LinkedIn (verified read-only on continuation)

Read via the logged-in Brave profile; **no edits made** (flag-only decision stands). Full a11y-tree headings on the profile: About, Featured, Activity (+ Dashboard/private) — **there are no Education, Experience, or Skills sections**; education appears only as the top-card institution (Keshav Memorial Institute of Technology) and in About prose.

- **Headline:** "AI Engineer · Generative AI Engineer · Agentic AI Engineer | RAG, LangGraph, MCP, Python, FastAPI | KMIT CSE ’27 | Open to AI/ML internships · Hyderabad / Remote" — consistent with the portfolio title except the portfolio adds "Backend Engineer" and spells out Visakhapatnam/Vijayawada/Bengaluru (LinkedIn's Open-to-work card: "Hyderabad +3 more · On-site · Hybrid · Remote", which matches in substance).
- **About — consistent with portfolio/source:** final-year KMIT 2027 CGPA 8.0/10; TrustRAG claim-level verification, SHA-256, ≤2 recovery retries, frozen 25-query single run Sep 2026, 0.68 → 0.92; CareerOS-Pro five APIs + deterministic rules, LLM explains only rule-approved matches, human reviews; DocuChat page citations; Resume Crew no unsupported edits; four MCP agents (SkillMap, SalaryInsights, CourseFinder, Inbox Summarizer drafts-only); 13 workflows n8n/Make/RPA; Retell voice agent; stack line matches portfolio chips.
- **One unsupported phrase:** About says the four MCP agents "run locally (Ollama, llama.cpp, MLX)". Their READMEs contain no Ollama/llama.cpp/MLX support (grep: zero hits across all four) — they are Gemini/Composio-API agents, as the portfolio correctly states. Owner-manual LinkedIn correction candidate.
- **Featured links:** portfolio (maithresh.pages.dev) + GitHub profile — current.
- 287 connections / 287 followers at read time (context only).

## Continuation updates (post-push, owner-directed)

1. **Archive filter mislabel fixed:** the Extended Archive filter was "Agent Skills" and captured the MCP Agents Suite via an `mcp` fallback — wrong category (Open Skillbook, the actual skills project, is featured). Filter renamed to **MCP Agents** matching `tag includes 'mcp'` only; archive subtitle updated to "MCP CLI agents, voice AI, speech synthesis, and CrewAI game builds." Verified in Brave: filters = All / CrewAI / Voice & Speech / MCP Agents; MCP Agents → 1 card (MCP Suite); CrewAI → 1 card.
2. **Outskill AI Mastermind → certification/training:** moved from `WORKSHOPS` to `CERTS` (Course & Add-on Training), matching the resume's "Certifications & Training" grouping. Section meta now reads "2 training programs · 3 workshops" (grammar fixed in `EducationLedger.jsx`); README updated to match. Verified in Brave (DOM + screenshot `08-evidence/education-after.png`).
3. **Education recheck:** 2nd-year KR23 syllabus PDF (text layer) confirms Database Management Systems, Data Structures, Operating Systems, Machine Learning, Automata Theory and Compiler Design. The 3-1/3-2/4th-year PDFs are scanned images (3-1 text layer = AECS lab only), so Artificial Intelligence, Data Mining, Information Retrieval, Data Visualization, JavaScript, Computer Networks, Middleware Technologies, Cloud Computing (AWS) and Cyber Security & Lab could not be re-verified from those files this cycle — nothing contradicts them, and the resume corroborates ML/DL, Data Mining, IR and AWS. Course lists left unchanged. StudyComrade remains a Workshop in the portfolio (its title says Workshop) though the resume groups it under Certifications & Training — flagged, not moved, as only Outskill was directed.

## No other copy changes

Hero, section, stack, education, workshop, automation and footer copy were verified against sources and left as-is this cycle — the Dec 10 `c6a5686`/`ab10a0d` commits already unified titles/locations and removed AI-slop phrasing; no further drift was found that execution could prove.
