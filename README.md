# Harsh Verma — AI & Full Stack Engineer Portfolio 🚀

A production-grade, flagship portfolio website engineered to showcase senior-level AI systems design and full-stack development expertise. Built using **Next.js 15 (App Router)**, **TypeScript**, **Framer Motion**, and **Tailwind CSS**, with fully integrated dynamic content modeling via **Sanity CMS** and an embedded, zero-dependency, local vector search **RAG (Retrieval-Augmented Generation) AI Assistant**.

---

## 🌟 Core Features

### 1. RAG-Powered AI Assistant (`/api/assistant/chat`)
*   **Zero-Dependency Local Vector Store**: Implements a native cosine similarity search in `src/lib/assistant/vector-store.ts` to retrieve relevant portfolio context matches.
*   **Gemini 3.1 Flash Lite API**: Uses Google AI Studio free-tier constraints (`gemini-3.1-flash-lite` for streaming response generation and `gemini-embedding-001` for semantic embeddings).
*   **Stream-Safe Regex Parser**: Employs a custom, stream-safe regex tokenizer to extract candidates' text on-the-fly, bypassing pretty-print newline anomalies and preventing empty UI bubbles.

### 2. Technical Journal (`/blog` & `/blog/[slug]`)
*   A clean, read-focused typography grid loading case study articles directly from local markdown fallbacks or dynamic CMS feeds.
*   Automatic injection of Schema.org `BlogPosting` structured JSON-LD data for optimized search engine visibility.

### 3. Print-Optimized Interactive CV (`/resume`)
*   Fully responsive, highly polished web resume equipped with print CSS overrides.
*   Generates clean vector PDF layouts upon clicking **Print Resume / PDF**, seamlessly excluding visual web elements like the global navigation header, footers, and assistant chat drawer.

### 4. Dynamic Path Anchor Navigation
*   Features custom route path observers. Hash-link anchors (e.g. `/#about`, `/#projects`) automatically fallback to routing back to the homepage (`/`) when clicked from deep nested paths (like `/resume`), while maintaining smooth scroll triggers on the root index.

---

## 🛠️ Tech Stack

*   **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, Lucide React
*   **Animations**: Framer Motion (fade-up page templates, smooth scroll bounds)
*   **CMS / Headless**: Sanity CMS (`sanity-schemas/` setup ready for Sanity Studio compilation)
*   **Vector Search & AI**: Google Gemini API, local embeddings indexing pipeline

---

## 📂 Project Structure

```bash
├── sanity-schemas/           # Portable Sanity CMS document and object definitions
├── src/
│   ├── app/                  # Next.js App Router (pages, templates, layout)
│   │   ├── api/
│   │   │   ├── assistant/
│   │   │   │   ├── chat/     # RAG streaming generation endpoint
│   │   │   │   └── ingest/   # Local markdown content vectorization pipeline
│   │   │   └── contact/      # Contact email transmission logic
│   │   ├── blog/             # Technical journal listings and dynamic slug templates
│   │   └── resume/           # Print-ready CV view
│   ├── components/           # UI elements (sections, layouts, assistant)
│   ├── config/               # Site metadata and navigation lists (site.ts)
│   ├── data/                 # Vector JSON store (embeddings.json)
│   └── lib/                  # Cosine math, CMS queries, markdown data fallbacks
├── .env.example              # Configuration variables template
└── README.md                 # This file
```

---

## ⚡ Local Setup

### 1. Clone the repository and install dependencies
```bash
pnpm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the root directory:
```bash
# Sanity CMS config (optional)
NEXT_PUBLIC_SANITY_PROJECT_ID=ka2vxgat
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_sanity_token

# Google Gemini API
GOOGLE_GEMINI_API_KEY=your_gemini_api_key

# Email (Resend)
RESEND_API_KEY=your_resend_api_key

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Compile Vector Chunks (Ingestion)
Before utilizing the AI assistant, run the content parser to compile and embed all local project case studies into vectors:
```bash
# In Unix / Linux:
curl -X POST http://localhost:3000/api/assistant/ingest

# In Windows PowerShell:
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/assistant/ingest"
```
This script reads your bio, experience, and project descriptions, calls the `gemini-embedding-001` model, and saves the vectors to `src/data/embeddings.json`.

### 4. Start Development Server
```bash
pnpm dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the portfolio.

---

## 🚀 Production Deployment

Deploy the application seamlessly to **Vercel**:
1. Push this repository to GitHub.
2. Link the repository inside your Vercel Dashboard.
3. Configure your Environment Variables inside the Vercel Project settings.
4. Trigger a production build!
