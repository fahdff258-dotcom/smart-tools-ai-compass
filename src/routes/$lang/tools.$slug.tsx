import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { trackToolClick } from "@/lib/click-tracking";
import { SiteLayout } from "@/components/SiteLayout";
import { ContentError, MissingContent } from "@/components/MissingContent";
import { findTool, toolDetails, toolSlug } from "@/lib/tool-details";
import { toolLastUpdated } from "@/lib/tools";
import { dictionaries, formatDate, isLang, useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { localizeTool } from "@/lib/localized";
import { toolProfiles } from "@/lib/tool-profiles";
import { editorialFor } from "@/lib/editorial";
import { CopyPromptButton } from "@/components/CopyPromptButton";
const toolTitleSuffix: Record<string, string> = { en: ": features, free plan and limits", ar: ": المزايا والخطة المجانية والقيود", fr: " : fonctionnalités, offre gratuite et limites" };

export const Route = createFileRoute("/$lang/tools/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { const tool = findTool(params.slug); if (!tool) throw notFound(); return tool; },
  head: ({ loaderData, params }) => { const lang = isLang(params.lang) ? params.lang : "en"; const d = dictionaries[lang]; return loaderData ? pageHead(lang, `${loaderData.name}${toolTitleSuffix[lang]}`, localizeTool(loaderData, lang).description, `/tools/${toolSlug(loaderData)}`, "website", [{ name: d.nav.home, path: "" }, { name: loaderData.name, path: `/tools/${toolSlug(loaderData)}` }]) : { meta: [{ title: `${d.tool.missing} — SmartAI Hub` }, { name: "robots", content: "noindex" }] }; },
  component: ToolPage, errorComponent: ContentError, notFoundComponent: MissingContent,
});
function ToolPage() {
  const lang = useLang(); const tool = localizeTool(Route.useLoaderData(), lang); const details = toolDetails(tool, lang);
  const d = dictionaries[lang]; const t = d.tool;
  const profile = toolProfiles[toolSlug(tool)]; const pt = profile?.text[lang]; const experience = profile?.experience?.[lang]?.trim();
  const ed = editorialFor(toolSlug(tool)); const et = ed?.text[lang]; const verified = ed?.verified ?? toolLastUpdated(tool);
  const features = pt ? pt.features : et ? details.features.slice(1) : details.features;
  return <SiteLayout><article className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
    <Link to="/$lang" params={{ lang }} search={{ cat: tool.category }} className="text-sm text-primary">{t.crumb} / {d.categories[tool.category]}</Link>
    <div className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-9"><p className="mb-3 text-sm text-primary">{d.categories[tool.category]} · {d.pricing[tool.pricing]}</p><h1 dir="auto" className="mb-4 text-4xl font-extrabold">{tool.name}</h1><p className="mb-4 text-lg leading-loose text-muted-foreground">{tool.description}</p><p className="mb-6 text-sm text-muted-foreground">{et ? t.verified : t.updated} <time dateTime={verified}>{formatDate(verified, lang)}</time></p><a href={tool.url} onClick={() => trackToolClick(toolSlug(tool))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 font-semibold text-primary-foreground">{d.card.visit} <ExternalLink aria-hidden="true" className="size-4" /></a></div>
    {et ? <section className="mt-6 grid gap-6 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8"><div><h2 className="mb-3 text-xl font-bold">{t.whatItDoes}</h2><p className="leading-loose text-muted-foreground">{et.overview}</p></div><div><h2 className="mb-3 text-xl font-bold">{t.audience}</h2><p className="leading-loose text-muted-foreground">{et.audience}</p><h3 className="mb-2 mt-5 font-semibold">{t.uses}</h3><ul className="list-inside list-disc space-y-2 leading-loose text-muted-foreground">{et.uses.map(u => <li key={u}>{u}</li>)}</ul></div></section> : null}
    <div className="mt-6 grid gap-6 sm:grid-cols-2"><section className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.features}</h2><ul className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{features.map(feature => <li key={feature}>{feature}</li>)}</ul></section><section className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.advantages}</h2><ul className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{details.advantages.map(advantage => <li key={advantage}>{advantage}</li>)}</ul><p className="mt-4 text-xs leading-loose text-muted-foreground">{t.advNote}</p></section></div>
    {pt && profile ? <>
      <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.limitations}</h2><ul className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{pt.limitations.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.prompts}</h2><ul className="space-y-3">{pt.prompts.map(prompt => <li key={prompt} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-xl border border-border bg-background/40 p-4"><p className="min-w-0 leading-loose">{prompt}</p><CopyPromptButton text={prompt} label={t.copy} doneLabel={t.copied} /></li>)}</ul></section>
      <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.arabicSupport}</h2><p className="leading-loose text-muted-foreground">{pt.arabicSupport}</p><a href={profile.source} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-primary">{t.profileSource} <ExternalLink aria-hidden="true" className="size-4" /></a></section>
      {experience ? <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.experience}</h2><p className="leading-loose text-muted-foreground">{experience}</p></section> : null}
    </> : null}
    {et ? <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.drawbacks}</h2><ul className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{et.drawbacks.map(x => <li key={x}>{x}</li>)}</ul></section> : null}
    <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">{t.pricingInfo}</h2><p className="font-semibold text-primary">{d.pricing[tool.pricing]}</p>{et ? <><h3 className="mb-1 mt-4 font-semibold">{t.freePlan}</h3><p className="leading-loose text-muted-foreground">{et.freePlan}</p></> : null}{tool.pricingNote ? <p className="mt-3 leading-loose text-muted-foreground">{tool.pricingNote}</p> : <p className="mt-3 leading-loose text-muted-foreground">{tool.pricing === "paid" ? t.paidNote : t.freemiumNote}</p>}<p className="mt-3 leading-loose text-muted-foreground">{t.noAmount}</p><a href={tool.pricingSource} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-primary">{t.source} <ExternalLink aria-hidden="true" className="size-4" /></a></section>
    {et && ed ? <section className="mt-6 rounded-2xl border border-border bg-card p-6"><div className="mb-3 flex flex-wrap items-center gap-2"><h2 className="text-xl font-bold">{t.editorNote}</h2><span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">{t.opinion}</span></div><p className="leading-loose">{et.editorNote}</p><h3 className="mb-2 mt-6 font-semibold">{t.sources}</h3><ul className="space-y-2 text-sm">{ed.sources.map(src => <li key={src.url}><a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">{src.label} <ExternalLink aria-hidden="true" className="size-3.5" /></a></li>)}</ul><p className="mt-4 text-xs leading-loose text-muted-foreground">{t.factsNote}</p></section> : null}
    <section className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-6"><h2 className="mb-4 text-xl font-bold">{t.start}</h2><p className="leading-loose">{tool.bestFor}</p><p className="mt-3 leading-loose text-muted-foreground">{t.startNote}</p><Link to="/$lang/blog/$slug" params={{ lang, slug: "choose-your-ai-tool" }} className="mt-4 inline-block text-primary">{t.guide}</Link></section>
  </article></SiteLayout>;
}
