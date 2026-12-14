import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articlesFor } from "@/lib/localized";
import { ContentPage } from "@/components/ContentPage";
import { ContentError, MissingContent } from "@/components/MissingContent";
import { AdSlot } from "@/components/AdSlot";
import { dictionaries, isLang, useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/$lang/blog/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { const article = articlesFor(isLang(params.lang) ? params.lang : "ar").find(item => item.slug === params.slug); if (!article) throw notFound(); return article; },
  head: ({ loaderData, params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; return loaderData ? pageHead(lang, loaderData.title, loaderData.excerpt, `/blog/${loaderData.slug}`, "article") : { meta: [{ title: `${dictionaries[lang].blog.missing} — SmartAI Hub` }, { name: "robots", content: "noindex" }] }; },
  component: ArticlePage, errorComponent: ContentError, notFoundComponent: MissingContent,
});
function ArticlePage() { const article = Route.useLoaderData(); const lang = useLang(); const t = dictionaries[lang].blog; return <ContentPage title={article.title} intro={article.excerpt} sections={article.sections} midContent={<AdSlot id="article-inline" />}><AdSlot id="article-bottom" /><p className="mt-8 text-sm text-muted-foreground">{t.byline}</p><Link to="/$lang/blog" params={{ lang }} className="mt-6 inline-block text-primary">{t.back}</Link></ContentPage>; }
