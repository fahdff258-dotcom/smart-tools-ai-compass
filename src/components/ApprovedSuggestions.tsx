import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { dictionaries, useLang, type Lang } from "@/lib/i18n";

type Row = { id: string; name: string; url: string; category: string | null; pricing: string | null; description_en: string | null; description_ar: string | null; description_fr: string | null; best_for_en: string | null; best_for_ar: string | null; best_for_fr: string | null };

function pick(r: Row, field: "description" | "best_for", lang: Lang): string | null {
  const v = r[`${field}_${lang}`];
  return v && v.trim() ? v : r[`${field}_en`];
}

/** Visitor suggestions the admin approved. RLS only returns approved rows with an English description. */
export function ApprovedSuggestions() {
  const lang = useLang(); const d = dictionaries[lang];
  const { data } = useQuery({
    queryKey: ["approved-suggestions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("tool_suggestions").select("id,name,url,category,pricing,description_en,description_ar,description_fr,best_for_en,best_for_ar,best_for_fr").eq("status", "approved").not("description_en", "is", null).order("reviewed_at", { ascending: false }).limit(60);
      if (error) throw error;
      return data;
    },
  });
  if (!data || data.length === 0) return null;
  const cats: Record<string, string> = d.categories; const prices: Record<string, string> = d.pricing;
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-2 flex items-center gap-2 text-3xl font-bold"><Users aria-hidden="true" className="size-7 text-primary" />{d.community.title}</h2>
      <p className="mb-8 text-sm text-muted-foreground">{d.community.note}</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((r) => {
          const best = pick(r, "best_for", lang);
          return (
            <article key={r.id} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 dir="auto" className="text-xl font-bold">{r.name}</h3>
              <p className="mb-3 text-xs text-primary">
                {[r.category ? cats[r.category] : undefined, r.pricing ? prices[r.pricing] : undefined].filter(Boolean).join(" · ")}
              </p>
              <p className="mb-4 flex-1 leading-relaxed text-muted-foreground">{pick(r, "description", lang)}</p>
              {best && <p className="mb-4 rounded-xl bg-secondary p-3 text-sm">{d.card.bestFor}{best}</p>}
              <a href={r.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-brand px-4 py-2.5 text-sm font-semibold text-primary-foreground">{d.community.visit}<ExternalLink aria-hidden="true" className="size-4" /></a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
