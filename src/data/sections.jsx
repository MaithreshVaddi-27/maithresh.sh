export const AUTOMATIONS = [
  {
    status: 'live',
    live: true,
    title: 'AI Podcast Generator — PodEase Pro',
    href: 'https://podease-pro.lovable.app',
    body: 'Idea → finished audio file. A Lovable frontend hits a webhook into n8n, which routes the topic through Gemini for script generation, then Murf AI for text-to-speech, returning the audio in the webhook response. Live at podease-pro.lovable.app.',
    stack: ['n8n', 'Gemini API', 'Murf AI', 'Webhooks'],
    icon: 'mic',
  },
  {
    status: '10 workflows',
    title: 'n8n Workflow Suite',
    href: 'https://github.com/MaithreshVaddi-27/Ai-Workflow-Automations/tree/main/n8n',
    body: 'The n8n half of the suite: Internship Applier, LinkedIn Job Tracker, News Summarizer, a Telegram Shopping Assistant (Groq Whisper voice input + Redis per-chat memory), Weather Planner, a Learning Path agent that writes study blocks to Google Calendar, and Historical Content Publisher. Chosen over Make.com for branching, code nodes, and LLM agent control.',
    stack: ['n8n', 'Gemini', 'Groq', 'Redis', 'Webhooks'],
    icon: 'flow',
  },
  {
    status: '2 workflows',
    title: 'Make.com Automation Suite',
    href: 'https://github.com/MaithreshVaddi-27/Ai-Workflow-Automations/tree/main/make.com',
    body: 'A Google Sheets → Gemini pipeline fanning each article out to LinkedIn, Facebook, and Telegram via a Router module every 15 minutes — built as the Make.com counterpart to the n8n social flow for direct platform comparison — plus a Telegram-triggered AI resume evaluator.',
    stack: ['Make.com', 'Gemini', 'Sheets', 'Telegram'],
    icon: 'share',
  },
  {
    status: 'rpa',
    title: 'Automated Email Reminder Bot',
    href: 'https://github.com/MaithreshVaddi-27/Ai-Workflow-Automations/tree/main/automation-anywhere/email-notification-system',
    body: 'Reads row-by-row from Excel, applies date-diff rules to identify due reminders, sends emails, and writes status back inside a Try-Catch loop so malformed rows never halt the batch. Includes a PDF writeup and demo recording in the repo.',
    stack: ['Automation Anywhere', 'Excel', 'Email'],
    icon: 'mail',
  },
]

export const GROUP_PROJECTS = [
  {
    file: 'crimesleuth.sh',
    title: 'CrimeSleuth',
    href: 'https://github.com/MaithreshVaddi-27/CrimeSleuth',
    tag: 'team of 4 · forensic case management',
    body: 'Investigators open a case, upload evidence, and get computer-vision analysis plus an LLM chat surface over the case record.',
    scope: <><b>My scope:</b> trained a 14-class crime-scene classifier on Google Colab, exported it as <code>.pth</code>, and loaded it locally via PyTorch for Flask inference. Also wired YOLO object detection on evidence images and passed classification + detection results into Gemini prompts to generate investigation reports.</>,
    stack: ['React', 'Flask', 'MongoDB', 'YOLO', 'Gemini API'],
  },
  {
    file: 'signaturesense.sh',
    title: 'SignatureSense',
    href: 'https://github.com/MaithreshVaddi-27/SignatureSense',
    tag: 'team of 4 · signature verification',
    body: 'React + Vite, Node.js/Express, MongoDB, and a Flask ML inference service: upload a signature sample and get a verification verdict backed by a TensorFlow model.',
    scope: (
      <>
        <b>My scope:</b> owned the inference integration — loaded the pre-trained Keras/TensorFlow model (<code>.h5</code>) via <code>load_model()</code> in <code>model_predict.py</code>, handled image preprocessing, wrote integration tests, and fixed React/Vite frontend issues.
      </>
    ),
    stack: ['React · Vite', 'Node.js · Express', 'MongoDB', 'Flask · TensorFlow/Keras'],
  },
]

export const CERTS = [
  {
    file: 'nxtwave.sh',
    title: 'NxtWave — GenAI, LLM Apps, Automations & Full-Stack Foundations',
    body: 'Completed GenAI & LLM app development (RAG, LangChain agents, MCP across Cursor IDE, n8n, and AI agents, prompt engineering), workflow automations, Python, Advanced JavaScript, DSA, Bootstrap, and MySQL/SQLite (schema design, joins, BCNF normalization).',
    stack: ['GenAI / LLM Apps', 'MCP (Cursor · n8n · Agents)', 'Automations', 'Python', 'Advanced JS', 'DSA', 'MySQL / SQLite', 'Bootstrap'],
  },
]

export const WORKSHOPS = [
  {
    file: 'outskill.sh',
    title: 'Outskill AI Mastermind — Applied AI Builds',
    body: 'Custom GPTs, Claude Artifacts, AI image/video generation, and rapid prototype builds applied across early workflows.',
    stack: ['Custom GPTs', 'Claude Artifacts', 'Rapid prototyping'],
  },
  {
    file: 'ai-2.0-workshop.sh',
    title: 'AI 2.0 Mega Workshop (NxtWave) — Product & Prompting',
    body: 'Applied RACEF (Role-Action-Context-Example-Format) and Chain-of-Thought prompting to customer-driven MVP scoping, TAM/SAM/SOM sizing, user personas, branding, and rapid landing-page prototypes.',
    stack: ['RACEF / CoT', 'MVP Scoping', 'TAM / SAM / SOM', 'Personas'],
  },
  {
    file: 'studycomrade.sh',
    title: 'StudyComrade Workshop — Data Analytics',
    body: 'Exploratory data analysis (EDA) and visualization on an Amazon e-commerce dataset.',
    stack: ['Python', 'Pandas', 'Matplotlib'],
  },
  {
    file: 'figma-ola.sh',
    title: 'Figma UX Design Workshop (NxtWave) — Ola Case Study',
    body: 'Ran a Discover → Define → Design workflow across ride-booking apps (Uber, Rapido, Ola): problem framing, user journeys, information architecture, personas, and low-fi to high-fi Figma wireframes.',
    stack: ['Figma', 'Competitor Audit', 'User Journeys', 'Wireframing'],
  },
]

export const CONTACT_LINKS = [
  ['mailto:maithreshvaddi16@gmail.com?subject=Internship%20opportunity%20—%20via%20maithresh.pages.dev', 'mail', 'maithreshvaddi16@gmail.com'],
  ['https://www.linkedin.com/in/maithreshvaddi/', 'linkedin', 'LinkedIn'],
  ['https://github.com/MaithreshVaddi-27', 'github', 'GitHub'],
  ['https://leetcode.com/u/MaithreshV/', 'code', 'LeetCode'],
  ['https://www.hackerrank.com/profile/maithreshvaddi16', 'shield', 'HackerRank'],
]

