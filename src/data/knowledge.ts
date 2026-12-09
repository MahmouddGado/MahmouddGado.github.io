// What the chatbot knows. Every answer is taken from the CV and the project notes on this site.
// `strong` terms are specific to a topic; `weak` terms only help when a strong one also matches.

export type Entry = {
  id: string;
  strong: string[];
  weak?: string[];
  answer: string[];
  sources: string[];
  followUps?: string[];
};

export const greeting = [
  "Hi. I'm Mahmoud's assistant.",
  "Ask me about him, the systems he has built, or how he works with clients.",
];

export const starters = [
  "Who is Mahmoud?",
  "What has he shipped to production?",
  "How does the OMS Mail Agent work?",
  "Can he build this for my company?",
  "How do I contact him?",
];

export const unknown = [
  "I don't have that in my notes, so I won't guess.",
  "Mahmoud can answer it directly. Send him a short message and he will reply.",
];

export const knowledge: Entry[] = [
  {
    id: "who",
    strong: ["who is", "who are", "about mahmoud", "about him", "about gado", "introduce", "about mahmoud gado", "background", "summary", "bio"],
    weak: ["mahmoud", "gado", "he", "him"],
    answer: [
      "Mahmoud Gado is an Applied AI Engineer at Damen E-Payment in Giza, and has freelanced as an AI and Flutter engineer since 2022.",
      "He builds LLM agents, RAG pipelines and the web and mobile apps around them, and deploys them to production himself.",
      "He holds a B.Sc. in Computer Science from Ain Shams University, 2023.",
    ],
    sources: ["CV"],
    followUps: ["What has he shipped to production?", "Which stacks does he work in?"],
  },
  {
    id: "shipped",
    strong: ["shipped", "production", "built", "projects", "portfolio", "achievements", "delivered", "best work", "experience with real"],
    weak: ["what", "work", "systems", "has"],
    answer: [
      "At Damen E-Payment he built the OMS Mail Agent. It reads each operations request, classifies it into one of 26 request types, checks approvals, calls the system APIs and replies. 22 of those types run end to end.",
      "He is also the sole developer of the Machine Custody System, which tracks about 42,000 payment machines across 36 holders.",
      "Other work includes Skyte (eSIM activation in Saudi Arabia), a monthly financial closing tool, and an AML sanctions screening system.",
    ],
    sources: ["CV", "OMS Mail Agent", "Machine Custody System"],
    followUps: ["How does the OMS Mail Agent work?", "How does the Machine Custody System work?"],
  },
  {
    id: "oms",
    strong: ["oms", "mail agent", "operations agent", "email agent", "request types", "operations management"],
    weak: ["agent", "mail", "how", "work"],
    answer: [
      "The OMS Mail Agent handles the business operations team's requests to the operations management system.",
      "For each mail it reads the request, classifies it into one of 26 request types, extracts the data, checks the required approvals, calls the OMS APIs, verifies the result and replies to the sender.",
      "The LLM only classifies, extracts and writes replies. Approval checks and every system-changing call run as deterministic code, one fixed function per request type. 22 types are built end to end, with an operator console and a WhatsApp channel.",
    ],
    sources: ["CV", "OMS Mail Agent"],
    followUps: ["Why keep the LLM away from the actions?", "What is it built with?"],
  },
  {
    id: "oms-design",
    strong: ["deterministic", "why keep the llm", "hallucinat", "safe", "trust the llm", "guardrail", "reliab"],
    weak: ["llm", "actions", "why", "code"],
    answer: [
      "Because an LLM can be wrong, and a wrong action on a payment system is expensive.",
      "In his agents the LLM does the language work: classifying, extracting and writing. Anything that checks an approval or changes a system is ordinary code with one fixed function per request type, so it behaves the same way every time and can be tested.",
      "He also tests and monitors LLM output quality in production to keep accuracy up.",
    ],
    sources: ["CV", "OMS Mail Agent"],
  },
  {
    id: "oms-stack",
    strong: ["what is it built with", "oms stack", "built with"],
    weak: ["stack", "technology", "tech"],
    answer: [
      "The OMS Mail Agent is built with Next.js and TypeScript, an LLM API, REST integration with the OMS, and Docker.",
      "The Machine Custody System uses Next.js 16, React 19, TypeScript and PostgreSQL, with Vitest and Playwright tests and a GitHub Actions pipeline that deploys Docker images to UAT and production.",
    ],
    sources: ["CV"],
  },
  {
    id: "custody",
    strong: ["custody", "machine custody", "payment machines", "42", "42000", "42k", "pos machines", "sales operations", "holders"],
    weak: ["machine", "machines", "system", "how"],
    answer: [
      "It replaced the Google Sheets that Sales Operations used to track about 42,000 payment machines across 36 holders: branches, departments and outside companies.",
      "Each machine has a holder and a status. Permission-based roles control who can change what, and every change is kept in a history that cannot be edited. It also has bulk status changes, streaming Excel import and export, and a scheduled read-only sync of sales reps and merchants.",
      "It is built with Next.js, TypeScript and PostgreSQL, with an Arabic right-to-left interface. Mahmoud is the sole developer.",
    ],
    sources: ["CV", "Machine Custody System"],
    followUps: ["How is it deployed?", "What else has he built?"],
  },
  {
    id: "deploy",
    strong: ["deploy", "deployment", "ci/cd", "cicd", "docker", "uat", "sso", "entra", "azure ad", "devops", "pipeline", "hosting"],
    weak: ["production", "how", "server"],
    answer: [
      "He owns deployment himself. His systems ship through automated tests and a CI/CD pipeline that builds a Docker image and deploys it to UAT first, then production.",
      "Sign-in goes through the company's own accounts using Microsoft Entra ID (Azure AD) single sign-on.",
    ],
    sources: ["CV"],
  },
  {
    id: "skyte",
    strong: ["skyte", "esim", "sim card", "saudi", "moyasar", "paymob"],
    answer: [
      "Skyte is a platform to browse, buy and activate SIM cards and eSIMs from Saudi telecom operators, with identity verification and electronic payment, in Arabic and English.",
      "Mahmoud was one of three developers. He built major parts of the Flutter app: the eSIM store and provisioning flow, checkout through Moyasar and Paymob, OTP sign-up, the notifications inbox with push notifications, support requests, onboarding, and the iOS and Android release setup.",
    ],
    sources: ["CV", "Skyte"],
  },
  {
    id: "closing",
    strong: ["monthly closing", "closing", "commission", "financial operations", "aggregator", "net revenue", "finance"],
    answer: [
      "Monthly Closing automates the Financial Operations monthly closing sheet for sub aggregators.",
      "For every aggregator and service it works out sales, the commission owed under the tier agreement, the biller rebate and net revenue. It writes the sheet and a check report that explains every difference from the manual version.",
    ],
    sources: ["Monthly Closing"],
  },
  {
    id: "aml",
    strong: ["aml", "sanctions", "money laundering", "compliance", "screening system"],
    answer: [
      "The AML Sanctions Screening system lets a compliance team screen people and entities against a production banking database and locally managed sanctions lists at the same time.",
      "It includes AI-powered OCR and a full audit log, and is built with FastAPI and React.",
    ],
    sources: ["AML Sanctions Screening"],
  },
  {
    id: "outlook",
    strong: ["outlook", "email assistant", "microsoft graph", "inbox assistant", "email summary"],
    answer: [
      "The Outlook AI Assistant signs a user in with their Microsoft account and shows their inbox grouped into threads.",
      "Opening a thread shows an AI summary, action items and a recommended reply. The user can refine the reply by chat or type a rough one and have it made professional. Nothing is sent without an explicit click on Send.",
    ],
    sources: ["Outlook AI Assistant"],
  },
  {
    id: "gado-ride",
    strong: ["gado ride", "ride", "bus", "commuter", "transport"],
    answer: [
      "Gado Ride is his own product, still in progress: a shared commuter bus platform for people travelling from villages to Cairo.",
      "Passengers book a seat on a scheduled trip, pay by transfer or from an in-app wallet, and follow the bus live. Drivers stream GPS every 5 seconds, and admins verify payments and run operations.",
    ],
    sources: ["Gado Ride"],
  },
  {
    id: "lip",
    strong: ["lip", "lip-reading", "lip reading", "graduation project", "graduation"],
    answer: [
      "His graduation project is a deep learning system that predicts spoken text from silent video by analysing lip movement, in both Arabic and English.",
      "It uses CNN-RNN models trained on video datasets, aimed at accessibility applications.",
    ],
    sources: ["CV"],
  },
  {
    id: "loan",
    strong: ["loan", "collection", "loan officer", "field app", "delinquent"],
    answer: [
      "The Late Loan Collection application is a full-stack mobile app, with Flutter on the front and FastAPI on the back, connected to an existing loan management system database.",
      "Loan officers track customer locations, log visits, update collection status and upload photo evidence. Team leaders get a dashboard of all visits and a real-time chat with officers in the field.",
    ],
    sources: ["CV"],
  },
  {
    id: "rag",
    strong: ["rag", "retrieval", "knowledge assistant", "our documents", "my documents", "document assistant", "chatbot for", "sans", "knowledge base", "vector"],
    weak: ["documents", "assistant", "build", "can"],
    answer: [
      "Yes. He has built one before: the SANS Support Application, an internal assistant that answers HR and policy questions from company documents using a RAG pipeline on the Gemini LLM.",
      "For a new one he would start from your documents, build retrieval and answers with sources, and add evaluation so you can see how accurate it is before people rely on it.",
    ],
    sources: ["CV", "Services"],
    followUps: ["How does a project with him run?", "How do I contact him?"],
  },
  {
    id: "agents-capability",
    strong: ["ai agent", "agents", "automate", "automation", "workflow", "agentic"],
    weak: ["build", "can", "my company", "process"],
    answer: [
      "Yes. Agents and workflow automation are his main work.",
      "He builds agents that read mail, documents and chats, then act on your systems through APIs, with approval checks and an audit trail built in. The OMS Mail Agent at Damen E-Payment is the clearest example.",
    ],
    sources: ["CV", "Services"],
    followUps: ["How does the OMS Mail Agent work?", "How does a project with him run?"],
  },
  {
    id: "services",
    strong: ["services", "hire", "offer", "for my company", "can he build", "can he help", "what can he do", "freelance work", "what does he do"],
    weak: ["build", "company", "help"],
    answer: [
      "You can hire him for six things: AI agents and workflow automation, RAG and LLM applications, machine learning models and APIs, Flutter mobile apps, full-stack web systems, and integration and deployment.",
      "He covers the whole path himself: the model, the app around it, and the deployment into the systems you already run.",
    ],
    sources: ["Services"],
    followUps: ["How does a project with him run?", "How do I contact him?"],
  },
  {
    id: "process",
    strong: ["process", "how does a project", "how he works", "how does he work", "approach", "methodology", "steps", "discovery", "proof of concept", "poc"],
    weak: ["project", "run", "start"],
    answer: [
      "A project with him runs in four steps.",
      "Discover: he sits with the people who do the work and writes down the real workflow, down to the API calls. Prove: a proof of concept on your own data, so you can judge it before you commit.",
      "Ship: tests, CI/CD and Docker, UAT first and then production behind your company sign-in. Support: he watches output quality in production and keeps improving accuracy.",
    ],
    sources: ["Services"],
  },
  {
    id: "stack",
    strong: ["stack", "stacks", "skills", "technologies", "languages", "tools", "frameworks", "tech"],
    weak: ["which", "what", "use", "work in"],
    answer: [
      "For AI: LLMs, RAG, agentic workflows, prompt engineering, LLM evaluation, deep learning, NLP, computer vision and OCR, with Ollama, Gemini, Claude and TensorFlow.",
      "For building: Python and FastAPI, TypeScript with Next.js and React, and Flutter with Dart for mobile.",
      "For shipping: Docker, GitHub Actions, Linux, Microsoft Entra ID single sign-on, PostgreSQL and Supabase.",
    ],
    sources: ["CV"],
  },
  {
    id: "mobile",
    strong: ["flutter", "mobile", "ios", "android", "app developer", "dart"],
    answer: [
      "Yes. He has built Flutter apps since 2022: cross-platform iOS and Android from one codebase, with payments, push notifications, and Arabic and English.",
      "Examples are Skyte, an eSIM activation app for Saudi Arabia, a late loan collection app for field officers, and Gado Ride, his own commuter bus product.",
    ],
    sources: ["CV"],
    followUps: ["Tell me about Skyte"],
  },
  {
    id: "ml",
    strong: ["machine learning", "ml model", "deep learning", "computer vision", "nlp", "classification", "prediction", "model", "lab", "experiments", "kaggle"],
    answer: [
      "He trains and serves machine learning models: classification, prediction, NLP and computer vision, usually behind a REST API.",
      "His lab account on GitHub has more than 140 public experiments, including lip-reading, Arabic sign language detection, license plate recognition, cyber attack detection and several healthcare models.",
    ],
    sources: ["CV", "GitHub"],
  },
  {
    id: "education",
    strong: ["education", "degree", "university", "study", "studied", "college", "ain shams", "graduate"],
    answer: [
      "He has a Bachelor of Science in Computer Science from Ain Shams University in Cairo, graduated 2023.",
    ],
    sources: ["CV"],
    followUps: ["What was his graduation project?"],
  },
  {
    id: "certs",
    strong: ["certification", "certifications", "certificate", "courses", "course"],
    answer: [
      "His certifications include the Deep Learning Specialization and the Natural Language Processing Specialization from DeepLearning.AI, and the TensorFlow Developer Professional Certificate.",
      "More recently he completed courses on building AI agents, chatbots and RAG with Ollama and local LLMs, and on FastAPI.",
    ],
    sources: ["CV"],
  },
  {
    id: "experience",
    strong: ["experience", "years", "current job", "where does he work", "damen", "employer", "career", "job"],
    answer: [
      "He works full time as an Applied AI Engineer at Damen E-Payment in Giza, where he designs, builds and deploys production AI applications and LLM agents.",
      "Alongside that he has more than four years of remote freelance delivery, since March 2022, building AI solutions and Flutter apps for clients across industries.",
    ],
    sources: ["CV"],
  },
  {
    id: "availability",
    strong: ["available", "availability", "remote", "location", "where is he", "based", "relocat", "timezone", "cairo", "egypt", "open to"],
    answer: [
      "He is based in Cairo, Egypt, and is open to remote work.",
      "For timing and availability on a specific project, send him a message through the contact form.",
    ],
    sources: ["CV"],
    followUps: ["How do I contact him?"],
  },
  {
    id: "contact",
    strong: ["contact", "email", "reach", "phone", "whatsapp", "linkedin", "get in touch", "message him", "call", "talk to him"],
    answer: [
      "The quickest way is the contact form at the bottom of this page.",
      "You can also email mahmoud.salama.gado@gmail.com or call +20 127 686 6634. His GitHub accounts are MahmouddGado and MahmouddSalama.",
    ],
    sources: ["Contact"],
  },
  {
    id: "open-source",
    strong: ["open source", "open-source", "ai-reviewer", "ai reviewer", "gado-skills", "skills", "code review", "github action", "claude code"],
    answer: [
      "He maintains three public projects. ai-reviewer is an AI code reviewer packaged as a GitHub Action: it reviews every pull request, re-reviews each new commit and posts one-click committable suggestions.",
      "gado-skills and connect-firebase-skill are agent skills for Flutter projects, covering Cubit, Clean Architecture and Firebase wiring. They work with Claude Code.",
    ],
    sources: ["GitHub"],
  },
  {
    id: "other-systems",
    strong: ["ups", "shutdown", "telegram", "log gateway", "recruitment", "screening agent", "legal", "lawyer", "what else"],
    answer: [
      "A few more systems he has shipped: a recruitment screening agent that talks to candidates over WhatsApp, a legal management system for a banking legal department, and a UPS shutdown agent that safely powers down hosts and VMs when the power fails.",
      "There is also a Telegram log gateway that delivers backend alerts to Telegram groups without ever blocking the service that sent them.",
    ],
    sources: ["Project notes"],
  },
  {
    id: "you",
    strong: ["are you an ai", "are you a bot", "are you real", "are you chatgpt", "which model", "what model", "who are you", "how do you work", "are you an llm"],
    answer: [
      "I'm a small assistant that runs entirely in your browser. I match your question to notes taken from Mahmoud's CV and projects.",
      "I'm not a large language model, so I only know what is in those notes. When I don't know, I say so.",
    ],
    sources: ["This site"],
  },
  {
    id: "hello",
    strong: ["hello", "hi", "hey", "salam", "good morning", "good evening", "thanks", "thank you"],
    answer: ["Hello. Ask me about Mahmoud, one of his systems, or how to work with him."],
    sources: [],
    followUps: ["Who is Mahmoud?", "What has he shipped to production?"],
  },
];
