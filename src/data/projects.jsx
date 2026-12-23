// Project marks are imported so Vite rebases them for both / and /maithresh.sh/.
const projectIcons = import.meta.glob('../../assets/project-icons/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})
const mark = (name) => projectIcons[`../../assets/project-icons/${name}.svg`]

export const MORE_PROJECTS = [
  {
    tag: 'solo · MCP · CLI agents',
    title: 'MCP Agents Suite — SkillMap, SalaryInsights & more',
    icon: mark('mcp-suite'),
    href: 'https://github.com/MaithreshVaddi-27/MCP_SkillMap_Agent',
    body: 'Four multi-turn CLI agents on LangChain, LangGraph checkpointing, and Composio MCP: SkillMap (Tavily + JSearch), SalaryInsights (Firecrawl), CourseFinder (Tavily + YouTube), and a draft-only Gmail inbox summarizer. Each repo documents its runtime boundaries and pinned MCP dependencies.',
    stack: ['LangChain · LangGraph', 'Composio MCP', 'Gemini', 'Tavily · JSearch · Firecrawl'],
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
    body: 'Reproducible six-step Kaggle T4 notebook for F5-TTS voice cloning with four reference emotion samples (normal, sad, anger, surprise), pinned PyTorch and Transformers versions, and a Gradio UI.',
    stack: ['F5-TTS', 'Kaggle', 'PyTorch', 'Gradio'],
  },
]

export const PROJECTS = [
  {
    tag: 'solo · verification · local-first',
    title: 'CiteLatch — Claim-Level Verification & Selective Abstention',
    icon: mark('citelatch'),
    href: 'https://github.com/MaithreshVaddi-27/Citelatch/tree/feature/citelatch-rebrand',
    desc: (
      <>
        A fluent answer can still misrepresent its sources. CiteLatch routes the query, retrieves
        with <code>BGE-small</code> ONNX + BM25 (fused with reciprocal rank), breaks the answer
        into atomic claims, and checks each one against the evidence —{' '}
        <code>SUPPORTED</code> / <code>CONTRADICTED</code> / <code>NEUTRAL</code> — with SHA-256
        and temporal audits on top. If the support isn’t there, it gets two chances to fix it,
        then abstains instead of guessing.
      </>
    ),
    highlight: (
      <>
        It runs locally by default — MLX, llama.cpp, or Ollama, with embedded Qdrant — so
        there’s no API key to manage and your documents don’t leave the machine. Gemini and web
        search are there if you want them. On the frozen 27-query baseline from December 23,
        2026, retrieval reached Recall@8 0.9583, and Ollama’s <code>granite4.2:3b</code> matched{' '}
        <b>22/27</b> of the expected answer-or-abstain outcomes (0.7632 citation correctness),
        ahead of MLX’s Llama-3.2-3B at 17/27. Behind it: <b>1,176 passing backend tests</b>{' '}
        (84.06% coverage) and 134 frontend tests.
      </>
    ),
    metrics: [
      ['8 stages', 'answer or abstain'],
      ['1,176 tests', 'backend · 134 frontend · 84.06% coverage'],
      ['22/27 outcomes', 'frozen 27-query · granite4.2:3b'],
    ],
    stack: [
      'FastAPI · Python 3.11–3.12',
      'LangGraph · LangChain',
      'React 18 · Vite · TanStack Query',
      'Qdrant · MongoDB · ONNX BGE-small',
      'MCP · pytest · Vitest · k6',
    ],
  },
  {
    tag: 'solo · job intelligence · deterministic',
    title: 'CareerOS-Pro — Deterministic Job Intelligence',
    icon: mark('careeros-pro'),
    href: 'https://github.com/MaithreshVaddi-27/CareerOS-Pro',
    desc: (
      <>
        The same role appears on six boards under different titles and dates. CareerOS-Pro
        aggregates five job APIs (JSearch, Adzuna, Remotive, RemoteOK, Arbeitnow) plus employer
        career pages, then normalizes, deduplicates (exact{' '}
        <code>url_hash</code>, then <code>content_hash</code>), and filters — all in pure Python,
        with missing fields kept as <code>unknown</code> instead of guessed.
      </>
    ),
    highlight: (
      <>
        Eligibility stays hard rules in code; the LLM never overrides them. Only rule-approved
        matches reach a LangGraph workflow with a <code>human_review</code> interrupt, where
        Gemini explains the match quoting the posting on <code>/jobs/match</code>. FastAPI,
        SQLAlchemy, MySQL, Qdrant — <b>261 collected pytest cases</b> across 17 suites.
      </>
    ),
    metrics: [
      ['6 sources', '5 job APIs + live URL scraper'],
      ['261 cases', '17 pytest suites · ruff CI'],
      ['0 LLM parse', 'hard rules stay pure Python'],
    ],
    stack: [
      'FastAPI · Python · SQLAlchemy',
      'React · Vite · Framer Motion',
      'MySQL · Qdrant',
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
        Answers questions from PDFs offline — Ollama, llama.cpp, MLX, or optional Gemini — and
        names the exact pages behind every reply. Local bge-large embeddings with MMR retrieval
        over ChromaDB; content-hash IDs skip re-embedding across restarts, and PDF text is
        treated as untrusted evidence, never as instructions.
      </>
    ),
    highlight: (
      <>
        An earlier planner/retriever/synthesizer graph was collapsed into one agent with dynamic
        tool routing: coordination was costing more than it added. One retrieval pass feeds both
        the answer and the Sources panel, so you check the same evidence the model used. An
        answer shipping without citations gets re-run. <b>102 unit tests</b>, DeepEval checks.
      </>
    ),
    metrics: [
      ['1 retrieval pass', 'answer + page citations'],
      ['repair pass', 'uncited answers re-run before shipping'],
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
        Most resume tools will invent experience to please you. Resume Crew scores a resume
        against the job description with deterministic keyword coverage first, then lets CrewAI
        explain gaps — editing only what the resume and posting actually evidence. Nine
        artifacts per run, including PDF/DOCX reports and <code>run_meta.json</code>.
      </>
    ),
    highlight: (
      <>
        Runs locally on MLX-LM (Apple Silicon) or Ollama with CrewAI telemetry disabled, because
        resumes are PII. Overlap scores are labelled whole-term signals, not ATS simulation.{' '}
        <b>52 pytest functions</b> across 8 modules, Docker Compose, and a{' '}
        <code>--check-hardware</code> preflight.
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
    tag: 'solo · agent skills · Python',
    title: 'Open Skillbook — Agent Skills with Auditors',
    icon: mark('open-skillbook'),
    href: 'https://github.com/MaithreshVaddi-27/open-skillbook',
    desc: (
      <>
        Coding agents guess instead of checking. Open Skillbook is 52 portable skills
        (<code>agentskills.io</code>) where every rule ships with a zero-dependency Python
        auditor — WCAG contrast, SQL migration locks, auth boundaries, E2E flakes. The skill
        tells the agent what to do; the auditor proves it did.
      </>
    ),
    highlight: (
      <>
        Listed on <code>skills.sh</code> and validated in CI across Ubuntu, macOS, and Windows:
        every skill spec, 52 golden cases, a full repo self-audit, and <b>86 unit checks</b> on
        each change. Python standard library only, so any agent harness can run the auditors
        without installing anything.
      </>
    ),
    metrics: [
      ['52 skills', 'spec + Python auditor each'],
      ['86 checks', 'CI · Ubuntu / macOS / Windows'],
      ['0 dependencies', 'stdlib only · skills.sh listed'],
    ],
    stack: ['Python', 'Agent Skills', 'GitHub Actions', 'Claude Code · Codex · Cursor'],
  },
]
