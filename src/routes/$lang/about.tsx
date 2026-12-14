import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { dictionaries, isLang, useT } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/$lang/about")({
  staticData: { sitemap: true },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; const t = dictionaries[lang].about; return pageHead(lang, t.title, t.desc, "/about"); },
  component: About,
});

function About() {
  const t = useT().about;
  return <SiteLayout><section className="mx-auto max-w-4xl px-4 py-20">
    <h1 className="mb-6 text-4xl font-extrabold">{t.h1a} <span className="text-gradient-brand">{t.h1b}</span></h1>
    <p className="mb-10 text-lg leading-loose text-muted-foreground">{t.intro}</p>
    <div className="grid gap-6 sm:grid-cols-3">{t.points.map(point => <div key={point.t} className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-3 text-lg font-bold text-primary">{point.t}</h2><p className="leading-loose text-muted-foreground">{point.d}</p></div>)}</div>
    <section className="mt-8 rounded-2xl border border-border bg-card p-8"><h2 className="mb-4 text-2xl font-bold">{t.howT}</h2><p className="leading-loose text-muted-foreground">{t.how1}</p><p className="mt-4 leading-loose text-muted-foreground">{t.how2}</p></section>
    <section className="mt-8 rounded-2xl border border-border bg-card p-8"><h2 className="mb-4 text-2xl font-bold">{t.helpT}</h2><p className="leading-loose text-muted-foreground">{t.help}</p></section>
  </section></SiteLayout>;
}
