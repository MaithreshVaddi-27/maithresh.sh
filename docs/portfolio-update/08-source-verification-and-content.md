# 08 — Source Verification & Content Changes

Date: 2026-12-10 · Cycle per master task: capability discovery → source inspection → clarification → content → design → cleanup → QA. **Nothing committed, pushed, or deployed.** Git started clean (`main == origin/main`, no porcelain output); `My-Work/` was read-only throughout.

## Capability discovery (this session)

| Capability | Status |
|---|---|
| Brave DevTools MCP (`brave-devtools`) | **Available and used** — snapshot/screenshot/evaluate/emulate/console/network on local preview (page 18) and live-site header check |
| Playwright MCP, Lightpanda MCP, Scrapling MCP | Available in catalog; not needed once Brave worked |
| `gh` CLI | Authenticated as `MaithreshVaddi-27` (repo/workflow/read:org) — used for live GitHub profile + repo list + profile README |
| Astryx skill + `npx astryx` | Loaded skill instructions; `astryx doctor --built dist` run (§08 engineering report) |
| LinkedIn | **Unavailable** — `https://www.linkedin.com/in/maithreshvaddi/` returns HTTP 999 (login wall). Nothing about LinkedIn was guessed; headline/skills on LinkedIn itself remain unverified this cycle |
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
3. **LinkedIn — flagged only.** Unverifiable via fetch (999). Portfolio title/availability wording was unified in `c6a5686` to match LinkedIn's trio + Backend; treat LinkedIn itself as owner-maintained.

## Content changes made (only these)

`src/data/projects.jsx` (TrustRAG card):
- Highlight: "Backed by **827 tests** across pytest, Vitest, Playwright, and k6" → "Backed by **827 pytest tests** across 71 modules, plus Vitest, Playwright, and k6 suites."
- Metric box: `['827 tests', '71 pytest modules + E2E · k6']` → `['827 pytest tests', '71 modules · + Vitest / E2E / k6']`

Rationale: 827 is verified as the pytest-function count; the total incl. JS suites was not established by execution (no TrustRAG `.venv` locally), so no total is invented (`llms.txt` already worded this correctly: "827 test functions across 71 pytest modules + Vitest/Playwright/k6" — left unchanged). README's "827 tests" is not false and was left alone.

## Flagged, not changed (owner decisions)

- **Resume PDF** (`resume/Resume.pdf`, built Dec 9): headline reads "GenAI & Agentic AI Developer | AI/ML | Data & Automation" — differs from the portfolio's unified title; omits Open Skillbook and ApplyOS; contains a phone number on a public URL. Regenerating the resume is outside this repo's build (no source .tex in-tree — only `resume/README.md` placement note). Owner call.
- **GitHub profile README** proof strip (above).
- **LinkedIn headline/skills** (unverifiable, above).

## No other copy changes

Hero, section, stack, education, workshop, automation and footer copy were verified against sources and left as-is this cycle — the Dec 10 `c6a5686`/`ab10a0d` commits already unified titles/locations and removed AI-slop phrasing; no further drift was found that execution could prove.
