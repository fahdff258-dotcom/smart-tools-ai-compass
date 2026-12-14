import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles } from "@/lib/articles";
import { ContentPage } from "@/components/ContentPage";
import { ContentError, MissingContent } from "@/components/MissingContent";
import { AdSlot } from "@/components/AdSlot";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/blog/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { const article = articles.find(item => item.slug === params.slug); if (!article) throw notFound(); return article; },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.title, loaderData.excerpt, `/blog/${loaderData.slug}`, "article") : { meta: [{ title: "المقال غير موجود — SmartAI Hub" }, { name: "robots", content: "noindex" }] },
  component: ArticlePage, errorComponent: ContentError, notFoundComponent: MissingContent,
});
function ArticlePage() { const article = Route.useLoaderData(); return <ContentPage title={article.title} intro={article.excerpt} sections={article.sections} midContent={<AdSlot id="article-inline" />}><AdSlot id="article-bottom" /><p className="mt-8 text-sm text-muted-foreground">إعداد: SmartAI Hub · محتوى إرشادي، وليس نصيحة متخصصة.</p><Link to="/blog" className="mt-6 inline-block text-primary">العودة إلى المدونة ←</Link></ContentPage>; }
