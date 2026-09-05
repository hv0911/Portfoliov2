import { NextResponse } from "next/server";
import { ingestPortfolioContent } from "@/lib/assistant/ingest";

// POST route handler to ingest and embed portfolio content
export async function POST(request: Request) {
  try {
    // Basic protection (optional API token checking)
    const { searchParams } = new URL(request.url);
    const secret = searchParams.get("secret");

    if (process.env.SANITY_API_TOKEN && secret !== process.env.SANITY_API_TOKEN) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const result = await ingestPortfolioContent();

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: `Ingestion completed successfully. Vector index updated with ${result.count} chunks.`,
    });
  } catch (error: unknown) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
