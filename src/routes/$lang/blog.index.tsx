import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { dictionaries, isLang, useLang } from "@/lib/i18n";
import { featureDicts } from "@/lib/i18n-features";
import { pageHead } from "@/lib/page-head";
import { articlesFor } from "@/lib/localized";

type GuideSearch = { q?: string | undefined; cat?: string | undefined };
export const Route = createFileRoute("/$lang/blog/")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): GuideSearch => {
    const out: GuideSearch = {};
    if (typeof s["q"] === "string" && s["q"]) out.q = s["q"];
    if (typeof s["cat"] === "string" && s["cat"]) out.cat = s["cat"];
    return out;
  },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; const t = dictionaries[lang].blog; return pageHead(lang, t.title, t.desc, "/blog"); },
  component: Blog,
});

const chip = (on: boolean) => `rounded-full border px-4 py-2 text-sm transition ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`;

function Blog() {
  const lang = useLang(); const t = dictionaries[lang].blog; const g = featureDicts[lang].guides;
  const { q = "", cat = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const all = articlesFor(lang);
  const cats = [...new Set(all.map((a) => a.category))];
  const needle = q.trim().toLowerCase();
  const list = all.filter((a) => (!cat || a.category === cat) && (!needle || `${a.title} ${a.excerpt} ${a.sections.map((s) => `${s.title} ${s.paragraphs.join(" ")}`).join(" ")}`.toLowerCase().includes(needle)));
  return <SiteLayout><section className="mx-auto max-w-6xl px-4 py-16">
    <p className="mb-3 text-sm text-primary">{t.kicker}</p>
    <h1 className="mb-5 text-4xl font-extrabold">{t.h1} <span className="text-gradient-brand">SmartAI Hub</span></h1>
    <p className="mb-8 text-lg leading-loose text-muted-foreground">{t.intro}</p>
    <input type="search" aria-label={g.search} placeholder={g.search} value={q} onChange={(e) => void navigate({ to: ".", search: (p) => ({ ...p, q: e.target.value || undefined }), replace: true })} className="mb-4 w-full rounded-2xl border border-border bg-card px-5 py-3 text-foreground outline-hidden placeholder:text-muted-foreground focus:border-primary" />
    <div className="mb-8 flex flex-wrap gap-2">
      <Link to="." search={(p) => ({ ...p, cat: undefined })} className={chip(!cat)}>{g.all}</Link>
      {cats.map((c) => <Link key={c} to="." search={(p) => ({ ...p, cat: c })} className={chip(cat === c)}>{c}</Link>)}
    </div>
    {list.length === 0 ? <p className="py-10 text-center text-muted-foreground">{g.none}</p> :
    <div className="grid gap-6 md:grid-cols-3">{list.map((article) => <article key={article.slug} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card"><span className="mb-5 text-sm font-semibold text-primary">{article.category}</span><h2 className="mb-4 text-xl font-bold leading-relaxed">{article.title}</h2><p className="mb-6 flex-1 leading-loose text-muted-foreground">{article.excerpt}</p><Link to="/$lang/blog/$slug" params={{ lang, slug: article.slug }} className="font-semibold text-primary">{t.read} →</Link></article>)}</div>}
  </section></SiteLayout>;
}
