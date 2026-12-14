import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { articles } from "@/lib/articles";
import { dictionaries, isLang, useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/$lang/blog/")({ staticData: { sitemap: true }, head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; const t = dictionaries[lang].blog; return pageHead(lang, t.title, t.desc, "/blog"); }, component: Blog });
function Blog() {
  const lang = useLang(); const d = dictionaries[lang]; const t = d.blog;
  return <SiteLayout><section className="mx-auto max-w-6xl px-4 py-16"><p className="mb-3 text-sm text-primary">{t.kicker}</p><h1 className="mb-5 text-4xl font-extrabold">{t.h1} <span className="text-gradient-brand">SmartAI Hub</span></h1><p className="mb-4 text-lg leading-loose text-muted-foreground">{t.intro}</p>{d.content.arabicOnly && <p className="mb-10 text-sm text-muted-foreground">{d.content.arabicOnly}</p>}<div className="mt-6 grid gap-6 md:grid-cols-3">{articles.map(article => <article key={article.slug} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"><div lang="ar" dir="rtl" className="flex flex-1 flex-col"><span className="mb-5 text-sm font-semibold text-primary">{article.category}</span><h2 className="mb-4 text-xl font-bold leading-relaxed">{article.title}</h2><p className="mb-6 flex-1 leading-loose text-muted-foreground">{article.excerpt}</p></div><Link to="/$lang/blog/$slug" params={{ lang, slug: article.slug }} className="font-semibold text-primary">{t.read} →</Link></article>)}</div></section></SiteLayout>;
}
