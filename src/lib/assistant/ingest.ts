import { LocalVectorStore, type DocumentChunk } from "./vector-store";
import { getHeroData, getAboutData, getExperienceData, getSkillsData, getProjectsData } from "../sanity/queries";

export async function ingestPortfolioContent(): Promise<{ success: boolean; count: number; error?: string }> {
  try {
    const vectorStore = new LocalVectorStore();

    // Fetch live content (falls back to local static data automatically if CMS is not configured)
    const hero = await getHeroData();
    const about = await getAboutData();
    const experience = await getExperienceData();
    const skills = await getSkillsData();
    const projects = await getProjectsData();

    const rawChunks: Omit<DocumentChunk, "embedding">[] = [];

    // 1. Ingest Hero & Biography Profile
    rawChunks.push({
      id: "chunk-biography",
      source: "Biography & Introduction",
      title: "Who is Harsh Verma?",
      text: `Harsh Verma is an AI Engineer and Full Stack Developer with 3.5+ years of professional experience. 
Headline: ${hero.headline}
Title: ${hero.subtitle}
Summary: ${hero.description}
Role typewriters: ${hero.roles.join(", ")}
Detailed Bio: ${about.bio}
Stats: ${about.stats.map((s) => `${s.label}: ${s.value}`).join(", ")}
Core focus areas: ${about.focusAreas.join(", ")}`,
    });

    // 2. Ingest Skills Stack
    const skillsList = skills.map((s) => s.name).join(", ");
    rawChunks.push({
      id: "chunk-skills",
      source: "Technology Stack",
      title: "Harsh Verma's Skill Set",
      text: `Harsh Verma's technical skills and stack grouped by category:
- Languages: Python, SQL, TypeScript, JavaScript
- AI/LLM: RAG, LLMs, Multi-Agent Systems, LangGraph, MCP, Embeddings, Reranking, VLMs
- Frameworks: FastAPI, LangChain, Flask, Node.js, CrewAI
- Models/Serving: OpenAI, Anthropic, Ollama, vLLM
- Vector/Data: FAISS, Qdrant, PostgreSQL, MongoDB, Redis, ChromaDB, PineCone
- Evaluation/Safety: RAGAS, LangSmith, LLM-as-Judge, Guardrails, PII Detection
- Infrastructure: Docker, Kubernetes, AWS, GCP, CI/CD
All technical skills: ${skillsList}`,
    });

    // 3. Ingest Experience timeline
    experience.forEach((exp, i) => {
      rawChunks.push({
        id: `chunk-experience-${i}`,
        source: "Professional Experience",
        title: `${exp.role} at ${exp.company}`,
        text: `Harsh Verma's role as ${exp.role} at ${exp.company} (${exp.period}).
Company Details: ${exp.companyDescription || ""}
Overview: ${exp.description}
Key accomplishments and responsibilities:
${exp.achievements.map((ach) => `- ${ach}`).join("\n")}
Technologies utilized: ${exp.techStack.join(", ")}`,
      });
    });

    // 4. Ingest Projects & Case Studies
    projects.forEach((proj, i) => {
      rawChunks.push({
        id: `chunk-project-${proj.slug}-${i}`,
        source: proj.category === "lab" ? "AI Laboratory Experiment" : "Featured Case Study",
        title: proj.title,
        text: `Project Name: ${proj.title}
Category: ${proj.category === "lab" ? "Personal AI Lab Project" : "Enterprise Case Study"}
Overview: ${proj.overview}
${proj.problem ? `Problem Statement: ${proj.problem}` : ""}
Key Responsibilities:
${proj.responsibilities.map((r) => `- ${r}`).join("\n")}
Tech Stack: ${proj.techStack.join(", ")}
${proj.challenges?.length ? `Engineering Challenges faced:\n${proj.challenges.map((c) => `- ${c}`).join("\n")}` : ""}
${proj.decisions?.length ? `Technical Decisions & Rationale:\n${proj.decisions.map((d) => `- ${d}`).join("\n")}` : ""}
${proj.lessonsLearned?.length ? `Lessons Learned:\n${proj.lessonsLearned.map((l) => `- ${l}`).join("\n")}` : ""}`,
      });
    });

    // Compute embeddings in parallel batches to respect rate limits
    console.log(`[Ingest] Ingesting ${rawChunks.length} chunks into local vector database...`);
    const processedChunks: DocumentChunk[] = [];

    for (const chunk of rawChunks) {
      console.log(`[Ingest] Generating embedding for: ${chunk.title}`);
      const embedding = await vectorStore.getEmbedding(chunk.text);
      processedChunks.push({
        ...chunk,
        embedding,
      });
      // Short sleep to avoid rate limits
      await new Promise((r) => setTimeout(r, 100));
    }

    vectorStore.saveStore(processedChunks);
    return { success: true, count: processedChunks.length };
  } catch (error: unknown) {
    console.error("[Ingest] Ingestion pipeline failed:", error);
    return { success: false, count: 0, error: (error as Error).message || String(error) };
  }
}
