export type Source = {
  id: string;
  title: string;
  filename: string;
  content: string;
  score: number;
};

type SourceCardProps = {
  source: Source;
  index: number;
};

export default function SourceCard({ source, index }: SourceCardProps) {
  return (
    <article className="rounded-md border border-ink/10 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">
            Source {index + 1}
          </p>
          <h3 className="mt-1 text-sm font-bold text-ink">{source.title}</h3>
        </div>
        <span className="rounded-full bg-mist px-2 py-1 text-xs font-medium text-pine">
          {Math.round(source.score)} pts
        </span>
      </div>
      <p className="line-clamp-4 text-sm leading-6 text-ink/72">{source.content}</p>
      <p className="mt-3 text-xs text-ink/50">{source.filename}</p>
    </article>
  );
}
