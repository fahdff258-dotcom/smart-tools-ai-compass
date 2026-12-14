import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ToolCard } from "@/components/ToolCard";
import { isLang, useLang } from "@/lib/i18n";
import { featureDicts } from "@/lib/i18n-features";
import { pageHead } from "@/lib/page-head";
import { tools } from "@/lib/tools";
import { localizeTool } from "@/lib/localized";

export const Route = createFileRoute("/$lang/free-tools")({
  staticData: { sitemap: true },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "en"; const t = featureDicts[lang].free; return pageHead(lang, t.title, t.desc, "/free-tools"); },
  component: FreeTools,
});

function FreeTools() {
  const lang = useLang(); const t = featureDicts[lang].free;
  const local = tools.map((x) => localizeTool(x, lang));
  const fully = local.filter((x) => x.pricing === "free");
  const limited = local.filter((x) => x.pricing === "freemium");
  return <SiteLayout><section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
    <h1 className="mb-4 text-3xl font-extrabold sm:text-4xl">{t.title}</h1>
    <p className="mb-10 max-w-3xl leading-loose text-muted-foreground">{t.intro}</p>
    <h2 className="mb-4 text-2xl font-bold">{t.fullyT}</h2>
    {fully.length === 0 ? <p className="mb-12 rounded-2xl border border-border bg-card p-6 leading-loose text-muted-foreground">{t.fullyNone}</p> : <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{fully.map((x) => <ToolCard key={x.name} tool={x} />)}</div>}
    <h2 className="mb-4 text-2xl font-bold">{t.limitedT}</h2>
    <div className="mb-8 rounded-2xl border border-border bg-card p-6"><p className="mb-3 leading-loose">{t.limitedIntro(limited.length)}</p><ul className="list-inside list-disc space-y-2 leading-loose text-muted-foreground">{t.limits.map((l) => <li key={l}>{l}</li>)}</ul><p className="mt-3 text-sm text-muted-foreground">{t.check}</p></div>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{limited.map((x) => <ToolCard key={x.name} tool={x} />)}</div>
  </section></SiteLayout>;
}
