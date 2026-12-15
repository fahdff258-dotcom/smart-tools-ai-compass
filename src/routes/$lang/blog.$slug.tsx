import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articlesFor } from "@/lib/localized";
import { ContentPage } from "@/components/ContentPage";
import { ContentError, MissingContent } from "@/components/MissingContent";
import { AdSlot } from "@/components/AdSlot";
import { dictionaries, isLang, useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { featureDicts } from "@/lib/i18n-features";
import { relatedTools } from "@/lib/article-related";
import { tools } from "@/lib/tools";
import { localizeTool } from "@/lib/localized";
import { ToolCard } from "@/components/ToolCard";
export const Route = createFileRoute("/$lang/blog/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { const article = articlesFor(isLang(params.lang) ? params.lang : "en").find(item => item.slug === params.slug); if (!article) throw notFound(); return article; },
  head: ({ loaderData, params }) => { const lang = isLang(params.lang) ? params.lang : "en"; return loaderData ? pageHead(lang, loaderData.title, loaderData.excerpt, `/blog/${loaderData.slug}`, "article", [{ name: dictionaries[lang].nav.home, path: "" }, { name: dictionaries[lang].nav.blog, path: "/blog" }, { name: loaderData.title, path: `/blog/${loaderData.slug}` }]) : { meta: [{ title: `${dictionaries[lang].blog.missing} — SmartAI Hub` }, { name: "robots", content: "noindex" }] }; },
  component: ArticlePage, errorComponent: ContentError, notFoundComponent: MissingContent,
});
function ArticlePage() { const article = Route.useLoaderData(); const lang = useLang(); const t = dictionaries[lang].blog; const related = (relatedTools[article.slug] ?? []).map((n) => tools.find((x) => x.name === n)).filter((x) => x !== undefined).map((x) => localizeTool(x, lang)); return <ContentPage title={article.title} intro={article.excerpt} sections={article.sections} midContent={<AdSlot id="article-inline" />}><AdSlot id="article-bottom" />{related.length > 0 && <section className="mt-10"><h2 className="mb-5 text-2xl font-bold">{featureDicts[lang].guides.related}</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((x) => <ToolCard key={x.name} tool={x} />)}</div></section>}<p className="mt-8 text-sm text-muted-foreground">{t.byline}</p><Link to="/$lang/blog" params={{ lang }} className="mt-6 inline-block text-primary">{t.back}</Link></ContentPage>; }
