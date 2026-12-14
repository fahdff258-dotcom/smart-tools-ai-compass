import { ApprovedSuggestions } from "@/components/ApprovedSuggestions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { AdSlot } from "@/components/AdSlot";
import { ToolCard } from "@/components/ToolCard";
import { categories, filterTools, tools, type PricingId } from "@/lib/tools";
import { dictionaries, isLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { localizeTool } from "@/lib/localized";
import { homeDicts } from "@/lib/i18n-home";
import { BadgeCheck, BookOpen, Code2, Film, Image as ImageIcon, Link2, PenLine, Search, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import type { CategoryId } from "@/lib/tools";

type DirSearch = { q?: string | undefined; cat?: string | undefined; pricing?: string | undefined; sort?: string | undefined; ar?: boolean | undefined; nosignup?: boolean | undefined };

export const Route = createFileRoute("/$lang/")({ staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): DirSearch => {
    const out: DirSearch = {};
    for (const k of ["pricing", "sort"] as const) { const v = search[k]; if (typeof v === "string" && v) out[k] = v; }
    if (search["ar"] === true || search["ar"] === "1" || search["ar"] === 1) out.ar = true;
    if (search["nosignup"] === true || search["nosignup"] === "1" || search["nosignup"] === 1) out.nosignup = true;
    if (typeof search["q"] === "string" && search["q"]) out.q = search["q"];
    if (typeof search["cat"] === "string" && search["cat"]) out.cat = search["cat"];
    return out;
  },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "en"; const t = dictionaries[lang].home; return pageHead(lang, t.title, t.desc, ""); },
  component: Index,
});

const pricingIds: PricingId[] = ["free", "freemium", "paid"];
const catIcons: Record<CategoryId, LucideIcon> = { writing: PenLine, image: ImageIcon, video: Film, education: BookOpen, productivity: Zap, coding: Code2 };
const whyIcons: LucideIcon[] = [Link2, BadgeCheck, ShieldCheck];

function Index() {
  const { q = "", cat = "", pricing = "", sort = "", ar = false, nosignup = false } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { lang: raw } = Route.useParams();
  const lang = isLang(raw) ? raw : "en";
  const d = dictionaries[lang]; const t = d.home; const h = homeDicts[lang];
  const localTools = tools.map((tool) => localizeTool(tool, lang));
  const results = filterTools(localTools, q, cat, { pricing, sort, arabic: ar, noSignup: nosignup });
  const extraFilters = pricing !== "" || ar || nosignup;
  const selectCls = "rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary";
  const featured = localTools.filter((t) => t.featured).slice(0, 3);
  const showIntro = q === "" && cat === "" && !extraFilters;

  return (
    <SiteLayout>
      <section className="border-b border-border bg-hero pb-14 pt-16 sm:pt-24">
        <div className="mx-auto max-w-6xl px-4">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground"><span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />{h.eyebrow}</p>
          <h1 className="mb-5 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
            {t.h1a} <span className="text-primary">{t.h1b}</span>
          </h1>
          <p className="mb-9 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.sub}</p>
          <div className="relative max-w-2xl">
            <Search aria-hidden="true" className="pointer-events-none absolute start-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              aria-label={t.search}
              placeholder={t.placeholder}
              value={q}
              onChange={(e) =>
                void navigate({ to: ".", search: (p) => ({ ...p, q: e.target.value || undefined }), replace: true })
              }
              className="w-full rounded-2xl border border-border bg-card py-4 pe-5 ps-14 text-lg text-foreground shadow-card outline-hidden transition placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/20"
            />
          </div>
        </div>
      </section>

      <div className="px-4"><AdSlot id="home-below-intro" /></div>

      {showIntro && (<>
        <section className="mx-auto max-w-6xl px-4 pt-14">
          <h2 className="mb-5 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{h.browse}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((c) => { const Icon = catIcons[c.id]; return (
              <Link key={c.id} to="." search={(p) => ({ ...p, cat: c.id })} className="group rounded-xl border border-border bg-card p-4 transition hover:border-primary/50 hover:bg-accent">
                <Icon aria-hidden="true" className="mb-3 size-5 text-primary" />
                <span className="block font-semibold text-foreground">{d.categories[c.id]}</span>
                <span className="text-xs text-muted-foreground">{h.tools(tools.filter((x) => x.category === c.id).length)}</span>
              </Link>); })}
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="mb-8 grid gap-1 sm:flex sm:items-end sm:justify-between"><h2 className="text-3xl font-bold tracking-tight">{h.picks}</h2><p className="text-sm text-muted-foreground">{h.picksNote}</p></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t) => (
              <ToolCard key={t.name} tool={t} />
            ))}
          </div>
        </section>
        <section className="border-y border-border bg-card/40 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="mb-8 text-3xl font-bold tracking-tight">{h.whyTitle}</h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {h.why.map((w, i) => { const Icon = whyIcons[i] ?? BadgeCheck; return (
                <div key={w.title}><div className="mb-4 flex size-10 items-center justify-center rounded-lg border border-border bg-background"><Icon aria-hidden="true" className="size-5 text-primary" /></div><h3 className="mb-2 font-semibold text-foreground">{w.title}</h3><p className="leading-relaxed text-muted-foreground">{w.body}</p></div>); })}
            </div>
          </div>
        </section>
      </>)}

      <div className="px-4"><AdSlot id="home-between-sections" /></div>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-3 text-3xl font-bold tracking-tight">{t.all}</h2>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{t.allNote(tools.length)}</p>
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            to="."
            search={(p) => ({ ...p, cat: undefined })}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${cat === "" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}
          >
            {t.allCat}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              to="."
              search={(p) => ({ ...p, cat: c.id })}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${cat === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}
            >
              {d.categories[c.id]}
            </Link>
          ))}
        </div>
        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card/50 p-4">
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">{t.pricing}</span>
            <select aria-label={t.pricingAria} value={pricing} className={selectCls} onChange={(e) => void navigate({ to: ".", search: (p) => ({ ...p, pricing: e.target.value || undefined }), replace: true })}>
              <option value="">{t.allCat}</option>
              {pricingIds.map((id) => <option key={id} value={id}>{d.pricing[id]}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">{t.sort}</span>
            <select aria-label={t.sortAria} value={sort} className={selectCls} onChange={(e) => void navigate({ to: ".", search: (p) => ({ ...p, sort: e.target.value || undefined }), replace: true })}>
              <option value="">{t.sortDefault}</option>
              <option value="az">{t.sortAz}</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={ar} className="size-4 accent-primary" onChange={(e) => void navigate({ to: ".", search: (p) => ({ ...p, ar: e.target.checked || undefined }), replace: true })} />
            {t.arabic}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={nosignup} className="size-4 accent-primary" onChange={(e) => void navigate({ to: ".", search: (p) => ({ ...p, nosignup: e.target.checked || undefined }), replace: true })} />
            {t.noSignup}
          </label>
          <span className="ms-auto text-sm text-muted-foreground">{t.results(results.length)}</span>
        </div>
        {results.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">{t.empty}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((t) => (
              <ToolCard key={t.name} tool={t} />
            ))}
          </div>
        )}
      </section>
      <ApprovedSuggestions />
    </SiteLayout>
  );
}
