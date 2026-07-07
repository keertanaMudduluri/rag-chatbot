"use client";

import { FormEvent, useRef, useState } from "react";
import MessageBubble, { ChatMessage } from "@/components/MessageBubble";
import { Source } from "@/components/SourceCard";

type ChatResponse = {
  answer: string;
  sources: Source[];
  demoMode: boolean;
};

const starterQuestions = [
  "How does retrieval augmented generation reduce hallucinations?",
  "What is the difference between supervised and unsupervised learning?",
  "Which cloud practices improve reliability?",
  "What should teams do to reduce cybersecurity risk?"
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! Ask a question about the local knowledge base. I will retrieve the most relevant chunks and answer with sources."
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function sendQuestion(questionText?: string) {
    const question = (questionText ?? input).trim();
    if (!question || isLoading) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error ?? "The chat request failed.");
      }

      const data = (await response.json()) as ChatResponse;
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.answer,
        sources: data.sources,
        demoMode: data.demoMode
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (error) {
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error instanceof Error
            ? `Sorry, something went wrong: ${error.message}`
            : "Sorry, something went wrong while answering."
      };
      setMessages((current) => [...current, assistantMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendQuestion();
  }

  function clearChat() {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Chat cleared. Ask another question and I will search the document knowledge base again."
      }
    ]);
    setInput("");
    inputRef.current?.focus();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <section className="flex min-h-[620px] flex-col rounded-lg border border-white/70 bg-white/75 shadow-soft backdrop-blur">
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3 sm:px-5">
          <div>
            <h2 className="text-base font-bold text-ink">Chat</h2>
            <p className="text-xs text-ink/55">Answers are grounded in retrieved chunks.</p>
          </div>
          <button
            type="button"
            onClick={clearChat}
            className="rounded-md border border-ink/15 bg-white px-3 py-2 text-sm font-semibold text-ink transition hover:border-coral hover:text-coral focus:outline-none focus:ring-2 focus:ring-coral/30"
          >
            Clear chat
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {isLoading ? (
            <div className="flex justify-start">
              <div className="rounded-lg border border-ink/10 bg-white px-4 py-3 text-sm text-ink/70 shadow-sm">
                Searching documents and drafting an answer...
              </div>
            </div>
          ) : null}
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-ink/10 bg-white/85 p-3 sm:p-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about AI, ML, cloud, cybersecurity, or software engineering..."
              className="min-h-12 flex-1 rounded-md border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink/38 focus:border-pine focus:ring-3 focus:ring-pine/15"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || input.trim().length === 0}
              className="min-h-12 rounded-md bg-coral px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#d85f42] focus:outline-none focus:ring-2 focus:ring-coral/35 disabled:cursor-not-allowed disabled:bg-ink/25"
            >
              Send
            </button>
          </div>
        </form>
      </section>

      <aside className="rounded-lg border border-white/70 bg-white/75 p-5 shadow-soft backdrop-blur">
        <h2 className="text-base font-bold text-ink">Try these questions</h2>
        <div className="mt-4 grid gap-2">
          {starterQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => void sendQuestion(question)}
              disabled={isLoading}
              className="rounded-md border border-ink/10 bg-white px-3 py-3 text-left text-sm leading-5 text-ink/78 transition hover:border-pine hover:text-pine focus:outline-none focus:ring-2 focus:ring-pine/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {question}
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-md border border-pine/15 bg-mist p-4">
          <h3 className="text-sm font-bold text-pine">How it works</h3>
          <p className="mt-2 text-sm leading-6 text-ink/68">
            Each question is scored against local document chunks. The API sends
            the top matches to Gemini with a strict grounding prompt, or creates
            a fallback answer from the chunks when no key is configured.
          </p>
        </div>
      </aside>
    </div>
  );
}
