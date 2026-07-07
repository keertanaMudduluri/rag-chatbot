import { NextRequest, NextResponse } from "next/server";
import { generateAnswer } from "@/lib/gemini";
import { retrieveRelevantChunks } from "@/lib/retrieval";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { question?: unknown };
    const question = typeof body.question === "string" ? body.question.trim() : "";

    if (!question) {
      return NextResponse.json(
        { error: "Please provide a question." },
        { status: 400 }
      );
    }

    const chunks = retrieveRelevantChunks(question, 3);

    if (chunks.length === 0) {
      return NextResponse.json({
        answer:
          "I could not find enough information in the knowledge base to answer that question. Try asking about AI, machine learning, cloud computing, cybersecurity, or software engineering.",
        sources: [],
        demoMode: !process.env.GEMINI_API_KEY
      });
    }

    const { answer, demoMode } = await generateAnswer(question, chunks);

    return NextResponse.json({
      answer,
      sources: chunks,
      demoMode
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Something went wrong while processing the chat request." },
      { status: 500 }
    );
  }
}
