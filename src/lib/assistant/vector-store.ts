import fs from "fs";
import path from "path";
import { GoogleGenAI } from "@google/generative-ai";

export interface DocumentChunk {
  id: string;
  text: string;
  source: string;
  title: string;
  embedding?: number[];
}

const VECTOR_STORE_PATH = path.join(process.cwd(), "src/data/embeddings.json");

/** Helper to compute cosine similarity between two vectors */
export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/** Vector Store class for local RAG management */
export class LocalVectorStore {
  private chunks: DocumentChunk[] = [];
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.GOOGLE_GEMINI_API_KEY || "";
    this.loadStore();
  }

  private loadStore() {
    try {
      if (fs.existsSync(VECTOR_STORE_PATH)) {
        const fileContent = fs.readFileSync(VECTOR_STORE_PATH, "utf-8");
        this.chunks = JSON.parse(fileContent);
      }
    } catch (error) {
      console.error("Failed to load local vector store:", error);
      this.chunks = [];
    }
  }

  public saveStore(chunks: DocumentChunk[]) {
    try {
      const dirPath = path.dirname(VECTOR_STORE_PATH);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
      fs.writeFileSync(VECTOR_STORE_PATH, JSON.stringify(chunks, null, 2), "utf-8");
      this.chunks = chunks;
    } catch (error) {
      console.error("Failed to save local vector store:", error);
    }
  }

  // Cache-busted fetch embeddings from Google Gemini API
  public async getEmbedding(text: string): Promise<number[]> {
    if (!this.apiKey) {
      throw new Error("GOOGLE_GEMINI_API_KEY environment variable is missing");
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent?key=${this.apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "models/gemini-embedding-001",
          content: { parts: [{ text }] },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini embedding API error: ${response.statusText} - ${errText}`);
    }

    const data = await response.json();
    return data.embedding.values;
  }

  /** Run semantic similarity search over stored portfolio chunks */
  public async similaritySearch(queryText: string, topK: number = 4): Promise<DocumentChunk[]> {
    if (this.chunks.length === 0) {
      return [];
    }

    try {
      const queryEmbedding = await this.getEmbedding(queryText);
      
      const scored = this.chunks
        .map((chunk) => {
          const sim = chunk.embedding ? cosineSimilarity(queryEmbedding, chunk.embedding) : 0;
          return { ...chunk, score: sim };
        })
        .sort((a, b) => b.score - a.score);

      // Return top matching chunks
      return scored.slice(0, topK);
    } catch (error) {
      console.error("Error performing similarity search:", error);
      return [];
    }
  }
}
