# Content & AI-Slop Audit

> Scope: `src/features/*`, `src/data/*`, `index.html`, `llms.txt`.

## 1. Patterns Flagged as AI-Slop, Marketing Phrasing, or Over-Dense Copy

### A. Hero & Identity Copy
1. `src/features/hero/HeroSection.jsx:24`:
   - Current: `"Verifiable AI systems, built from first principles."`
   - Issue: `"built from first principles"` is a heavily overused AI-portfolio cliché.
   - Rewrite direction: Plain, concrete engineering statement — e.g. `"Local-first AI systems that verify before they answer."` or `"AI systems where code owns the rules and models earn their keep."`
2. `src/features/hero/HeroSection.jsx:117`:
   - Current: `"Every claim defensible under questioning"`
   - Issue: Slightly theatrical / defensive phrasing.
   - Rewrite direction: `"Deterministic rules first; traceable claims"` or `"Traceable outputs, stated limits"`.
3. `src/features/hero/HeroSection.jsx:43-45`:
   - Current: `"Final-year B.Tech CSE engineer at KMIT Hyderabad. I build local-first RAG pipelines, Model Context Protocol (MCP) tool servers, and deterministic backend architectures where models handle only reasoning and every claim stays traceable."`
   - Issue: Slightly wordy (`"deterministic backend architectures where models handle only reasoning"`). Can be sharper and more natural.

### B. Section Headers & Subtitles
1. `src/features/architecture/ArchitectureWorkbench.jsx:44`:
   - Current: `"Execution Paths & Defensible Trade-offs"`
   - Issue: `"Defensible Trade-offs"` sounds like interview prep jargon. `"Pipeline Paths & Design Trade-offs"` is cleaner and more natural.
2. `src/features/workflows/AutomationsAndTeam.jsx:21-22`:
   - Current: `"Production webhook pipelines across n8n, Make.com, and RPA alongside collaborative platforms where I owned the ML training or inference integration layer."`
   - Issue: `"Production webhook pipelines"` + `"collaborative platforms where I owned..."` is stiff. Simply say `"Webhook automations across n8n, Make.com, and RPA, plus team projects where I handled the ML layer."`
3. `src/features/background/BackgroundAndContact.jsx:243`:
   - Current: `"Shipped Cadence & Direct Links"`
   - Issue: `"Shipped Cadence"` is slightly unnatural phrasing; `"Activity & Contact"` or `"Commit Activity & Contact"` is clearer.

### C. Project Descriptions (`src/data/projects.jsx` & `src/data/sections.jsx`)
1. **Wall-of-text density in `PROJECTS` (`src/data/projects.jsx:84-92`, `114-121`, `142-149`, `170-177`, `199-206`, `227-234`):**
   - Each featured project has two dense, parenthetical-heavy paragraphs crammed with every flag, version, and dependency name. That reads like an LLM summary of a README rather than a human engineer explaining what the system does and why it's built that way.
   - Fix: Keep every verified fact, test count, and key tech, but tighten sentences so each project has:
     1) **What it does & how the pipeline works** (clear, scannable, 2 sentences).
     2) **Engineering & verification details** (concrete runtime, security, and test facts without paren-stacking).
2. **`src/data/sections.jsx:43-44` (`CrimeSleuth`):**
   - Current: `"The interesting engineering is the ML layer."` and `"My scope: trained the model, not just wired it — ..."`
   - Issue: `"not just wired it"` / `"not training"` (in `SignatureSense` line 55) uses the classic AI `"X, not Y"` contrast cadence repeatedly (`"trained the model, not just wired it"`, `"inference integration, not training"`, `"Drafts only — never sends"`, `"not an ATS simulation"`, `"not a footnote"`, `"one agent, not a swarm"`).
   - Fix: Break up the repetitive `"X, not Y"` cadence with direct, matter-of-fact phrasing.
3. **`src/data/workbench.jsx`:**
   - Current: `"Trade-off I can defend: ..."` repeated across all 4 panes (`lines 29, 75, 119, 163`).
   - Issue: Repetitive template prefix. Replace with direct architectural titles (e.g. `"Why the router uses rules, not an LLM"`, `"Why one agent beat a multi-agent graph"`, `"Why scoring stays deterministic"`, `"Keeping the LLM out of the parse path"`).
   - Also tighten `LEVEL_LABELS` (`'Peak sprint'` → `'High'`) and `"shipping cadence"` → `"active days"`.

### D. Metadata (`index.html`, `llms.txt`)
- Align `index.html` meta descriptions and `llms.txt` with the tightened, grounded copy (preserving JSON-LD schema and all verification requirements in `tests/verify.js`).
