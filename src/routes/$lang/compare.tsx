import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ToolLogo } from "@/components/ToolLogo";
import { dictionaries, isLang, useLang } from "@/lib/i18n";
import { featureDicts } from "@/lib/i18n-features";
import { pageHead } from "@/lib/page-head";
import { tools } from "@/lib/tools";
import { toolDetails, toolSlug } from "@/lib/tool-details";
import { localizeTool } from "@/lib/localized";
import { trackToolClick } from "@/lib/click-tracking";
import { MAX_COMPARE, parseCompare } from "@/lib/finder";

const slugs = tools.map(toolSlug);

export const Route = createFileRoute("/$lang/compare")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { tools?: string } => {
    const list = parseCompare(search["tools"], slugs);
    return list.length ? { tools: list.join(",") } : {};
  },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "en"; const t = featureDicts[lang].compare; return pageHead(lang, t.title, t.desc, "/compare"); },
  component: Compare,
});

function Compare() {
  const lang = useLang(); const d = dictionaries[lang]; const t = featureDicts[lang].compare;
  const navigate = Route.useNavigate();
  const selected = parseCompare(Route.useSearch().tools, slugs);
  const chosen = selected.map((s) => tools.find((x) => toolSlug(x) === s)).filter((x) => x !== undefined).map((x) => localizeTool(x, lang));
  const setSlot = (i: number, value: string) => {
    const next = [...selected]; if (value) next[i] = value; else next.splice(i, 1);
    const clean = [...new Set(next.filter(Boolean))].slice(0, MAX_COMPARE);
    void navigate({ to: ".", search: clean.length ? { tools: clean.join(",") } : {}, replace: true });
  };
  const cell = "border-t border-border p-3 align-top text-sm leading-relaxed";
  const rows: { label: string; render: (x: (typeof chosen)[number]) => ReactNode }[] = [
    { label: t.rows.category, render: (x) => d.categories[x.category] },
    { label: t.rows.pricing, render: (x) => <span className="font-semibold">{d.pricing[x.pricing]}</span> },
    { label: t.rows.arabic, render: (x) => (x.arabic ? t.yes : t.unknown) },
    { label: t.rows.noSignup, render: (x) => (x.noSignup ? t.yes : t.unknown) },
    { label: t.rows.bestFor, render: (x) => x.bestFor },
    { label: t.rows.features, render: (x) => <ul className="list-inside list-disc space-y-1">{toolDetails(x, lang).features.slice(1).map((f) => <li key={f}>{f}</li>)}</ul> },
    { label: t.rows.source, render: (x) => <a href={x.pricingSource} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary">{t.open} <ExternalLink aria-hidden="true" className="size-3.5" /></a> },
    { label: t.rows.site, render: (x) => <a href={x.url} onClick={() => trackToolClick(toolSlug(x))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary">{d.card.visit} <ExternalLink aria-hidden="true" className="size-3.5" /></a> },
  ];
  return <SiteLayout><section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
    <h1 className="mb-4 text-3xl font-extrabold sm:text-4xl">{t.title}</h1>
    <p className="mb-8 max-w-3xl leading-loose text-muted-foreground">{t.intro}</p>
    <div className="mb-8 grid gap-3 sm:grid-cols-3">
      {Array.from({ length: MAX_COMPARE }, (_, i) => (
        <label key={i} className="grid gap-1 text-sm">
          <span className="text-muted-foreground">{t.slot(i + 1)}</span>
          <select value={selected[i] ?? ""} disabled={i > selected.length} onChange={(e) => setSlot(i, e.target.value)} className="rounded-xl border border-border bg-card px-3 py-2.5 text-foreground disabled:opacity-50">
            <option value="">{t.none}</option>
            {tools.map((x) => { const s = toolSlug(x); return <option key={s} value={s} disabled={selected.includes(s) && selected[i] !== s}>{x.name}</option>; })}
          </select>
        </label>
      ))}
    </div>
    {chosen.length === 0 ? <p className="rounded-2xl border border-border bg-card p-8 text-center text-muted-foreground">{t.empty}</p> : (
      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[640px] border-collapse text-start">
          <thead><tr><th className="w-40 p-3" />{chosen.map((x) => <th key={x.name} scope="col" className="p-3 text-start"><Link to="/$lang/tools/$slug" params={{ lang, slug: toolSlug(x) }} className="inline-flex items-center gap-2 font-bold"><ToolLogo tool={x} size={28} />{x.name}</Link></th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.label}><th scope="row" className={`${cell} text-start font-semibold text-foreground`}>{r.label}</th>{chosen.map((x) => <td key={x.name} className={`${cell} text-muted-foreground`}>{r.render(x)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    )}
    <p className="mt-4 text-xs text-muted-foreground">{t.note}</p>
  </section></SiteLayout>;
}
