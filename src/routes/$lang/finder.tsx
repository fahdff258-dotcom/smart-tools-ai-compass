import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { ToolCard } from "@/components/ToolCard";
import { isLang, useLang } from "@/lib/i18n";
import { featureDicts } from "@/lib/i18n-features";
import { pageHead } from "@/lib/page-head";
import { categories, tools, type CategoryId } from "@/lib/tools";
import { localizeTool } from "@/lib/localized";
import { findTools } from "@/lib/finder";

type FinderSearch = { task?: CategoryId | undefined; budget?: "free" | "any" | undefined; arabic?: boolean | undefined };
const order: CategoryId[] = ["writing", "education", "coding", "image", "video", "productivity"];

export const Route = createFileRoute("/$lang/finder")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): FinderSearch => {
    const out: FinderSearch = {};
    const task = categories.find((c) => c.id === search["task"]);
    if (task) out.task = task.id;
    if (search["budget"] === "free" || search["budget"] === "any") out.budget = search["budget"];
    if (search["arabic"] === true || search["arabic"] === "true") out.arabic = true;
    return out;
  },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "en"; const t = featureDicts[lang].finder; return pageHead(lang, t.title, t.desc, "/finder"); },
  component: Finder,
});

const chip = (active: boolean) => `rounded-full border px-4 py-2 text-sm transition ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`;

function Finder() {
  const lang = useLang(); const t = featureDicts[lang].finder;
  const a = Route.useSearch();
  const results = findTools(tools.map((x) => localizeTool(x, lang)), a);
  return <SiteLayout><section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
    <h1 className="mb-4 text-3xl font-extrabold sm:text-4xl">{t.title}</h1>
    <p className="mb-8 max-w-3xl leading-loose text-muted-foreground">{t.intro}</p>
    <div className="mb-10 grid gap-6 rounded-2xl border border-border bg-card/50 p-5 sm:p-8">
      <fieldset><legend className="mb-3 font-bold">1. {t.q1}</legend><div className="flex flex-wrap gap-2">{order.map((id) => <Link key={id} to="." search={(p) => ({ ...p, task: id })} replace aria-pressed={a.task === id} className={chip(a.task === id)}>{t.tasks[id]}</Link>)}</div></fieldset>
      <fieldset><legend className="mb-3 font-bold">2. {t.q2}</legend><div className="flex flex-wrap gap-2">{(["free", "any"] as const).map((b) => <Link key={b} to="." search={(p) => ({ ...p, budget: b })} replace aria-pressed={(a.budget ?? "any") === b} className={chip((a.budget ?? "any") === b)}>{t.budgets[b]}</Link>)}</div></fieldset>
      <fieldset><legend className="mb-3 font-bold">3. {t.q3}</legend><div className="flex flex-wrap gap-2"><Link to="." search={(p) => ({ ...p, arabic: true })} replace aria-pressed={a.arabic === true} className={chip(a.arabic === true)}>{t.arabic.yes}</Link><Link to="." search={(p) => ({ ...p, arabic: undefined })} replace aria-pressed={!a.arabic} className={chip(!a.arabic)}>{t.arabic.no}</Link></div>{a.arabic && <p className="mt-2 text-xs text-muted-foreground">{t.arabicNote}</p>}</fieldset>
      {a.task && <Link to="." search={{}} replace className="text-sm text-primary underline">{t.reset}</Link>}
    </div>
    {!a.task ? <p className="text-center text-muted-foreground">{t.start}</p> : <>
      <h2 aria-live="polite" className="mb-6 text-2xl font-bold">{t.results(results.length)}</h2>
      {results.length === 0 ? <p className="rounded-2xl border border-border bg-card p-6 text-muted-foreground">{t.none}</p> : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{results.map((x) => <ToolCard key={x.name} tool={x} />)}</div>}
    </>}
  </section></SiteLayout>;
}
