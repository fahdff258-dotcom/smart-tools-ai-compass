import { Link } from "@tanstack/react-router";
import { toolSlug } from "@/lib/tool-details";
import { trackToolClick } from "@/lib/click-tracking";
import { ExternalLink, Lightbulb } from "lucide-react";
import { type PricingId, type Tool } from "@/lib/tools";
import { dictionaries, useLang } from "@/lib/i18n";
import { featureDicts } from "@/lib/i18n-features";
import { ToolLogo } from "./ToolLogo";

const pricingStyles: Record<PricingId, string> = {
  free: "border-pricing-free/25 bg-pricing-free/10 text-pricing-free",
  paid: "border-pricing-paid/25 bg-pricing-paid/10 text-pricing-paid",
  freemium: "border-pricing-freemium/25 bg-pricing-freemium/10 text-pricing-freemium",
};

export function ToolCard({ tool }: { tool: Tool }) {
  const lang = useLang(); const d = dictionaries[lang]; const f = featureDicts[lang];
  return (
    <article className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-primary/40">
      <div className="mb-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
        <ToolLogo tool={tool} />
        <div className="min-w-0"><h3 dir="auto" className="truncate text-lg font-bold leading-tight text-foreground">{tool.name}</h3><span className="mt-1 inline-block text-xs text-muted-foreground">{d.categories[tool.category]}</span></div>
        <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${pricingStyles[tool.pricing]}`}>
          {d.pricing[tool.pricing]}
        </span>
      </div>
      <p className="mb-4 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">{tool.description}</p>
      <div className="mb-4 flex items-start gap-2 rounded-xl border border-border bg-muted/50 p-3 text-sm leading-relaxed">
        <Lightbulb aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
        <p className="min-w-0 text-secondary-foreground"><span className="font-semibold">{d.card.bestFor}</span><span>{tool.bestFor}</span></p>
      </div>
      {tool.pricingNote && <p className="mb-4 text-xs leading-relaxed text-muted-foreground">{tool.pricingNote}</p>}
      <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2"><Link to="/$lang/tools/$slug" params={{ lang, slug: toolSlug(tool) }} className="rounded-xl border border-border px-4 py-2.5 text-center text-sm font-semibold text-foreground transition hover:border-primary/50 hover:bg-accent active:scale-[0.98]">{d.card.details}</Link><Link to="/$lang/compare" params={{ lang }} search={{ tools: toolSlug(tool) }} className="rounded-xl border border-border px-3 py-2.5 text-center text-sm text-muted-foreground transition hover:border-primary hover:text-foreground">{f.card.compare}</Link></div>
      <a
        href={tool.url}
        onClick={() => trackToolClick(toolSlug(tool))}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 active:scale-[0.98]"
      >
        {d.card.visit}
        <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
      </a>
    </article>
  );
}
