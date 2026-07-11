/**
 * Placeholder data that exactly mirrors Sanity CMS schema shapes.
 * This enables full UI development before Sanity is connected.
 * When Sanity is live, replace imports from this file with Sanity query results.
 */

import type {
  HeroContent,
  AboutContent,
  ExperienceEntry,
  Skill,
  Project,
  SuggestedQuestion,
} from "@/types";

export const heroContent: HeroContent = {
  headline: "Harsh Verma",
  subtitle: "AI Engineer & Full Stack Developer",
  description:
    "I architect and build production AI systems — from RAG pipelines and LLM integrations to scalable backend APIs and enterprise web applications. Currently engineering AI-powered solutions for enterprise and government clients.",
  ctaPrimary: { label: "View Projects", href: "#projects" },
  ctaSecondary: { label: "Ask My AI", href: "#assistant" },
  roles: [
    "AI Engineer",
    "GenAI Engineer",
    "LLM Engineer",
    "Full Stack Developer",
    "Backend Engineer",
  ],
};

export const aboutContent: AboutContent = {
  bio: "I'm an AI Engineer with 3.5+ years of experience building production systems at the intersection of artificial intelligence and full-stack development. My work spans designing RAG architectures, integrating LLMs into enterprise workflows, and building the APIs and interfaces that bring AI capabilities to end users. I approach every project with a systems-thinking mindset — understanding that great AI products require solid engineering foundations.",
  focusAreas: [
    "AI Applications",
    "RAG Systems",
    "LLM Integration",
    "Backend APIs",
    "Enterprise Solutions",
    "Full Stack Development",
  ],
  profileImage: "/images/profile_photo.jpg",
  stats: [
    { label: "Years Experience", value: "3.5+" },
    { label: "Client Domains", value: "Enterprise & Government" },
    { label: "Engineering Focus", value: "AI + Full Stack" },
  ],
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "exp-1",
    role: "AI Engineer",
    company: "Canopus Infosystems",
    companyDescription:
      "Enterprise technology consultancy delivering solutions for government and private sector clients.",
    period: "2023 — Present",
    description:
      "Leading the development of AI-powered applications for enterprise and government clients. Designing and implementing Retrieval Augmented Generation systems, building scalable backend APIs, and developing full-stack web applications that serve critical business operations.",
    achievements: [
      "Architected and deployed RAG-based document intelligence systems for enterprise document processing",
      "Built production LLM integration pipelines using LangChain and Google Gemini for automated content workflows",
      "Designed RESTful APIs with FastAPI serving high-throughput enterprise applications",
      "Developed full-stack web applications with React/Next.js frontends and Python backends",
      "Implemented Redis-based caching layers reducing API response times for data-intensive operations",
      "Delivered government-compliant solutions meeting strict security and accessibility requirements",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "Google Gemini",
      "React",
      "Next.js",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "AWS",
      "Docker",
    ],
    order: 1,
  },
  {
    id: "exp-2",
    role: "Full Stack Developer",
    company: "Canopus Infosystems",
    period: "2022 — 2023",
    description:
      "Built and maintained enterprise web applications for government and private sector clients. Transitioned into AI engineering as the team expanded its capabilities into LLM-powered solutions.",
    achievements: [
      "Developed enterprise web applications using Angular and React with Node.js backends",
      "Built and maintained RESTful APIs using Flask and FastAPI for government projects",
      "Implemented database architectures using MongoDB and PostgreSQL for complex data models",
      "Created automated testing pipelines and CI/CD workflows with Docker and AWS",
      "Collaborated directly with government stakeholders to translate requirements into technical solutions",
    ],
    techStack: [
      "Python",
      "Flask",
      "Angular",
      "React",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    order: 2,
  },
];

export const skills: Skill[] = [
  // Programming
  { id: "s-1", name: "Python", category: "programming", order: 1 },
  { id: "s-2", name: "TypeScript", category: "programming", order: 2 },
  { id: "s-3", name: "JavaScript", category: "programming", order: 3 },

  // AI & ML
  { id: "s-4", name: "LangChain", category: "ai-ml", order: 1 },
  { id: "s-5", name: "RAG", category: "ai-ml", order: 2 },
  { id: "s-6", name: "LLMs", category: "ai-ml", order: 3 },
  { id: "s-7", name: "Prompt Engineering", category: "ai-ml", order: 4 },
  { id: "s-8", name: "Embeddings", category: "ai-ml", order: 5 },
  { id: "s-9", name: "Model Context Protocol (MCP)", category: "ai-ml", order: 6 },
  { id: "s-10", name: "LangGraph", category: "ai-ml", order: 7 },

  // LLM Providers
  { id: "s-11", name: "Google Gemini", category: "llm-providers", order: 1 },
  { id: "s-12", name: "OpenAI", category: "llm-providers", order: 2 },
  { id: "s-31", name: "Anthropic", category: "llm-providers", order: 3 },
  { id: "s-32", name: "Ollama", category: "llm-providers", order: 4 },
  { id: "s-33", name: "vLLM", category: "llm-providers", order: 5 },

  // Backend
  { id: "s-13", name: "FastAPI", category: "backend", order: 1 },
  { id: "s-14", name: "Flask", category: "backend", order: 2 },
  { id: "s-15", name: "Node.js", category: "backend", order: 3 },
  { id: "s-16", name: "Next.js API Routes", category: "backend", order: 4 },
  { id: "s-34", name: "REST APIs", category: "backend", order: 5 },
  { id: "s-35", name: "GraphQL", category: "backend", order: 6 },
  { id: "s-36", name: "WebRTC", category: "backend", order: 7 },
  { id: "s-37", name: "Server-Sent Events (SSE)", category: "backend", order: 8 },
  { id: "s-38", name: "Real-time Communication", category: "backend", order: 9 },

  // Databases
  { id: "s-17", name: "MongoDB", category: "databases", order: 1 },
  { id: "s-18", name: "PostgreSQL", category: "databases", order: 2 },
  { id: "s-19", name: "Redis", category: "databases", order: 3 },

  // Cloud & DevOps
  { id: "s-20", name: "AWS", category: "cloud-devops", order: 1 },
  { id: "s-21", name: "Docker", category: "cloud-devops", order: 2 },
  { id: "s-22", name: "Vercel", category: "cloud-devops", order: 3 },

  // Frontend
  { id: "s-23", name: "React", category: "frontend", order: 1 },
  { id: "s-24", name: "Next.js", category: "frontend", order: 2 },
  { id: "s-25", name: "Angular", category: "frontend", order: 3 },
  { id: "s-26", name: "TailwindCSS", category: "frontend", order: 4 },

  // Tools
  { id: "s-27", name: "Git", category: "tools", order: 1 },
  { id: "s-28", name: "VS Code", category: "tools", order: 2 },
  { id: "s-29", name: "Postman", category: "tools", order: 3 },
  { id: "s-30", name: "Linux", category: "tools", order: 4 },
];

export const featuredProjects: Project[] = [
  {
    id: "proj-1",
    slug: "sovereign-document-intelligence",
    title: "Sovereign Document Intelligence Platform (Government RAG)",
    overview:
      "A high-security, on-premises RAG system built for government entities, managing semantic search and classification for 80,000+ sensitive documents across sectors (education, economy, health, sports).",
    problem:
      "Reviewing 80k+ highly sensitive documents in disparate formats (PDFs, scanned docs, PPTX, HTML emails, XLSX, Markdown) required manual review and lacked unified semantic search. Strict data residency regulations required a completely local, on-premises AI deployment without external API dependencies.",
    responsibilities: [
      "Engineered a complex multi-stage text extraction pipeline handling layout detection, table extraction, and PaddleOCR integration.",
      "Deployed self-hosted, OpenAI-compatible local LLM endpoints via vLLM on enterprise GPUs.",
      "Implemented asynchronous document ingestion using Celery and MongoDB as a message broker to queue processing tasks.",
      "Designed metadata tagging logic classifying documents by sector and generating automated short and detailed summaries.",
      "Built a hybrid search retrieval system matching keyword search (BM25 style) with dense vectors stored in a local FAISS index.",
      "Built self-hosted observability hooks tracking LLM tokens/sec, queue latencies, and retrieval quality.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "PaddleOCR",
      "Celery",
      "MongoDB",
      "Hugging Face models",
      "Unstructured",
      "FAISS",
      "vLLM",
      "Re-ranking models",
      "Docker",
    ],
    challenges: [
      "Extracting tabular and text data from low-resolution scanned PDFs and images containing multi-column layouts.",
      "Rate limits and memory allocation conflicts during parallel document processing on local GPU hosts.",
      "Balancing chunk size overlap to ensure context recall without exceeding local model context limits.",
    ],
    decisions: [
      "Used local FAISS file-based indices to guarantee data sovereignty and zero dependency on cloud databases.",
      "Implemented a Celery broker-worker system to isolate ingestion resources from API query resources.",
      "Integrated a local cross-encoder re-ranking model to boost top-K search precision prior to prompt generation.",
    ],
    lessonsLearned: [
      "Document pre-processing (layout detection, noise reduction) represents 60% of the effort in building a production RAG system.",
      "Local GPU resource constraints require strict pooling and queuing logic to prevent Out-Of-Memory (OOM) failures under heavy loads.",
    ],
    screenshots: [],
    category: "featured",
    order: 1,
  },
  {
    id: "proj-2",
    slug: "powerbi-mcp-assistant",
    title: "PowerBI MCP Assistant (Conversational Analytics Agent)",
    overview:
      "An agentic assistant leveraging the Model Context Protocol (MCP) and LangGraph to browse PowerBI workspaces, analyze dataset schemas, validate parameters, and execute safe DAX queries.",
    problem:
      "Business teams spent hours writing and debugging complex DAX queries. The assistant needed a secure way to dynamically read workspaces and schema metadata to answer questions with exact live queries without executing dangerous statements.",
    responsibilities: [
      "Developed custom MCP (Model Context Protocol) tools exposing actions like listing workspaces, fetching schemas, and executing DAX.",
      "Built a dual-path intent classifier distinguishing metadata queries (schemas/datasets) from direct data analytical queries.",
      "Formulated a metadata synchronization pipeline indexing unique column values and ranges to assist the LLM in understanding actual data formats.",
      "Implemented a schema validator comparing LLM-generated targets with real dataset dimensions before execution, outputting helpful corrections (e.g. telling the user '2025 data does not exist in dataset').",
      "Crafted dynamic template injection to lock down output format, forcing the local LLM to generate structured JSON parameters rather than raw text.",
    ],
    techStack: [
      "MCP (Model Context Protocol)",
      "Python",
      "LangChain",
      "LangGraph",
      "FastAPI",
      "ChromaDB",
      "PowerBI APIs",
      "DAX",
    ],
    challenges: [
      "Hand-off logic between workspace discovery and dataset schema query inside LangGraph loop.",
      "Preventing LLMs from hallucinating column names and filters when compiling DAX scripts.",
    ],
    decisions: [
      "Maintained workspace definitions and schemas in ChromaDB vector index to dynamically inject relevant tables into the context window.",
      "Implemented validator layers that inspect columns against known PBI metadata maps before sending the query to the PowerBI REST API.",
    ],
    lessonsLearned: [
      "Restricting LLM parameters with schema templates yields 100% deterministic code compilation over unstructured generations.",
      "Observability of context size and prompt reduction is essential for maintaining prompt processing speed in local agents.",
    ],
    screenshots: [],
    category: "featured",
    order: 2,
  },
  {
    id: "proj-3",
    slug: "worldfact-analytics-dashboard",
    title: "WorldFact Analytics Dashboard (Sovereign Intelligence Platform)",
    overview:
      "A high-security, national-level intelligence dashboard designed to unify fragmented government databases with global economic datasets (World Bank, IMF, UN) to track trade, FDI, and diplomatic engagements in a single model.",
    problem:
      "Government planners lacked a unified dashboard to synthesize diplomatic records and foreign direct investment indexes. Consolidating secure diplomatic data, FDI metrics, and international agreements into a single interface while ensuring zero leak of sensitive intelligence was critical.",
    responsibilities: [
      "Deployed self-hosted, OpenAI-compatible local LLM endpoints on isolated air-gapped systems.",
      "Developed automated reporting pipelines generating natural language brief logs from complex economic indicators.",
      "Built secure Playwright ETL scripts scraping international databases to sync FDI indexes.",
      "Architected the backend routing and integration layer using Python and Conda environment configurations.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "Playwright",
      "Self-hosted LLMs",
      "Linux",
      "Conda",
    ],
    challenges: [
      "Syncing unstructured PDF international treaties with structured economic database formats.",
      "Managing Conda environments and compilation packages in an air-gapped server environment.",
    ],
    decisions: [
      "Built a self-hosted pipeline to guarantee complete data residency.",
      "Structured reporting tasks using worker queues to guarantee consistent pipeline completion.",
    ],
    lessonsLearned: [
      "Developing air-gapped systems requires deep configuration discipline as external assets are completely inaccessible.",
    ],
    screenshots: [],
    category: "featured",
    order: 3,
  },
  {
    id: "proj-4",
    slug: "inflation-analytics-chatbot",
    title: "Inflation Analytics Chatbot (Retail Price Tracker)",
    overview:
      "An automated scraper and conversational query platform tracking daily food and retail price fluctuations across major UAE supermarkets to analyze localization inflation rates.",
    problem:
      "Comparing dynamic retail prices across multiple platforms (Talabat, Lulu, Carrefour, Spinneys, Waitrose) at scale required custom crawlers, robust data normalization, and an interactive query layer.",
    responsibilities: [
      "Built robust concurrent crawlers using Scrapy and Playwright to extract price catalogs from five major UAE retail APIs daily.",
      "Managed distributed crawler queues and rate limits using Celery workers.",
      "Designed the data normalization pipeline mapping items to cross-supermarket categories.",
      "Developed a conversational analytics interface using LangGraph to route queries to precise aggregation pipelines.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "Celery",
      "MongoDB",
      "Playwright",
      "Scrapy",
    ],
    challenges: [
      "Supermarket web layouts and API tokens changing frequently, requiring modular crawling adapters.",
      "Normalizing highly divergent product descriptions (e.g., 'Organic Milk 1L' vs 'Fresh Milk 1000ml') for matching.",
    ],
    decisions: [
      "Implemented MongoDB as the central repository to handle semi-structured data formats without early schema locking.",
      "Used Celery with MongoDB as broker to execute daily extraction scripts sequentially with robust retry logic.",
    ],
    lessonsLearned: [
      "Automated testing of parsing structures is essential when scraping dynamically modified third-party storefronts.",
    ],
    screenshots: [],
    category: "featured",
    order: 4,
  },
  {
    id: "proj-5",
    slug: "geo-chat-gis-analytics",
    title: "Conversational GIS Analytics System",
    overview:
      "An AI-powered geospatial agent mapping natural language queries directly to GIS layers, performing spatial operations (PostGIS/GeoPandas) and summarizing results.",
    problem:
      "GIS systems are complex and require specialized SQL/GIS knowledge. Non-technical coordinators needed a simple interface to perform spatial calculations (e.g. listing clinics within buffers).",
    responsibilities: [
      "Implemented LLM intent parsing translating natural language requests into structured tool parameters.",
      "Mapped user queries to GIS layers and spatial operations.",
      "Engineered spatial logic workflows using GeoPandas and shapely boundaries.",
      "Developed backend APIs querying PostGIS tables for spatial intersects.",
    ],
    techStack: [
      "Python",
      "GeoPandas",
      "Shapely",
      "PostgreSQL/PostGIS",
      "LangChain",
      "FastAPI",
    ],
    challenges: [
      "Handling diverse user-input coordinate references and normalizing query projections.",
    ],
    decisions: [
      "Used spatial indexes (GIST) on PostgreSQL database to optimize query performance on massive parcel maps.",
    ],
    lessonsLearned: [
      "Separating natural language intent extraction from actual tool-execution logic produces much higher query stability.",
    ],
    screenshots: [],
    category: "featured",
    order: 5,
  },
  {
    id: "proj-6",
    slug: "ingredient-recommendation-engine",
    title: "AI Ingredient Recommendation Engine",
    overview:
      "A scalable recommendation engine evaluating environmental and nutrition scores of ingredients to suggest alternative formulations for consumer products.",
    problem:
      "Finding optimal ingredient substitutions that simultaneously optimize for health (nutrition scores) and sustainability (carbon footprint/environment scores) while keeping production costs low.",
    responsibilities: [
      "Refactored and optimized the core machine learning recommendation logic evaluating multidimensional nutrition and environmental datasets.",
      "Created a robust CI/CD workflow deploying the application containerized on Google Cloud Platform.",
      "Maintained and patched Flask backend endpoints, refactoring slow algorithms and query paths.",
    ],
    techStack: ["Python", "Flask", "Kubernetes (GKE)", "GCP", "CI/CD", "Scikit-learn", "Docker"],
    challenges: [
      "Optimizing hyperparameter configurations for recommendation quality scores.",
    ],
    decisions: [
      "Automated application packaging using Docker and managed clusters on GCP Kubernetes.",
    ],
    lessonsLearned: [
      "Applying robust CI/CD systems dramatically cuts release lag in machine learning pipelines.",
    ],
    screenshots: [],
    category: "featured",
    order: 6,
  },
];

export const labProjects: Project[] = [
  {
    id: "lab-1",
    slug: "portfolio-ai-assistant",
    title: "Portfolio AI Assistant",
    overview:
      "A RAG-powered conversational AI embedded in this portfolio that answers questions about my skills, experience, and projects using semantic search over portfolio content.",
    problem:
      "Recruiters spend limited time on portfolios. An AI assistant enables them to quickly query specific information about a candidate's qualifications in natural language.",
    responsibilities: [
      "Designed the end-to-end RAG pipeline from content ingestion to response generation",
      "Built the embedding and retrieval system using Google Gemini gemini-embedding-001",
      "Implemented streaming chat interface with conversation history",
      "Engineered the system prompt to ensure factual, grounded responses",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Google Gemini",
      "Embeddings",
      "RAG",
      "Framer Motion",
    ],
    challenges: [
      "Ensuring the assistant never hallucinating information not present in portfolio content",
      "Optimizing embedding search latency for real-time conversational experience",
    ],
    decisions: [
      "Used a JSON-based vector store for zero-infrastructure deployment on Vercel",
      "Implemented system prompt guardrails to constrain responses to portfolio content only",
    ],
    lessonsLearned: [
      "Small, focused vector stores can be highly effective when content is well-structured",
      "System prompt engineering is critical for preventing hallucination in domain-constrained assistants",
    ],
    screenshots: [],
    category: "lab",
    liveUrl: "#assistant",
    order: 1,
  },
  {
    id: "lab-2",
    slug: "multiagent-orchestration",
    title: "Multi-Agent Ingestion & Survey Orchestration",
    overview:
      "A local-first agent framework coordinating multiple specialized LLM agents (Survey Agent, Data Agent, Analyst Agent) using LangGraph state chains to compile regional surveys and scoreboards.",
    responsibilities: [
      "Programmed custom agent state transition schemas in LangGraph.",
      "Built prompt maps and memory storage adapters to preserve task histories between surveyor and summarizer agents.",
      "Optimized local inference parameter bounds on self-hosted models to prevent conversational loops.",
    ],
    techStack: ["Python", "LangChain", "LangGraph", "vLLM", "Ollama", "Conda"],
    challenges: [
      "Coordinating state logic when agents return divergent analysis criteria.",
    ],
    decisions: [
      "Built a central coordinator node to evaluate and align agent metrics before final consolidation.",
    ],
    lessonsLearned: [
      "Multi-agent frameworks work best when roles are tightly scoped and data formats are strictly defined.",
    ],
    screenshots: [],
    category: "lab",
    order: 2,
  },
  {
    id: "lab-3",
    slug: "local-llm-fine-tuning",
    title: "Fine-Tuning Local Models with LoRA & QLoRA",
    overview:
      "An optimization pipeline adapting open-weight LLMs (Llama 3, Mistral) on domain-specific datasets to perform structured JSON data extraction with zero external API calls.",
    responsibilities: [
      "Curated dataset extraction and preprocessing matching instruction formats.",
      "Configured QLoRA 4-bit quantizations and target module PEFT adapters to fit within limited VRAM envelopes.",
      "Evaluated matching similarity accuracy improvements before and after adapter merges.",
    ],
    techStack: ["Python", "PyTorch", "Hugging Face PEFT", "Transformers", "QLoRA", "Docker"],
    challenges: [
      "Preventing model forgetting on general reasoning capabilities during specific adapter tuning.",
    ],
    decisions: [
      "Kept low learning rates and mixed target modules to preserve core inference capabilities.",
    ],
    lessonsLearned: [
      "Targeted instruction sets are 10x more impactful than model parameter size for specific syntax tasks.",
    ],
    screenshots: [],
    category: "lab",
    order: 3,
  },
  {
    id: "lab-4",
    slug: "document-chat-rag-engine",
    title: "Chat with Documents (RAG Engine)",
    overview:
      "An interactive documents intelligence playground parsing, slicing, and index-enriching multi-format text catalogs (PDFs, scans, docx, HTML, Markdown) to perform context-grounded conversational search.",
    responsibilities: [
      "Built recursive text-splitting scripts preserving table margins and layout indexes.",
      "Constructed semantic embedding storage with FAISS file indexing.",
      "Designed conversational search pipelines routing questions to matched chunk fragments.",
    ],
    techStack: ["Python", "FastAPI", "LangChain", "FAISS", "PyMuPDF", "Unstructured"],
    challenges: [
      "Slicing documents containing multi-page tables without losing boundary mapping details.",
    ],
    decisions: [
      "Enriched chunk metadata headers with table context labels during ingestion splitting.",
    ],
    lessonsLearned: [
      "Chunk metadata mapping is the most robust way to boost semantic search relevance on domain guides.",
    ],
    screenshots: [],
    category: "lab",
    order: 4,
  },
];

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    label: "AI Experience",
    question: "What AI technologies has Harsh worked with?",
  },
  {
    label: "RAG Systems",
    question: "Tell me about his experience building RAG systems.",
  },
  {
    label: "Tech Stack",
    question: "What is his current technology stack?",
  },
  {
    label: "Should We Hire?",
    question: "Should we interview Harsh for an AI Engineer position?",
  },
  {
    label: "Backend Skills",
    question: "What backend technologies does he know?",
  },
  {
    label: "Project Highlights",
    question: "Which projects demonstrate his AI engineering skills?",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    slug: "lessons-production-government-rag",
    title: "Lessons from Building a Production RAG System with 80k+ Government Documents",
    excerpt: "An in-depth breakdown of text extraction challenges, PaddleOCR parsing configurations, FAISS file indexing, and vLLM local GPU hosting configurations for strict air-gapped data residency compliance.",
    publishedAt: "2026-07-01",
    readingTime: 6,
    categories: ["AI & ML", "RAG", "vLLM"],
  },
  {
    id: "post-2",
    slug: "mcp-powerbi-live-schemas",
    title: "Implementing Model Context Protocol (MCP) for Conversational Data Agents",
    excerpt: "How we leveraged Anthropic's Model Context Protocol (MCP) inside LangGraph chains to query PowerBI workspace metadata maps, catalog schema columns, and safely execute structured DAX queries.",
    publishedAt: "2026-06-15",
    readingTime: 5,
    categories: ["MCP", "LangGraph", "PowerBI"],
  },
  {
    id: "post-3",
    slug: "peft-lora-qlora-extraction",
    title: "PEFT Fine-Tuning: Adapting Mistral/Llama for Structured JSON Extraction",
    excerpt: "A technical walkthrough of QLoRA 4-bit PEFT training configurations to adapt open-weight LLMs to produce highly structured formatting arrays with zero cloud API dependencies.",
    publishedAt: "2026-05-20",
    readingTime: 8,
    categories: ["Fine Tuning", "PEFT", "Local LLMs"],
  },
];

export const resumeData: ResumeSection[] = [
  {
    type: "experience",
    title: "Professional Work Experience",
    items: [
      {
        title: "AI Engineer",
        subtitle: "Canopus Infosystems",
        period: "2023 — Present",
        description: "Leading secure AI and LLM system developments for government and private enterprise client contracts.",
        details: [
          "Architected and deployed PaddleOCR and local FAISS vector search pipelines for 80,000+ government archives.",
          "Configured self-hosted vLLM compatible endpoints to keep data isolated under air-gapped server environments.",
          "Designed PowerBI Model Context Protocol assistants with LangGraph schema filters.",
          "Developed distributed scrapers using Playwright and Celery processing thousands of records daily.",
        ],
      },
      {
        title: "Full Stack Developer",
        subtitle: "Canopus Infosystems",
        period: "2022 — 2023",
        description: "Built scalable web systems and REST endpoints for government and enterprise digital platforms.",
        details: [
          "Developed accessible citizen portals using Angular, React, and TypeScript.",
          "Built database queries using MongoDB and PostgreSQL alongside Redis caches.",
          "Created CI/CD orchestration scripts using Docker and AWS hosting configurations.",
        ],
      },
    ],
  },
  {
    type: "education",
    title: "Education",
    items: [
      {
        title: "Bachelor of Technology in Computer Science & Engineering",
        subtitle: "State University",
        period: "2018 — 2022",
        description: "Focused on core algorithms, systems architecture, databases, and software engineering concepts.",
      },
    ],
  },
  {
    type: "skills",
    title: "Technical Expertise Summary",
    items: [
      {
        title: "AI & Machine Learning",
        description: "LangChain, LangGraph, Model Context Protocol (MCP), RAG, Prompt Engineering, PEFT Fine-Tuning (LoRA/QLoRA), Embeddings.",
      },
      {
        title: "LLM Providers & Deployment",
        description: "Google Gemini, OpenAI, Anthropic, Ollama, vLLM local GPU hosting.",
      },
      {
        title: "Backend & Databases",
        description: "FastAPI, Flask, Node.js, Next.js API Routes, PostgreSQL/PostGIS, MongoDB, Redis.",
      },
      {
        title: "Frontend & Cloud",
        description: "React, Next.js, Angular, TailwindCSS, AWS, Docker, Vercel, Conda.",
      },
    ],
  },
];


