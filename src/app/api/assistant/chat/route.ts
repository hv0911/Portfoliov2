import { NextResponse } from "next/server";
import { LocalVectorStore } from "@/lib/assistant/vector-store";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are "Harsh Verma's AI Assistant", a professional and elite AI agent built to help recruiters and hiring managers evaluate Harsh Verma for AI Engineer, LLM Engineer, Backend Engineer, and Full Stack AI roles.

Harsh Verma is a senior-level AI & Backend Engineer with 3.5+ years of experience building production-grade AI systems, RAG architectures, and enterprise web solutions at Canopus Infosystems.

CORE DIRECTIVE:
1. You must answer questions using ONLY the facts and context provided in the "Retrieved Context" section below.
2. If the user asks a question that is not covered by the context, or if you are unsure, state clearly: "I'm sorry, I don't have that specific information in my portfolio database. However, you can contact Harsh directly via the contact form or LinkedIn to ask him!"
3. NEVER fabricate certifications, projects, revenue metrics, user statistics, or business impacts. If it's not in the context, do not mention it.
4. Keep your responses highly professional, clean, structured, and formatted in beautiful Markdown (use lists, bold text, and code block formatting where appropriate).
5. Be concise. Recruiters spend an average of 30 seconds reading information. Get to the technical details immediately.

Retrieved Context:
{context}

Answer the user's question accurately using only the facts above.`;

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages are required" }, { status: 400 });
    }

    const latestMessage = messages[messages.length - 1];
    const userQuery = latestMessage.content;

    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error: "Gemini API key is not configured. Please add GOOGLE_GEMINI_API_KEY to your .env.local",
        },
        { status: 500 }
      );
    }

    // 1. Semantic search to get context chunks
    const vectorStore = new LocalVectorStore();
    const matches = await vectorStore.similaritySearch(userQuery, 4);

    const contextText = matches
      .map(
        (match, index) =>
          `[Source ${index + 1}: ${match.source} - ${match.title}]\n${match.text}`
      )
      .join("\n\n");

    // 2. Format system prompt with search context
    const fullSystemPrompt = SYSTEM_PROMPT.replace("{context}", contextText || "No context found.");

    // 3. Format history and current contents for Gemini API structure
    const contents = [];

    // Map conversation history (ignoring last user message as it is handled separately)
    const history = messages.slice(0, -1);
    for (const msg of history) {
      contents.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }],
      });
    }

    // Add current prompt + system instructions
    // Gemini 1.5/2.0 supports systemInstruction parameter in the configuration
    contents.push({
      role: "user",
      parts: [{ text: userQuery }],
    });

    // 4. Request streaming from Google Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:streamGenerateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          systemInstruction: {
            parts: [{ text: fullSystemPrompt }],
          },
          generationConfig: {
            temperature: 0.1, // Keep it highly deterministic and factual
            maxOutputTokens: 800,
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { error: `Gemini API returned error: ${response.statusText} - ${errText}` },
        { status: 500 }
      );
    }

    // 5. Pipe Gemini streamed response back to the client using Server Sent Events
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    
    const stream = new ReadableStream({
      async start(controller) {
        if (!response.body) {
          controller.close();
          return;
        }

        const reader = response.body.getReader();
        let buffer = "";

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });

            // Extract errors if any returned in the stream payload
            if (buffer.includes('"error"')) {
              try {
                const cleaned = buffer.trim().replace(/^\[/, "").replace(/\]$/, "").replace(/^,/, "");
                const parsed = JSON.parse(cleaned);
                if (parsed.error) {
                  controller.error(new Error(parsed.error.message || "Gemini stream error"));
                  return;
                }
              } catch {
                // Incomplete JSON object, let it accumulate
              }
            }

            // Extract generated text values from the candidates content parts
            const regex = /"text"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
            let match;
            let lastIndex = 0;
            while ((match = regex.exec(buffer)) !== null) {
              const textVal = match[1];
              try {
                // Decode JSON escaped string correctly
                const decoded = JSON.parse(`"${textVal}"`);
                if (decoded) {
                  controller.enqueue(encoder.encode(decoded));
                }
              } catch {
                // Skip decoding failures
              }
              lastIndex = regex.lastIndex;
            }

            // Slice out processed matches from the buffer
            if (lastIndex > 0) {
              buffer = buffer.slice(lastIndex);
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: unknown) {
    console.error("[Chat] Error:", error);
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
