// Project marks are imported so Vite rebases them for both / and /maithresh.sh/.
const projectIcons = import.meta.glob('../../assets/project-icons/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})
const mark = (name) => projectIcons[`../../assets/project-icons/${name}.svg`]

export const MORE_PROJECTS = [
  {
    tag: 'solo · agent skills · Python',
    title: 'Open Skillbook',
    icon: mark('mcp-suite'),
    href: 'https://github.com/MaithreshVaddi-27/open-skillbook',
    body: 'Portable software engineering skills for coding agents (agentskills.io), paired with zero-dependency Python auditors for WCAG contrast, SQL migration locks, auth boundaries, and E2E flakes. Validated across 52 skills and 86 unit checks.',
    stack: ['Python', 'Agent Skills', 'GitHub Actions'],
  },
  {
    tag: 'solo · Retell AI · voice agent',
    title: 'Home Credit LAP Voice Agent',
    icon: mark('home-credit-lap-voice-agent'),
    href: 'https://github.com/MaithreshVaddi-27/home-credit-lap-voice-agent',
    body: 'Bilingual Hindi/English Retell AI phone agent that screens pre-approved LAP offers up to ₹75 lakh across a 7-item checklist and 4 hard stops, with 7 documented test scenarios and raw transcripts. Final credit decisions stay with humans.',
    stack: ['Retell AI', 'Prompt engineering', 'RAG context'],
  },
  {
    tag: 'solo · CrewAI · Pygame WASM',
    title: 'AI Game Development Crew',
    icon: mark('ai-game-dev-crew'),
    href: 'https://github.com/MaithreshVaddi-27/AI-Game-Dev-Crew',
    body: 'Game Designer → Senior Python Developer → QA Reviewer turns a one-line idea into a playable 2D Pygame game, compiled to WebAssembly with pygbag (--ume_block 0 + template patch) and shared over ngrok. Auto-strips unterminated markdown code fences.',
    stack: ['CrewAI', 'Gemini', 'Pygame', 'pygbag', 'Serper'],
  },
  {
    tag: 'solo · Kaggle GPU · speech',
    title: 'F5-TTS Podcast Generator',
    icon: mark('f5-tts-podcast-generator'),
    href: 'https://github.com/MaithreshVaddi-27/F5-tts-podcast-generator',
    body: 'Reproducible six-step Kaggle T4 notebook for F5-TTS voice cloning with four reference emotion samples (normal, sad, anger, surprise), pinned PyTorch 2.4+cu121 / Transformers 4.44.2, and a Gradio UI.',
    stack: ['F5-TTS', 'Kaggle', 'PyTorch', 'Gradio'],
  },
]

export const PROJECTS = [
  {
    tag: 'solo · verification · local-first',
    title: 'TrustRAG — Local-First RAG Reliability Workbench',
    icon: mark('trustrag'),
    href: 'https://github.com/MaithreshVaddi-27/TrustRAG',
    desc: (
      <>
        An 8-stage verification pipeline that routes queries deterministically, retrieves with{' '}
        <code>BGE-small</code> ONNX + BM25 RRF fusion, decomposes drafts into atomic claims for
        NLI verdicts (<code>SUPPORTED</code> / <code>CONTRADICTED</code> / <code>NEUTRAL</code>),
        audits SHA-256 + temporal validity, and recovers via LangGraph (≤2 passes) or returns{' '}
        <code>ABSTAIN</code>.
      </>
    ),
    highlight: (
      <>
        Defaults to MLX, llama.cpp, or Ollama with embedded Qdrant, MongoDB 7, and RapidOCR (
        <code>models.yaml</code> v1.30), plus HS256 JWT + JTI revocation, SSRF DNS pinning, KB
        snapshots, MCP JSON-RPC 2.0, and Prometheus <code>/metrics</code>. Evaluated on{' '}
        <b>RAGTruth (19,999 test sentences, commit 3154353)</b> showing BGE max-cosine (
        <code>0.294</code> AUROC) and CE rerank (<code>0.291</code> AUROC) over-flag at{' '}
        <code>92%</code> without NLI; verified across <b>71 pytest modules (827 tests)</b>,
        Vitest, Playwright, and k6.
      </>
    ),
    metrics: [
      ['8 stages', 'route → answer or abstain'],
      ['827 tests', '71 pytest modules + E2E · k6'],
      ['19,999 sents', 'RAGTruth proxy eval · 0.294 AUROC'],
    ],
    stack: [
      'FastAPI · Python',
      'LangGraph · LangChain',
      'React · Vite · TanStack Query',
      'Qdrant · MongoDB · ONNX',
      'MCP JSON-RPC 2.0 · pytest · k6',
    ],
  },
  {
    tag: 'solo · open source · Rust + Bun',
    title: 'ApplyOS — Local-First Job Application Engine',
    icon: mark('applyos'),
    href: 'https://github.com/MaithreshVaddi-27/ApplyOS',
    desc: (
      <>
        Local-first job search and CV pipeline pairing runtime-neutral markdown specs with a
        5-crate Rust engine (<code>applyos-rs</code>: CLI, <code>ratatui</code> TUI, SQLite + FTS5,
        and <code>stdio</code> MCP server), a Bun TypeScript workspace, 13 portal CLIs, and 16
        providers (6 aggregators + 10 ATS adapters including Workday, Greenhouse, and Lever).
      </>
    ),
    highlight: (
      <>
        Scores jobs across <b>9 deterministic gates</b>, 4 dimensions, and 5 verdict bands,
        reporting <code>not evaluated</code> when evidence is missing. Compiles tailored LaTeX CVs
        verified for ATS text-layer parseability (<code>verify_pdf.py --check-ats</code>) across{' '}
        <b>669+ Python tests</b>, Rust/Bun parity suites, and 4 offline eval runners.
      </>
    ),
    metrics: [
      ['16 providers', '6 aggregators · 10 ATS engines'],
      ['9 gates', 'Rust + Bun parity · 5 bands'],
      ['669+ tests', '4 eval suites + ATS PDF check'],
    ],
    stack: [
      'Rust (applyos-rs · ratatui · SQLite FTS5)',
      'Bun · TypeScript',
      'Python · LaTeX (lualatex)',
      'OpenCode · Claude Code · Codex',
      'Cross-OS CI (macOS / Linux / Win)',
    ],
  },
  {
    tag: 'solo · job intelligence · deterministic',
    title: 'CareerOS-Pro — Deterministic Job Intelligence',
    icon: mark('careeros-pro'),
    href: 'https://github.com/MaithreshVaddi-27/CareerOS-Pro',
    desc: (
      <>
        Self-hosted job platform aggregating six sources (5 job APIs + async career-page scraper).
        Normalization, <code>url_hash</code> + <code>content_hash</code> deduplication, eligibility
        filters, and hybrid keyword + semantic reranking run in pure Python — missing fields remain{' '}
        <code>unknown</code>.
      </>
    ),
    highlight: (
      <>
        A linear LangGraph 1.2 workflow (<code>backend/graph.py</code>) with a{' '}
        <code>human_review</code> interrupt passes only rule-approved matches to Gemini for
        evidence-quoted explanations on <code>/jobs/match</code>. Built with FastAPI 0.141,
        SQLAlchemy 2, MySQL 8, Qdrant 1.19, and <b>261 collected pytest cases</b> across 17 suites.
      </>
    ),
    metrics: [
      ['6 sources', '5 job APIs + live URL scraper'],
      ['261 cases', '17 pytest suites · ruff CI'],
      ['0 LLM parse', 'hard rules stay pure Python'],
    ],
    stack: [
      'FastAPI · Python · SQLAlchemy',
      'React 19 · Vite · Framer Motion',
      'MySQL 8 · Qdrant',
      'LangGraph · Gemini',
      'pytest · Ruff · oxlint',
    ],
  },
  {
    tag: 'solo · grounding · local inference',
    title: 'Agentic DocuChat — Local LLM RAG + MCP Tools',
    icon: mark('docuchat'),
    href: 'https://github.com/MaithreshVaddi-27/MCP_Agentic_DocuChat',
    desc: (
      <>
        Offline PDF Q&amp;A companion running on Ollama, llama.cpp, or MLX (with optional Gemini)
        that pins every reply to exact source pages. Content-hash ChromaDB IDs skip re-embedding
        across restarts, and PDF text is isolated as untrusted evidence.
      </>
    ),
    highlight: (
      <>
        Collapsed an earlier multi-agent graph into one agent with dynamic tool routing, cutting
        latency from <b>6.8 s to 1.9 s (−68% tokens)</b>. One retrieval pass feeds both generation
        and the Sources panel, backed by <b>102 unit tests</b> and DeepEval checks.
      </>
    ),
    metrics: [
      ['1 retrieval pass', 'answer + page citations'],
      ['−68% tokens', '6.8 s → 1.9 s single agent'],
      ['102 tests', 'Ollama · llama.cpp · MLX · Gemini'],
    ],
    stack: [
      'LangChain · LangGraph',
      'ChromaDB · SQLite',
      'Ollama · llama.cpp · MLX · Gemini',
      'Composio MCP · Tavily',
      'Gradio · DeepEval · unittest',
    ],
  },
  {
    tag: 'solo · evidence · match reports',
    title: 'Resume Crew — Evidence-Backed Match Reports',
    icon: mark('resume-crew'),
    href: 'https://github.com/MaithreshVaddi-27/Resume_Crew',
    desc: (
      <>
        Matches a resume (PDF, DOCX, TXT, MD) against a job description using deterministic keyword
        coverage plus CrewAI 1.15 analysis without fabricating skills. Exports nine structured
        artifacts per run, including PDF/DOCX reports, skills gaps, and <code>run_meta.json</code>.
      </>
    ),
    highlight: (
      <>
        Runs locally on MLX-LM (Apple Silicon) or Ollama with CrewAI telemetry disabled for PII
        privacy. Verified with <b>52 pytest functions</b> across 8 modules, Docker Compose, and{' '}
        <code>--check-hardware</code>; explicitly labels overlap scores as whole-term signals rather
        than ATS simulation.
      </>
    ),
    metrics: [
      ['9 artifacts', 'PDF · DOCX · MD per run'],
      ['52 tests', '8 pytest suites + coverage'],
      ['evidence-only', 'telemetry disabled by default'],
    ],
    stack: [
      'CrewAI · Python',
      'MLX-LM · Ollama · Gemini',
      'Gradio · CLI',
      'pypdf · python-docx · fpdf2',
      'Docker · pytest',
    ],
  },
  {
    tag: 'solo · MCP · CLI agents',
    title: 'MCP Agents Suite — SkillMap & SalaryInsights',
    icon: mark('mcp-suite'),
    href: 'https://github.com/MaithreshVaddi-27/MCP_SkillMap_Agent',
    desc: (
      <>
        Four multi-turn Python CLI agents built on LangChain, LangGraph checkpointing, and Composio
        MCP: SkillMap (Tavily + JSearch), SalaryInsights (Firecrawl across salary boards),
        CourseFinder (Tavily + YouTube), and Email Inbox Summarizer (draft-only Gmail triage).
      </>
    ),
    highlight: (
      <>
        Documents concrete runtime boundaries in each repo: in-process thread memory, tool-skip
        fallbacks on general salary queries, and pinning <code>mcp==1.29.0</code> against a
        breaking <code>langchain-mcp-adapters==0.3.1</code> mismatch.
      </>
    ),
    metrics: [
      ['4 CLI agents', 'skills · salary · courses · mail'],
      ['drafts only', '5 Gmail tools, never sends'],
      ['mcp 1.29.0', 'pinned · Firecrawl · JSearch'],
    ],
    stack: [
      'LangChain · LangGraph',
      'Composio MCP (mcp 1.29.0)',
      'Gemini',
      'Tavily · JSearch · Firecrawl',
    ],
  },
]
