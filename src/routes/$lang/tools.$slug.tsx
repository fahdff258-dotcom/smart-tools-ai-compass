import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ContentError, MissingContent } from "@/components/MissingContent";
import { findTool, toolDetails, toolSlug } from "@/lib/tool-details";
import { toolLastUpdated } from "@/lib/tools";
import { dictionaries, formatDate, isLang, useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/$lang/tools/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { const tool = findTool(params.slug); if (!tool) throw notFound(); return tool; },
  head: ({ loaderData, params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; const d = dictionaries[lang]; return loaderData ? pageHead(lang, loaderData.name, lang === "ar" ? loaderData.description : `${loaderData.name} — ${d.categories[loaderData.category]} · ${d.pricing[loaderData.pricing]}. ${d.home.sub}`, `/tools/${toolSlug(loaderData)}`) : { meta: [{ title: `${d.tool.missing} — SmartAI Hub` }, { name: "robots", content: "noindex" }] }; },
  component: ToolPage, errorComponent: ContentError, notFoundComponent: MissingContent,
});
function ToolPage() {
  const tool = Route.useLoaderData(); const details = toolDetails(tool);
  const lang = useLang(); const d = dictionaries[lang]; const t = d.tool;
  // Tool texts are Arabic until their translations are added.
  const ar = { lang: "ar", dir: "rtl" } as const;
  return <SiteLayout><article className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
    <Link to="/$lang" params={{ lang }} search={{ cat: tool.category }} className="text-sm text-primary">{t.crumb} / {d.categories[tool.category]}</Link>
    <div className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-9"><p className="mb-3 text-sm text-primary">{d.categories[tool.category]} · {d.pricing[tool.pricing]}</p><h1 dir="auto" className="mb-4 text-4xl font-extrabold">{tool.name}</h1><p {...ar} className="mb-4 text-lg leading-loose text-muted-foreground">{tool.description}</p>{d.content.arabicOnly && <p className="mb-4 text-xs text-muted-foreground">{d.content.arabicOnly}</p>}<p className="mb-6 text-sm text-muted-foreground">{t.updated} <time dateTime={toolLastUpdated(tool)}>{formatDate(toolLastUpdated(tool), lang)}</time></p><a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 font-semibold text-primary-foreground">{d.card.visit} <ExternalLink aria-hidden="true" className="size-4" /></a></div>
    <div className="mt-6 grid gap-6 sm:grid-cols-2"><section className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.features}</h2><ul {...ar} className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{details.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section><section className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.advantages}</h2><ul {...ar} className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{details.advantages.map(advantage => <li key={advantage}>{advantage}</li>)}</ul><p className="mt-4 text-xs leading-loose text-muted-foreground">{t.advNote}</p></section></div>
    <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.pricingInfo}</h2><p className="font-semibold text-primary">{d.pricing[tool.pricing]}</p>{tool.pricingNote ? <p {...ar} className="mt-3 leading-loose text-muted-foreground">{tool.pricingNote}</p> : <p className="mt-3 leading-loose text-muted-foreground">{tool.pricing === "paid" ? t.paidNote : t.freemiumNote}</p>}<p className="mt-3 leading-loose text-muted-foreground">{t.noAmount}</p><a href={tool.pricingSource} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-primary">{t.source} <ExternalLink aria-hidden="true" className="size-4" /></a></section>
    <section className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-6"><h2 className="mb-4 text-xl font-bold">{t.start}</h2><p {...ar} className="leading-loose">{tool.bestFor}</p><p className="mt-3 leading-loose text-muted-foreground">{t.startNote}</p><Link to="/$lang/blog/$slug" params={{ lang, slug: "choose-your-ai-tool" }} className="mt-4 inline-block text-primary">{t.guide}</Link></section>
  </article></SiteLayout>;
}
