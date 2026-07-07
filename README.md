# RAG Knowledge Base Chatbot

A complete retrieval-augmented generation chatbot built with Next.js, TypeScript, Tailwind CSS, and the Google Gemini API. Users ask questions, the app searches a small local document knowledge base, retrieves the top matching chunks, and answers using only that retrieved context.

If `GEMINI_API_KEY` is not configured, the project still works in demo mode by returning an extractive answer from the retrieved source chunks.

## Features

- Clean responsive chatbot UI
- Chat history with user and assistant messages
- Loading state during retrieval and answer generation
- Clear chat button
- Local document knowledge base in the `data` folder
- Chunk-based keyword/BM25-style retrieval
- Top 3 source chunks shown with each answer
- Next.js API route at `/api/chat`
- Gemini-powered grounded answers when an API key is available
- Demo fallback answers when no Gemini key is present
- Beginner-friendly code and deployment-ready structure

## Tech Stack

- Frontend: Next.js App Router with TypeScript
- Styling: Tailwind CSS
- Backend: Next.js API route
- Retrieval: Local document chunking and keyword scoring
- LLM: Google Gemini API through `@google/generative-ai`
- Deployment: Vercel

## How Retrieval Works

1. Documents are stored as text files in the `data` folder.
2. The server loads the documents and splits them into small sentence-based chunks.
3. The user question is tokenized and compared with each chunk.
4. Chunks receive scores based on exact keyword matches, simple fuzzy/stem-like matches, and match diversity.
5. The top 3 relevant chunks are returned as sources.
6. If Gemini is configured, those chunks are sent to Gemini with a strict prompt that says to answer only from retrieved context.
7. If Gemini is not configured, the app returns a readable extractive answer from the retrieved chunks.

## Folder Structure

```text
rag-chatbot/
  app/
    api/
      chat/
        route.ts
    page.tsx
    layout.tsx
    globals.css
  components/
    ChatInterface.tsx
    MessageBubble.tsx
    SourceCard.tsx
  lib/
    documents.ts
    retrieval.ts
    gemini.ts
  data/
    ai.txt
    machine-learning.txt
    cloud-computing.txt
    cybersecurity.txt
    software-engineering.txt
  public/
  .env.example
  .gitignore
  next.config.js
  package.json
  postcss.config.js
  tailwind.config.ts
  tsconfig.json
  README.md
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Add Gemini API Key

1. Create a `.env.local` file in the project root.
2. Add your key:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

3. Restart the dev server:

```bash
npm run dev
```

Without this key, the app still works in demo mode.

## Deploy on Vercel

1. Push this project to GitHub.
2. Go to [Vercel](https://vercel.com).
3. Click **Add New Project**.
4. Import your GitHub repository.
5. Keep the default Next.js settings.
6. Optional: add `GEMINI_API_KEY` in **Project Settings > Environment Variables**.
7. Click **Deploy**.

## Example Questions

- How does retrieval augmented generation reduce hallucinations?
- What is the difference between supervised and unsupervised learning?
- Which cloud practices improve reliability?
- What should teams do to reduce cybersecurity risk?
- Why are tests and code reviews important in software engineering?
- What happens if the knowledge base does not contain the answer?

## Screenshots

Add screenshots here after running or deploying the project.

```text
Screenshot 1: Chat UI
Screenshot 2: Answer with sources
Screenshot 3: Vercel deployment
```

## Notes for Submission

This project is designed for internship or academic submission. It uses a simple local knowledge base so no external database is required. Gemini is optional for live generation, and the fallback mode keeps the demo functional even without paid services.
