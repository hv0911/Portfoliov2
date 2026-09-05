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
  subtitle: "AI Engineer",
  description:
    "AI Engineer (3.5+ yrs) specializing in production RAG, agentic systems, and self-hosted LLM deployments for enterprise and government clients. Built and shipped bilingual RAG platforms (80K+ documents), MCP-based conversational analytics tools, and multi-agent orchestration systems.",
  ctaPrimary: { label: "View Projects", href: "#projects" },
  ctaSecondary: { label: "Ask My AI", href: "#assistant" },
  roles: [
    "AI Engineer",
    "GenAI Engineer",
    "LLM Engineer",
    "Backend Engineer",
  ],
};

export const aboutContent: AboutContent = {
  bio: "I'm an AI Engineer with 3.5+ years of experience specializing in production RAG, agentic systems, and self-hosted LLM deployments for enterprise and government clients. Built and shipped bilingual RAG platforms (80K+ documents), MCP-based conversational analytics tools, and multi-agent orchestration systems. I specialize in taking AI from prototype to production — handling everything from document intelligence pipelines and fine-tuning local models to building the backend APIs that serve them at scale.",
  focusAreas: [
    "RAG Systems",
    "Agentic Systems",
    "Multi-Agent Systems",
    "MCP Tools",
    "Self-Hosted LLMs",
    "AI Backend APIs",
  ],
  profileImage: "/images/profile_photo.jpg",
  stats: [
    { label: "Years Experience", value: "3.5+" },
    { label: "Client Domains", value: "Enterprise & Government" },
    { label: "Engineering Focus", value: "AI & ML" },
  ],
};

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "exp-1",
    role: "AI Engineer",
    company: "Canopus Infosystems Pvt. Ltd.",
    companyDescription:
      "Enterprise technology consultancy delivering AI and software solutions. Joined the ADEO AI team after a successful technical evaluation led by an ADEO Senior Specialist, building production AI for a UAE government entity.",
    period: "Feb 2023 — Present",
    description:
      "Delivered AI engineering and backend implementation across 5+ production systems — bilingual RAG platforms, agentic BI assistants, self-hosted LLM deployments, and multi-agent orchestration — across multiple iterations.",
    achievements: [
      "Built scalable AI applications with 98%+ accuracy for solving complex business problems across multiple domains",
      "Architected a multi-format ingestion pipeline processing 80,000+ legacy/scanned government documents into 4M+ chunks with vLLM + PaddleOCR for layout-aware parsing and VLM-based visual extraction",
      "Built a NL-to-insights platform over PowerBI workspaces backed by a custom PowerBI MCP server exposing 10+ tools",
      "Reduced PowerBI query latency from ~40s to <10s by pre-indexing workspace schema and metadata caching",
      "Boosted DAX generation accuracy from 70% to 99%+ via template-guided generation with pre-execution validation and safety guardrails",
      "Designed multi-agent orchestration routing queries across 3 domain agents (PowerBI Analytics, Survey Analytics, CRM Complaints) for unified cross-domain analytics",
      "Presented technical architectures and AI strategies to stakeholders, contributing to approval/continuation of 60%+ of proposed initiatives",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "vLLM",
      "MCP",
      "FAISS",
      "Qdrant",
      "MongoDB",
      "PostgreSQL",
      "Celery",
      "Docker",
      "CrewAI",
    ],
    order: 1,
  },
];

export const skills: Skill[] = [
  // AI/LLM
  { id: "s-5", name: "RAG", category: "ai-ml", order: 1 },
  { id: "s-6", name: "LLMs", category: "ai-ml", order: 2 },
  { id: "s-40", name: "Multi-Agent Systems", category: "ai-ml", order: 3 },
  { id: "s-10", name: "LangGraph", category: "ai-ml", order: 4 },
  { id: "s-9", name: "MCP", category: "ai-ml", order: 5 },
  { id: "s-8", name: "Embeddings", category: "ai-ml", order: 6 },
  { id: "s-52", name: "Reranking", category: "ai-ml", order: 7 },
  { id: "s-53", name: "VLMs", category: "ai-ml", order: 8 },

  // Frameworks
  { id: "s-13", name: "FastAPI", category: "backend", order: 1 },
  { id: "s-4", name: "LangChain", category: "backend", order: 2 },
  { id: "s-14", name: "Flask", category: "backend", order: 3 },
  { id: "s-15", name: "Node.js", category: "backend", order: 4 },
  { id: "s-54", name: "CrewAI", category: "backend", order: 5 },

  // Models/Serving
  { id: "s-12", name: "OpenAI", category: "llm-providers", order: 1 },
  { id: "s-31", name: "Anthropic", category: "llm-providers", order: 2 },
  { id: "s-32", name: "Ollama", category: "llm-providers", order: 3 },
  { id: "s-33", name: "vLLM", category: "llm-providers", order: 4 },

  // Programming
  { id: "s-1", name: "Python", category: "programming", order: 1 },
  { id: "s-55", name: "SQL", category: "programming", order: 2 },
  { id: "s-2", name: "TypeScript", category: "programming", order: 3 },
  { id: "s-3", name: "JavaScript", category: "programming", order: 4 },

  // Vector/Data
  { id: "s-41", name: "FAISS", category: "databases", order: 1 },
  { id: "s-56", name: "Qdrant", category: "databases", order: 2 },
  { id: "s-18", name: "PostgreSQL", category: "databases", order: 3 },
  { id: "s-17", name: "MongoDB", category: "databases", order: 4 },
  { id: "s-19", name: "Redis", category: "databases", order: 5 },
  { id: "s-42", name: "ChromaDB", category: "databases", order: 6 },
  { id: "s-57", name: "PineCone", category: "databases", order: 7 },

  // Evaluation/Safety
  { id: "s-58", name: "RAGAS", category: "tools", order: 1 },
  { id: "s-59", name: "LangSmith", category: "tools", order: 2 },
  { id: "s-60", name: "LLM-as-Judge", category: "tools", order: 3 },
  { id: "s-61", name: "Guardrails", category: "tools", order: 4 },
  { id: "s-62", name: "PII Detection", category: "tools", order: 5 },

  // Infrastructure
  { id: "s-21", name: "Docker", category: "cloud-devops", order: 1 },
  { id: "s-63", name: "Kubernetes", category: "cloud-devops", order: 2 },
  { id: "s-20", name: "AWS", category: "cloud-devops", order: 3 },
  { id: "s-48", name: "GCP", category: "cloud-devops", order: 4 },
  { id: "s-64", name: "CI/CD", category: "cloud-devops", order: 5 },
];

export const featuredProjects: Project[] = [
  {
    id: "proj-1",
    slug: "enterprise-document-intelligence",
    title: "Enterprise Document Intelligence & RAG Platform",
    overview:
      "A bilingual, high-security RAG platform processing 80,000+ legacy/scanned government documents into 4M+ searchable chunks with layout-aware parsing and VLM-based visual extraction.",
    problem:
      "Reviewing 80k+ highly sensitive documents in disparate formats (PDFs, scanned docs, PPTX, HTML emails, XLSX, Markdown) required manual review and lacked unified semantic search. Strict data residency regulations required a completely local, on-premises AI deployment without external API dependencies.",
    responsibilities: [
      "Architected a multi-format ingestion pipeline processing 80,000+ legacy/scanned government documents into 4M+ chunks, benchmarking Tesseract, EasyOCR, and Docling before finalizing vLLM + PaddleOCR for layout-aware parsing and VLM-based visual extraction.",
      "Designed an end-to-end 5-stage pipeline combining layout-aware parsing, VLM extraction, hybrid BM25 chunking, bilingual embeddings, and scalable FAISS indexing.",
      "Boosted retrieval accuracy ~5% by migrating to BAAI/bge-m3 (dual English/Arabic support) and adding a bge-reranker-v2-m3 cross-encoder to filter irrelevant top-k results before LLM context injection.",
      "Deployed self-hosted, OpenAI-compatible local LLM endpoints via vLLM on enterprise GPUs.",
      "Implemented asynchronous document ingestion using Celery and MongoDB as a message broker to queue processing tasks.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangChain",
      "PaddleOCR",
      "vLLM",
      "BAAI/bge-m3",
      "FAISS",
      "Celery",
      "MongoDB",
      "Docker",
    ],
    challenges: [
      "Extracting tabular and text data from low-resolution scanned PDFs and images containing multi-column layouts.",
      "Benchmarking multiple OCR engines (Tesseract, EasyOCR, Docling) before settling on vLLM + PaddleOCR.",
      "Balancing chunk size overlap to ensure context recall without exceeding local model context limits.",
    ],
    decisions: [
      "Used local FAISS file-based indices to guarantee data sovereignty and zero dependency on cloud databases.",
      "Migrated to BAAI/bge-m3 bilingual embeddings for dual English/Arabic support.",
      "Integrated a bge-reranker-v2-m3 cross-encoder to boost top-K search precision prior to prompt generation.",
    ],
    lessonsLearned: [
      "Document pre-processing (layout detection, noise reduction) represents 60% of the effort in building a production RAG system.",
      "Bilingual embedding models dramatically improve retrieval quality in multilingual document corpora.",
    ],
    screenshots: [],
    category: "featured",
    order: 1,
  },
  {
    id: "proj-2",
    slug: "powerbi-conversational-analytics",
    title: "PowerBI Conversational Analytics Assistant",
    overview:
      "A NL-to-insights platform over PowerBI workspaces (intent classification → table/column selection → DAX generation → execution → visual rendering), backed by a custom PowerBI MCP server exposing 10+ tools.",
    problem:
      "Business teams spent hours writing and debugging complex DAX queries. Direct LLM DAX generation had only ~70% accuracy. The assistant needed a secure way to dynamically read workspaces and schema metadata to answer questions with exact live queries.",
    responsibilities: [
      "Built a NL-to-insights platform over PowerBI workspaces with intent classification, table/column selection, DAX generation, execution, and visual rendering.",
      "Developed a custom PowerBI MCP server exposing 10+ tools for workspace browsing, schema analysis, and DAX execution.",
      "Reduced query latency from ~40s to <10s by pre-indexing workspace schema upfront and routing queries via a fast-path/slow-path strategy powered by metadata caching.",
      "Resolved direct-LLM DAX generation failures by shifting to template-guided generation with pre-execution validation and safety guardrails, boosting accuracy from 70% to 99%+.",
    ],
    techStack: [
      "MCP",
      "Python",
      "LangChain",
      "LangGraph",
      "FastAPI",
      "ChromaDB",
      "PowerBI APIs",
      "DAX",
    ],
    challenges: [
      "Query latency of ~40s was unacceptable for interactive analytics.",
      "Direct LLM DAX generation had only 70% accuracy — hallucinated column names and filters.",
    ],
    decisions: [
      "Pre-indexed workspace schema upfront with fast-path/slow-path routing via metadata caching.",
      "Shifted to template-guided DAX generation with pre-execution validation and safety guardrails.",
    ],
    lessonsLearned: [
      "Template-guided generation with validation yields 99%+ accuracy vs. 70% for raw LLM generation.",
      "Pre-indexing metadata eliminates 75% of query latency in conversational analytics.",
    ],
    screenshots: [],
    category: "featured",
    order: 2,
  },
  {
    id: "proj-3",
    slug: "multi-agent-cross-platform-analytics",
    title: "Multi-Agent Orchestration & Cross-Platform Analytics System",
    overview:
      "An orchestration layer routing queries across 3 domain agents (PowerBI Analytics, Survey Analytics, CRM Complaints) for unified cross-domain analytics, correlating CRM complaints with survey observations across 50+ districts in 3 Abu Dhabi regions.",
    problem:
      "Analytics data was siloed across PowerBI, survey systems, and CRM platforms. Cross-domain queries required manual correlation. Ambiguous requests misrouted between domain agents.",
    responsibilities: [
      "Designed an orchestration layer routing queries across 3 domain agents (PowerBI Analytics, Survey Analytics, CRM Complaints) for unified cross-domain analytics.",
      "Refined agent persona definitions across 3 iterations to improve query-classification accuracy on ambiguous cross-domain requests.",
      "Built pipelines correlating CRM complaints with survey observations across 50+ districts in 3 Abu Dhabi regions to surface operational alignment insights.",
    ],
    techStack: [
      "Python",
      "LangChain",
      "LangGraph",
      "FastAPI",
      "CrewAI",
      "MongoDB",
    ],
    challenges: [
      "Ambiguous cross-domain requests misclassified between domain agents.",
      "Correlating unstructured CRM complaints with structured survey data across 50+ districts.",
    ],
    decisions: [
      "Iteratively refined agent persona definitions to improve classification accuracy.",
      "Built correlation pipelines matching CRM and survey data at the district level.",
    ],
    lessonsLearned: [
      "Multi-agent frameworks work best when roles are tightly scoped and data formats are strictly defined.",
      "Iterative persona refinement is essential for handling ambiguous cross-domain queries.",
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
    title: "Professional Experience",
    items: [
      {
        title: "AI Engineer",
        subtitle: "Canopus Infosystems Pvt. Ltd. · Indore, (M.P)",
        period: "Feb 2023 — Present",
        description: "Joined the ADEO AI team after a successful technical evaluation led by an ADEO Senior Specialist, building production AI for a UAE government entity.",
        details: [
          "Delivered AI engineering and backend implementation across 5+ production systems — bilingual RAG platforms, agentic BI assistants, self-hosted LLM deployments, and multi-agent orchestration.",
          "Built scalable AI applications with 98%+ accuracy for solving complex business problems across multiple domains.",
          "Presented technical architectures and AI strategies to stakeholders, contributing to approval/continuation of 60%+ of proposed initiatives, while collaborating cross-functionally under Agile delivery.",
        ],
      },
    ],
  },
  {
    type: "education",
    title: "Education",
    items: [
      {
        title: "Bachelor of Science (Computer Science)",
        subtitle: "Govt. Holkar Science College, Indore",
        period: "2023",
        description: "Focused on core algorithms, systems architecture, databases, and software engineering concepts.",
      },
    ],
  },
  {
    type: "skills",
    title: "Technical Skills",
    items: [
      {
        title: "AI/LLM",
        description: "RAG, LLMs, Multi-Agent Systems, LangGraph, MCP, Embeddings, Reranking, VLMs.",
      },
      {
        title: "Frameworks",
        description: "FastAPI, LangChain, Flask, Node.js, CrewAI.",
      },
      {
        title: "Models/Serving",
        description: "OpenAI, Anthropic, Ollama, vLLM.",
      },
      {
        title: "Vector/Data",
        description: "FAISS, Qdrant, PostgreSQL, MongoDB, Redis, ChromaDB, PineCone.",
      },
      {
        title: "Evaluation/Safety",
        description: "RAGAS, LangSmith, LLM-as-Judge, Guardrails, PII Detection.",
      },
      {
        title: "Infrastructure",
        description: "Docker, Kubernetes, AWS, GCP, CI/CD.",
      },
    ],
  },
];


