import { ApprovedSuggestions } from "@/components/ApprovedSuggestions";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { AdSlot } from "@/components/AdSlot";
import { ToolCard } from "@/components/ToolCard";
import { categories, filterTools, tools, type PricingId } from "@/lib/tools";
import { dictionaries, isLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { localizeTool } from "@/lib/localized";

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

function Index() {
  const { q = "", cat = "", pricing = "", sort = "", ar = false, nosignup = false } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { lang: raw } = Route.useParams();
  const lang = isLang(raw) ? raw : "en";
  const d = dictionaries[lang]; const t = d.home;
  const localTools = tools.map((tool) => localizeTool(tool, lang));
  const results = filterTools(localTools, q, cat, { pricing, sort, arabic: ar, noSignup: nosignup });
  const extraFilters = pricing !== "" || ar || nosignup;
  const selectCls = "rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary";
  const featured = localTools.filter((t) => t.featured);

  return (
    <SiteLayout>
      <section className="bg-hero px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-5 text-4xl font-extrabold leading-tight sm:text-6xl">
            {t.h1a} <span className="text-gradient-brand">{t.h1b}</span>
          </h1>
          <p className="mb-10 text-lg text-muted-foreground">
            {t.sub}
          </p>
          <input
            type="search"
            aria-label={t.search}
            placeholder={t.placeholder}
            value={q}
            onChange={(e) =>
              void navigate({ to: ".", search: (p) => ({ ...p, q: e.target.value || undefined }), replace: true })
            }
            className="w-full rounded-2xl border border-border bg-card px-6 py-4 text-lg text-foreground shadow-glow outline-hidden placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
      </section>

      <div className="px-4"><AdSlot id="home-below-intro" /></div>

      {q === "" && cat === "" && !extraFilters && (
        <section className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="mb-8 text-3xl font-bold">⭐ {t.featured}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t) => (
              <ToolCard key={t.name} tool={t} />
            ))}
          </div>
        </section>
      )}

      <div className="px-4"><AdSlot id="home-between-sections" /></div>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-3 text-3xl font-bold">{t.all}</h2>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{t.allNote(tools.length)}</p>
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            to="."
            search={(p) => ({ ...p, cat: undefined })}
            className={`rounded-full border px-4 py-2 text-sm transition ${cat === "" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}
          >
            {t.allCat}
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              to="."
              search={(p) => ({ ...p, cat: c.id })}
              className={`rounded-full border px-4 py-2 text-sm transition ${cat === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"}`}
            >
              {c.icon} {d.categories[c.id]}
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
