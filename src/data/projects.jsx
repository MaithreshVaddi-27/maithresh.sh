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
    body: 'Reproducible six-step Kaggle T4 notebook for F5-TTS voice cloning with four reference emotion samples (normal, sad, anger, surprise), pinned PyTorch and Transformers versions, and a Gradio UI.',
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
        A fluent answer with a fake citation is worse than no answer. TrustRAG routes queries
        deterministically, retrieves with <code>BGE-small</code> ONNX + BM25 (RRF fusion), then
        checks every atomic claim with an NLI verdict (<code>SUPPORTED</code> /{' '}
        <code>CONTRADICTED</code> / <code>NEUTRAL</code>) plus SHA-256 and temporal audits.
        Recovery is bounded — at most two LangGraph passes — then it returns{' '}
        <code>ABSTAIN</code>.
      </>
    ),
    highlight: (
      <>
        Runs by default on MLX, llama.cpp, or Ollama with embedded Qdrant, so no API key or data
        egress is required; MCP server, JWT revocation, SSRF-pinned fetching, and Prometheus{' '}
        <code>/api/v1/metrics</code> come standard. On a frozen 25-query evaluation (single run), the
        full pipeline reached <b>0.92 supported-claim coverage vs 0.68 without recovery</b>.
        Backed by <b>827 tests</b> across pytest, Vitest, Playwright, and k6.
      </>
    ),
    metrics: [
      ['8 stages', 'route → answer or abstain'],
      ['827 tests', '71 pytest modules + E2E · k6'],
      ['0.92 coverage', 'frozen 25-query eval · full pipeline'],
    ],
    stack: [
      'FastAPI · Python',
      'LangGraph · LangChain',
      'React · Vite · TanStack Query',
      'Qdrant · MongoDB · ONNX',
      'MCP JSON-RPC · pytest · k6',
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
    tag: 'solo · MCP · CLI agents',
    title: 'MCP Agents Suite — SkillMap & SalaryInsights',
    icon: mark('mcp-suite'),
    href: 'https://github.com/MaithreshVaddi-27/MCP_SkillMap_Agent',
    desc: (
      <>
        Four small CLI agents on LangChain, LangGraph checkpointing, and Composio MCP —{' '}
        <a href="https://github.com/MaithreshVaddi-27/MCP_SkillMap_Agent" target="_blank" rel="noopener noreferrer">SkillMap</a>{' '}
        researches skill demand and live listings,{' '}
        <a href="https://github.com/MaithreshVaddi-27/MCP_SalaryInsights_Agent" target="_blank" rel="noopener noreferrer">SalaryInsights</a>{' '}
        pulls pay data from public boards,{' '}
        <a href="https://github.com/MaithreshVaddi-27/MCP_CourseFinder_Agent" target="_blank" rel="noopener noreferrer">CourseFinder</a>{' '}
        finds learning material, and the{' '}
        <a href="https://github.com/MaithreshVaddi-27/MCP_Email_Inbox_Summarizer" target="_blank" rel="noopener noreferrer">Email Inbox Summarizer</a>{' '}
        triages Gmail into drafts. It never sends.
      </>
    ),
    highlight: (
      <>
        Documents concrete runtime boundaries in each repo: in-process thread memory, tool-skip
        fallbacks on general salary queries, and pinned MCP dependencies after a breaking
        adapter mismatch.
      </>
    ),
    metrics: [
      ['4 CLI agents', 'skills · salary · courses · mail'],
      ['drafts only', '5 Gmail tools, never sends'],
      ['pinned MCP deps', 'Firecrawl · JSearch · Tavily'],
    ],
    stack: [
      'LangChain · LangGraph',
      'Composio MCP',
      'Gemini',
      'Tavily · JSearch · Firecrawl',
    ],
  },
]
