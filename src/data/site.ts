// All site content lives here. Edit this file to update the page.

export const contact = {
  name: "Mahmoud Gado",
  role: "Applied AI Engineer",
  email: "mahmoud.salama.gado@gmail.com",
  phone: "+20 127 686 6634",
  phoneHref: "tel:+201276866634",
  whatsapp: "https://wa.me/201276866634",
  location: "Cairo, Egypt. Open to remote.",
  cv: "/Mahmoud-Gado-CV.pdf",
  github: "https://github.com/MahmouddGado",
  githubLab: "https://github.com/MahmouddSalama",
  linkedin: "https://www.linkedin.com/in/mahmoud-salama-aa9627218/",
  kaggle: "https://www.kaggle.com/mahmoudsalamagado",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Plan", href: "#plan" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Lab", href: "#lab" },
  { label: "Open source", href: "#open-source" },
];

export type Step = { icon: string; title: string; text: string; llm: boolean };

export const pipeline: Step[] = [
  { icon: "mail", title: "Read", text: "Incoming mail from the operations team", llm: false },
  { icon: "tags", title: "Classify", text: "One of 26 request types", llm: true },
  { icon: "braces", title: "Extract", text: "Structured data from free text", llm: true },
  { icon: "shield-check", title: "Approve", text: "Required approvals checked", llm: false },
  { icon: "plug", title: "Execute", text: "One fixed function per request", llm: false },
  { icon: "check-check", title: "Verify", text: "Result confirmed in the system", llm: false },
  { icon: "send", title: "Reply", text: "Answer written to the sender", llm: true },
];

export const stats = [
  { value: 26, suffix: "", label: "request types mapped and automated for one operations agent" },
  { value: 42, suffix: "K", label: "payment machines tracked in a system I built alone" },
  { value: 4, suffix: "+ yrs", label: "shipping AI and Flutter work for remote clients" },
  { value: 170, suffix: "+", label: "repositories across two GitHub accounts and one org" },
];

export const ticker = ["LLM agents", "RAG", "Evaluation", "NLP", "Computer vision", "OCR", "Automation"];

export type Project = {
  title: string;
  kind: string;
  icon: string;
  text: string;
  stack: string[];
  facts?: [string, string][];
  size?: "big";
  accent?: boolean;
};

export const projects: Project[] = [
  {
    title: "OMS Mail Agent",
    kind: "AI agent  ·  Damen E-Payment",
    icon: "bot",
    size: "big",
    text: "An LLM agent that handles the operations team's requests to the operations management system. It reads each mail, classifies it, extracts the data, checks approvals, calls the system APIs, verifies the result and replies. The LLM only classifies, extracts and writes. Every action that changes a system runs as fixed, deterministic code.",
    facts: [
      ["26", "request types documented"],
      ["22", "built end to end"],
      ["2", "channels: mail and WhatsApp"],
    ],
    stack: ["Next.js", "TypeScript", "LLM API", "REST integration", "Docker"],
  },
  {
    title: "Machine Custody System",
    kind: "Web system  ·  Sole developer",
    icon: "hard-drive",
    accent: true,
    text: "Replaced the Google Sheets that tracked every payment machine: where it is, who holds it and its status. Roles, a non-editable history of every change, streaming Excel import and export, Arabic right-to-left interface.",
    facts: [
      ["42K", "machines"],
      ["36", "holders"],
    ],
    stack: ["Next.js 16", "PostgreSQL", "Playwright"],
  },
  {
    title: "Skyte",
    kind: "Flutter  ·  Saudi Arabia",
    icon: "smartphone",
    text: "A platform to browse, buy and activate SIM cards and eSIMs from Saudi operators. I built the eSIM store and provisioning flow, checkout, OTP sign-up, notifications and the iOS and Android release setup.",
    stack: ["Flutter", "Supabase", "Moyasar", "Paymob"],
  },
  {
    title: "Monthly Closing",
    kind: "Fintech automation",
    icon: "calculator",
    text: "Automates the Financial Operations monthly closing sheet: sales, commission tiers, biller rebates and net revenue per aggregator and service, with a check report that explains every difference.",
    stack: ["Python", "Excel pipelines", "CI/CD"],
  },
  {
    title: "AML Sanctions Screening",
    kind: "Compliance  ·  Full stack",
    icon: "scan-search",
    text: "Screens people and entities against a production banking database and locally managed sanctions lists at the same time, with AI-powered OCR and a full audit log.",
    stack: ["FastAPI", "React 19", "Oracle", "OCR"],
  },
  {
    title: "Outlook AI Assistant",
    kind: "LLM app  ·  Microsoft Graph",
    icon: "inbox",
    text: "Sign in with Microsoft, open a thread and get a summary, action items and a recommended reply. Refine it by chat. Nothing is sent without an explicit click.",
    stack: ["Next.js", "Entra ID", "Graph API"],
  },
  {
    title: "Gado Ride",
    kind: "Product  ·  In progress",
    icon: "bus",
    text: "A shared commuter bus platform from villages to Cairo. Passengers book a seat, pay by transfer or wallet and follow the bus live. Drivers stream GPS every 5 seconds.",
    stack: ["Flutter", "Cubit", "Clean Architecture"],
  },
  {
    title: "Arabic & English Lip-Reading",
    kind: "Deep learning  ·  Graduation project",
    icon: "scan-face",
    text: "Predicts spoken text from silent video by analysing lip movement in two languages, trained with CNN-RNN models for accessibility use cases.",
    stack: ["Python", "CNN-RNN", "Computer vision"],
  },
];

export const moreWork = [
  {
    name: "Late Loan Collection",
    text: "Field app for loan officers with visit logging, photo evidence, a team-leader dashboard and live chat",
    stack: "Flutter · FastAPI",
  },
  {
    name: "SANS Support Assistant",
    text: "RAG knowledge assistant that answers HR and policy questions from internal documents",
    stack: "RAG · Gemini",
  },
  {
    name: "Recruitment Screening Agent",
    text: "Screens candidates over WhatsApp with an operator portal",
    stack: "AI agent · WhatsApp",
  },
  {
    name: "Legal Management System",
    text: "Cases, late loans, court sessions and staff tasks for a banking legal department",
    stack: "FastAPI · React",
  },
  {
    name: "UPS Shutdown Agent",
    text: "Watches a UPS over SNMP and safely shuts down hosts and VMs on power failure",
    stack: "TypeScript · Windows service",
  },
  {
    name: "Telegram Log Gateway",
    text: "Takes log events from backend services and delivers them to Telegram without blocking the caller",
    stack: "Python",
  },
];

export const agentRun = [
  { icon: "mail", label: "Request received", kind: "" },
  { icon: "tags", label: "Classified", kind: "LLM" },
  { icon: "shield-check", label: "Approvals checked", kind: "CODE" },
  { icon: "plug", label: "System updated", kind: "CODE" },
  { icon: "send", label: "Reply sent", kind: "LLM" },
];

export const services = {
  agents: {
    title: "AI agents and workflow automation",
    text: "Agents that read mail, documents and chats, then act on your systems through APIs, with approvals and an audit trail built in.",
    tags: ["LLM agents", "Tool calling", "Approvals", "Audit trail"],
  },
  rag: {
    title: "RAG and LLM applications",
    text: "Knowledge assistants that answer from your own documents, with evaluation so you know how accurate they are.",
    flow: [
      { icon: "file-text", label: "Your documents" },
      { icon: "search", label: "Retrieval" },
      { icon: "sparkles", label: "Answer with sources" },
    ],
  },
  cards: [
    {
      n: "03",
      icon: "brain-circuit",
      title: "Machine learning models and APIs",
      text: "Classification, prediction, NLP and computer vision models trained on your data, served behind a REST API.",
      tags: ["NLP", "Vision", "OCR", "REST API"],
    },
    {
      n: "04",
      icon: "smartphone",
      title: "Flutter mobile apps",
      text: "iOS and Android from one codebase, with payments, push notifications, and Arabic and English.",
      tags: ["iOS", "Android", "Payments", "AR / EN"],
    },
    {
      n: "05",
      icon: "layout-dashboard",
      title: "Full-stack web systems",
      text: "Internal tools and dashboards with roles, change history, Excel import and export, and right-to-left interfaces.",
      tags: ["Roles", "History", "Excel", "RTL"],
    },
  ],
  deploy: {
    title: "Integration and deployment",
    text: "Into the databases, APIs and sign-in you already have, all the way to production.",
    stages: ["Your APIs", "Entra ID SSO", "Docker", "CI/CD", "Tests", "UAT", "Production"],
  },
};

export const processSteps = [
  { n: "01", title: "Discover", text: "I sit with the people who do the work and write down the real workflow, down to the API calls." },
  { n: "02", title: "Prove", text: "A proof of concept on your own data, so you can judge it before you commit." },
  { n: "03", title: "Ship", text: "Tests, CI/CD and Docker. UAT first, then production, behind your company sign-in." },
  { n: "04", title: "Support", text: "I watch output quality in production and keep improving accuracy." },
];

export const roles = [
  {
    when: "2026 to now",
    title: "Applied AI Engineer",
    org: "Damen E-Payment  ·  Giza, Egypt",
    text: "Design, build and deploy production AI applications and LLM agents that automate business processes. I own deployment on UAT and production, including SSO with Microsoft Entra ID, and work directly with the teams who use the tools.",
  },
  {
    when: "2022 to now",
    title: "Freelance AI and Flutter Engineer",
    org: "Self-employed  ·  Remote",
    text: "Scoped and delivered custom AI solutions for remote clients across industries: agents, NLP and computer vision pipelines behind REST APIs, and cross-platform Flutter apps on Firebase, Supabase and FastAPI.",
  },
  {
    when: "2023",
    title: "B.Sc. in Computer Science",
    org: "Ain Shams University  ·  Cairo",
    text: "Graduation project: a deep learning system that reads lips in Arabic and English.",
  },
];

export const toolbox = [
  { group: "LLMs and agents", items: ["RAG", "Agentic workflows", "Prompt engineering", "LLM evaluation", "Ollama", "Gemini", "Claude"] },
  { group: "AI and ML", items: ["Deep learning", "NLP", "Computer vision", "OCR", "TensorFlow", "scikit-learn"] },
  { group: "Build", items: ["Python", "FastAPI", "TypeScript", "Next.js", "React", "Flutter", "Dart", "Tailwind CSS"] },
  { group: "Ship", items: ["Docker", "GitHub Actions", "Linux", "Entra ID SSO", "PostgreSQL", "Supabase"] },
];

export const certifications = [
  "Deep Learning Specialization, DeepLearning.AI",
  "Natural Language Processing Specialization, DeepLearning.AI",
  "TensorFlow Developer Professional Certificate",
  "AI Agents, Chatbots and RAG with Ollama and Local LLMs",
  "FastAPI: The Complete Course",
];

const lab = (repo: string) => `https://github.com/MahmouddSalama/${repo}`;

// Items without a repo are private, so they are listed without a link.
export const labColumns: { title: string; items: { label: string; href?: string }[] }[] = [
  {
    title: "Computer vision",
    items: [
      { label: "Arabic and English lip-reading", href: lab("Arabic-English-Lip-Reading") },
      { label: "Arabic sign language detection", href: lab("-Arabic-Sign_Language_Detection-") },
      { label: "License plate recognition API", href: lab("license_plate_api") },
      { label: "Brain tumor detection", href: lab("Brain-tumor-detection") },
      { label: "Crowd detection", href: lab("crowd_detection") },
      { label: "Virtual try-on for 3D body mesh", href: lab("-Virtual-Try-On-Integration-for-3D-Body-Mesh") },
    ],
  },
  {
    title: "NLP and chatbots",
    items: [
      { label: "Trip designer chatbot", href: lab("Trip-Designer-Chatbot") },
      { label: "Arabic conversation chatbot", href: lab("Ai-Arabic-Conversation-chatBot") },
      { label: "Multi-language translator", href: lab("translator_model_multi_lang") },
      { label: "Sentiment analysis", href: lab("Sentiment_Analysis") },
      { label: "Sentence similarity", href: lab("Sentance-to-Sentance-Similarity--NLP-") },
      { label: "Arabic sentence classification", href: lab("arabic-sentance-classification") },
    ],
  },
  {
    title: "Healthcare ML",
    items: [
      { label: "Heart disease prediction", href: lab("Heart-Disease-Prediction") },
      { label: "Skin disease classification", href: lab("skin-disease-4") },
      { label: "Diabetes prediction", href: lab("diabities-prediction") },
      { label: "Depression detection", href: lab("depression-detection-model") },
      { label: "Symptoms and allergies", href: lab("Symptoms-and-allergies") },
      { label: "Breast cancer expert system", href: lab("breast-cancer-expert-system") },
    ],
  },
  {
    title: "Security and fraud",
    items: [
      { label: "Cyber attack detection", href: lab("Detecting-Cyber-Attacks-Using-Machine-Learning") },
      { label: "Malicious URL classification", href: lab("url-classification") },
      { label: "GPS spoofing detection" },
      { label: "Fraud transactions", href: lab("ffraud-transactions") },
      { label: "Ensemble study on NSL-KDD", href: lab("comparitive-study-of-ensemble-models-on-nsl-kdd") },
    ],
  },
  {
    title: "Prediction and recommenders",
    items: [
      { label: "Predictive maintenance", href: lab("Predictive_Maintenance") },
      { label: "Traffic congestion prediction" },
      { label: "Airline ticket prices", href: lab("Predict-Price-of-Airline-Tickets") },
      { label: "Startup success", href: lab("Startup_Success_Prediction") },
      { label: "Movie recommendations", href: lab("movie-recommendaton-system") },
      { label: "Water quality model and API", href: lab("water-quality-model") },
    ],
  },
  {
    title: "Flutter apps",
    items: [
      { label: "Rafiqi ride platform", href: lab("rafiqi") },
      { label: "Bus tracker", href: lab("Bus_tracker_application") },
      { label: "Pet Connect with AI", href: lab("pet_connect_with_ai_flutter_application") },
      { label: "Health and fitness tracker", href: lab("health_and_fitness_tracker") },
      { label: "Elderly assistant", href: lab("elderly_assistant-app") },
      { label: "Child protection app", href: lab("child-protection-flutter-app") },
    ],
  },
];

export const openSource = [
  {
    name: "ai-reviewer",
    href: "https://github.com/MahmouddGado/ai-reviewer",
    text: "An AI code reviewer packaged as a GitHub Action. Reviews every pull request, re-reviews each new commit and posts one-click committable suggestions.",
    stack: "TypeScript",
  },
  {
    name: "gado-skills",
    href: "https://github.com/MahmouddGado/gado-skills",
    text: "Agent skills for professional Flutter projects: Cubit, Clean Architecture, Firebase wiring and clean pull requests. Works with Claude Code.",
    stack: "Agent skills",
  },
  {
    name: "connect-firebase-skill",
    href: "https://github.com/MahmouddGado/connect-firebase-skill",
    text: "A Claude Code skill that wires a Flutter module to Firebase Auth and Firestore: models, services, state, screens and validation.",
    stack: "Agent skills",
  },
];

export const needOptions = ["AI agent", "RAG assistant", "ML model", "Mobile app", "Web system", "Something else"];

// Why one engineer: the usual chain of vendors, and the same path with one owner.
export const vendorChain = [
  { who: "AI consultant", does: "builds a demo on sample data", gap: "Handoff. The workflow details are lost." },
  { who: "Software agency", does: "builds the app around it", gap: "Handoff. A new contract and a new brief." },
  { who: "Integrator", does: "connects your APIs and sign-in", gap: "Handoff. Nobody owns accuracy." },
  { who: "DevOps team", does: "deploys code they did not write", gap: "" },
];

export const ownerLayers = [
  { icon: "search", title: "Discover", text: "I sit with the people doing the work and map the real workflow, down to the API calls." },
  { icon: "bot", title: "Model and agent", text: "LLM agents, RAG, OCR and ML models, proven on your own data." },
  { icon: "smartphone", title: "Web and mobile app", text: "Next.js dashboards and Flutter apps for iOS and Android, in Arabic and English." },
  { icon: "plug", title: "Integration", text: "Your databases, your APIs and your company sign-in with Entra ID." },
  { icon: "rocket", title: "Deploy and support", text: "Tests, CI/CD and Docker. UAT, then production. I keep watching accuracy." },
];

// Planner: pick the closest problem, see the system and the shipped project that proves it.
export type PlanLayer = { kind: "LLM" | "CODE" | "APP"; text: string };
export type Plan = {
  id: string;
  icon: string;
  label: string;
  today: string;
  build: string;
  layers: PlanLayer[];
  proof: string;
  proofText: string;
  stack: string[];
  need: string;
};

export const plans: Plan[] = [
  {
    id: "inbox",
    icon: "mail",
    label: "Requests by mail and WhatsApp",
    today: "People read every message, decide what it is and key it into a system by hand.",
    build: "An agent that reads, classifies, checks approvals, acts through your APIs and replies.",
    layers: [
      { kind: "LLM", text: "Classify the request and extract the data" },
      { kind: "CODE", text: "One fixed, tested function per request type" },
      { kind: "APP", text: "Operator view with approvals and an audit trail" },
    ],
    proof: "OMS Mail Agent",
    proofText: "26 request types documented and 22 built end to end at Damen E-Payment, over mail and WhatsApp.",
    stack: ["Next.js", "TypeScript", "LLM API", "REST", "Docker"],
    need: "AI agent",
  },
  {
    id: "docs",
    icon: "file-text",
    label: "Answers buried in documents",
    today: "Staff ask HR and policy questions, and someone searches PDFs to answer them.",
    build: "A RAG assistant that answers from your own documents and shows its sources.",
    layers: [
      { kind: "LLM", text: "Retrieval and answers with sources" },
      { kind: "CODE", text: "Evaluation, so you know how accurate it is" },
      { kind: "APP", text: "Chat inside the tools your team already uses" },
    ],
    proof: "SANS Support Assistant",
    proofText: "A knowledge assistant that answers HR and policy questions from internal documents.",
    stack: ["RAG", "Gemini", "Evaluation"],
    need: "RAG assistant",
  },
  {
    id: "sheets",
    icon: "layout-dashboard",
    label: "Operations run on spreadsheets",
    today: "Critical records live in shared sheets with no roles, no history and manual closing.",
    build: "A web system with roles, a change history nobody can edit, and Excel import and export.",
    layers: [
      { kind: "APP", text: "Dashboards with an Arabic right-to-left interface" },
      { kind: "CODE", text: "Streaming Excel pipelines and check reports" },
      { kind: "CODE", text: "PostgreSQL, Playwright tests and CI/CD" },
    ],
    proof: "Machine Custody System",
    proofText: "42K payment machines and 36 holders moved off Google Sheets. Designed, built and deployed alone.",
    stack: ["Next.js 16", "PostgreSQL", "Playwright"],
    need: "Web system",
  },
  {
    id: "field",
    icon: "smartphone",
    label: "Teams working in the field",
    today: "Officers report visits by phone and chat, and managers cannot see what happened.",
    build: "A mobile app for iOS and Android with a live dashboard for team leaders.",
    layers: [
      { kind: "APP", text: "Flutter app with visit logging and photo evidence" },
      { kind: "CODE", text: "FastAPI backend with live chat" },
      { kind: "APP", text: "Team-leader dashboard" },
    ],
    proof: "Late Loan Collection",
    proofText: "A field app for loan officers with visit logging, photo evidence, a team-leader dashboard and live chat.",
    stack: ["Flutter", "FastAPI"],
    need: "Mobile app",
  },
  {
    id: "checks",
    icon: "scan-search",
    label: "Compliance checks by hand",
    today: "Staff look up people and companies across several lists, one at a time.",
    build: "One screening tool that checks your database and the sanctions lists together.",
    layers: [
      { kind: "LLM", text: "AI-powered OCR on documents" },
      { kind: "CODE", text: "Database and local lists screened at the same time" },
      { kind: "APP", text: "A full audit log of every search" },
    ],
    proof: "AML Sanctions Screening",
    proofText: "Screens people and entities against a production banking database and locally managed sanctions lists.",
    stack: ["FastAPI", "React 19", "Oracle", "OCR"],
    need: "Web system",
  },
];
