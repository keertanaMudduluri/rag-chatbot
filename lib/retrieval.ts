import { KnowledgeDocument, loadDocuments } from "@/lib/documents";

export type DocumentChunk = {
  id: string;
  documentId: string;
  title: string;
  filename: string;
  content: string;
  score: number;
};

const stopWords = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "for",
  "from",
  "how",
  "in",
  "is",
  "it",
  "of",
  "on",
  "or",
  "that",
  "the",
  "this",
  "to",
  "what",
  "when",
  "where",
  "which",
  "who",
  "why",
  "with"
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 2 && !stopWords.has(token));
}

function splitIntoChunks(document: KnowledgeDocument): DocumentChunk[] {
  const sentences = document.content
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);

  const chunks: DocumentChunk[] = [];
  const chunkSize = 3;

  for (let index = 0; index < sentences.length; index += chunkSize) {
    const content = sentences.slice(index, index + chunkSize).join(" ");
    chunks.push({
      id: `${document.id}-${chunks.length + 1}`,
      documentId: document.id,
      title: document.title,
      filename: document.filename,
      content,
      score: 0
    });
  }

  return chunks;
}

function scoreChunk(queryTokens: string[], chunk: DocumentChunk): number {
  const chunkTokens = tokenize(`${chunk.title} ${chunk.content}`);
  if (queryTokens.length === 0 || chunkTokens.length === 0) return 0;

  const chunkTokenCounts = new Map<string, number>();
  for (const token of chunkTokens) {
    chunkTokenCounts.set(token, (chunkTokenCounts.get(token) ?? 0) + 1);
  }

  let score = 0;
  for (const queryToken of queryTokens) {
    const frequency = chunkTokenCounts.get(queryToken) ?? 0;
    if (frequency > 0) {
      score += 10 + frequency * 2;
    }

    // Small fuzzy boost for simple stem-like matches such as "secure" and "security".
    for (const chunkToken of Array.from(chunkTokenCounts.keys())) {
      if (
        chunkToken !== queryToken &&
        (chunkToken.startsWith(queryToken) || queryToken.startsWith(chunkToken))
      ) {
        score += 3;
      }
    }
  }

  const uniqueMatches = new Set(
    queryTokens.filter((token) => chunkTokenCounts.has(token))
  ).size;
  score += uniqueMatches * 6;
  score += Math.min(chunk.content.length / 140, 4);

  return score;
}

export function getAllChunks(): DocumentChunk[] {
  return loadDocuments().flatMap(splitIntoChunks);
}

export function retrieveRelevantChunks(query: string, limit = 3): DocumentChunk[] {
  const queryTokens = tokenize(query);

  return getAllChunks()
    .map((chunk) => ({
      ...chunk,
      score: scoreChunk(queryTokens, chunk)
    }))
    .filter((chunk) => chunk.score >= 12)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function buildContext(chunks: DocumentChunk[]): string {
  return chunks
    .map(
      (chunk, index) =>
        `[Source ${index + 1}: ${chunk.title} (${chunk.filename})]\n${chunk.content}`
    )
    .join("\n\n");
}

export function createExtractiveAnswer(question: string, chunks: DocumentChunk[]): string {
  if (chunks.length === 0) {
    return "I could not find enough information in the knowledge base to answer that question. Try asking about AI, machine learning, cloud computing, cybersecurity, or software engineering.";
  }

  const sourceList = chunks.map((chunk) => chunk.title).join(", ");
  const extractedPoints = chunks
    .map((chunk) => `- ${chunk.content} [${chunk.title}]`)
    .join("\n");

  return `Based on the retrieved knowledge base sources (${sourceList}), here is the most relevant information I found for: "${question}"\n\n${extractedPoints}\n\nThis answer only uses the retrieved document text.`;
}
