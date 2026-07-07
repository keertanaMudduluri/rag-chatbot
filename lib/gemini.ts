import { GoogleGenerativeAI } from "@google/generative-ai";
import { DocumentChunk, buildContext, createExtractiveAnswer } from "@/lib/retrieval";

export type AnswerResult = {
  answer: string;
  demoMode: boolean;
};

export async function generateAnswer(
  question: string,
  chunks: DocumentChunk[]
): Promise<AnswerResult> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      answer: createExtractiveAnswer(question, chunks),
      demoMode: true
    };
  }

  const context = buildContext(chunks);
  const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
    model: "gemini-1.5-flash"
  });

  const prompt = `You are a careful retrieval-augmented chatbot.

Rules:
- Answer only using the retrieved context below.
- Do not use outside knowledge.
- If the context does not contain enough information, say that the knowledge base does not contain enough information.
- Include citations using the source title in square brackets, for example [Artificial Intelligence].
- Be concise, clear, and beginner-friendly.

Retrieved context:
${context}

User question:
${question}

Answer:`;

  try {
    const result = await model.generateContent(prompt);
    const answer = result.response.text().trim();

    return {
      answer:
        answer ||
        "The knowledge base does not contain enough information to answer that question.",
      demoMode: false
    };
  } catch (error) {
    console.error("Gemini generation failed:", error);
    return {
      answer:
        "Gemini was unavailable, so I used the retrieved context directly.\n\n" +
        createExtractiveAnswer(question, chunks),
      demoMode: true
    };
  }
}
