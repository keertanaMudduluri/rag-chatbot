import SourceCard, { Source } from "@/components/SourceCard";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  demoMode?: boolean;
};

type MessageBubbleProps = {
  message: ChatMessage;
};

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[92%] rounded-lg px-4 py-3 shadow-sm sm:max-w-[78%] ${
          isUser
            ? "bg-pine text-white"
            : "border border-ink/10 bg-white text-ink"
        }`}
      >
        <div className="whitespace-pre-wrap text-sm leading-6">{message.content}</div>

        {!isUser && message.demoMode ? (
          <p className="mt-3 rounded-md bg-gold/15 px-3 py-2 text-xs font-medium text-ink/75">
            Demo mode: no Gemini API key was found, so this answer was generated
            directly from retrieved document text.
          </p>
        ) : null}

        {!isUser && message.sources && message.sources.length > 0 ? (
          <div className="mt-4 grid gap-3">
            {message.sources.map((source, index) => (
              <SourceCard key={source.id} source={source} index={index} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
