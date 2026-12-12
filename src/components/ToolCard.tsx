import { categoryName, type Tool } from "@/lib/tools";

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="min-w-0 truncate text-xl font-bold text-foreground">{tool.name}</h3>
        <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
          {categoryName(tool.category)}
        </span>
      </div>
      <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">{tool.description}</p>
      <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
      >
        زيارة الموقع الرسمي ↗
      </a>
    </article>
  );
}
