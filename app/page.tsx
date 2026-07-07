import ChatInterface from "@/components/ChatInterface";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex flex-col gap-4 rounded-lg border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-pine">
              Retrieval-Augmented Generation
            </p>
            <h1 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
              Knowledge Base Chatbot
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/70 sm:text-base">
              Ask questions about AI, machine learning, cloud computing, cybersecurity,
              and software engineering. The assistant retrieves relevant document
              chunks first, then answers with cited sources.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-ink/70 sm:min-w-72">
            <div className="rounded-md border border-pine/15 bg-mist px-3 py-2">
              <strong className="block text-lg text-pine">5</strong>
              Docs
            </div>
            <div className="rounded-md border border-coral/15 bg-white px-3 py-2">
              <strong className="block text-lg text-coral">3</strong>
              Sources
            </div>
            <div className="rounded-md border border-gold/25 bg-white px-3 py-2">
              <strong className="block text-lg text-ink">0</strong>
              Database
            </div>
          </div>
        </header>

        <ChatInterface />
      </section>
    </main>
  );
}
