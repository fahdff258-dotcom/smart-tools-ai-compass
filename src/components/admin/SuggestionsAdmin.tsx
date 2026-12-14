import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesUpdate } from "@/integrations/supabase/types";
import { categories } from "@/lib/tools";

type Row = Tables<"tool_suggestions">;
const FILTERS = ["new", "approved", "rejected", "all"] as const;
const LANGS = [["en", "English (default)"], ["ar", "Arabic"], ["fr", "French"]] as const;

export function SuggestionsAdmin() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("new");
  const [editing, setEditing] = useState<string | null>(null);
  const list = useQuery({
    queryKey: ["suggestions"],
    queryFn: async () => { const { data, error } = await supabase.from("tool_suggestions").select("*").order("created_at", { ascending: false }).limit(1000); if (error) throw error; return data; },
  });
  async function update(id: string, patch: TablesUpdate<"tool_suggestions">) {
    const { error } = await supabase.from("tool_suggestions").update(patch).eq("id", id);
    await qc.invalidateQueries({ queryKey: ["suggestions"] });
    return error;
  }
  async function remove(id: string) {
    await supabase.from("tool_suggestions").delete().eq("id", id);
    await qc.invalidateQueries({ queryKey: ["suggestions"] });
  }
  const all = list.data ?? [];
  const rows = all.filter((r) => filter === "all" || r.status === filter);
  return (
    <div>
      <p className="mb-4 text-sm text-muted-foreground">Nothing is published automatically. A suggestion appears on the site only after you add its English description and approve it. Arabic and French texts are optional; English is shown when they're empty.</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-lg border px-3 py-1.5 text-sm capitalize ${filter === f ? "border-primary bg-primary/15" : "border-border"}`}>{f} ({all.filter((r) => f === "all" || r.status === f).length})</button>)}
      </div>
      {list.isPending ? <p>Loading…</p> : rows.length === 0 ? <p className="text-muted-foreground">No suggestions here yet.</p> : (
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <div className="min-w-0">
                  <p className="font-semibold">{r.name}</p>
                  <a href={r.url} target="_blank" rel="noopener noreferrer nofollow" className="block truncate text-sm text-primary underline">{r.url}</a>
                  <p className="mt-1 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString("en")} · sent from: {r.lang} · status: {r.status}{r.description_en ? "" : " · English description missing"}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-start gap-2">
                  <button type="button" onClick={() => setEditing(editing === r.id ? null : r.id)} className="rounded-lg border border-border px-3 py-1.5 text-sm">{editing === r.id ? "Close" : "Edit & translate"}</button>
                  <button type="button" disabled={!r.description_en} title={r.description_en ? undefined : "Add an English description first"} onClick={() => { void update(r.id, { status: "approved", reviewed_at: new Date().toISOString() }); }} className="rounded-lg border border-border px-3 py-1.5 text-sm disabled:opacity-40">Approve</button>
                  <button type="button" onClick={() => { void update(r.id, { status: "rejected", reviewed_at: new Date().toISOString() }); }} className="rounded-lg border border-border px-3 py-1.5 text-sm">Reject</button>
                  <button type="button" onClick={() => { void remove(r.id); }} className="rounded-lg border border-destructive/50 px-3 py-1.5 text-sm">Delete</button>
                </div>
              </div>
              {editing === r.id && <EditForm row={r} onSave={async (patch) => { const err = await update(r.id, patch); if (!err) setEditing(null); return err?.message ?? null; }} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const opt = (v: string) => (v.trim() ? v.trim() : null);

type Field = "description_en" | "description_ar" | "description_fr" | "best_for_en" | "best_for_ar" | "best_for_fr";

function EditForm({ row, onSave }: { row: Row; onSave: (patch: TablesUpdate<"tool_suggestions">) => Promise<string | null> }) {
  const [name, setName] = useState(row.name);
  const [category, setCategory] = useState(row.category ?? "");
  const [pricing, setPricing] = useState(row.pricing ?? "");
  const [texts, setTexts] = useState<Record<Field, string>>({
    description_en: row.description_en ?? "", description_ar: row.description_ar ?? "", description_fr: row.description_fr ?? "",
    best_for_en: row.best_for_en ?? "", best_for_ar: row.best_for_ar ?? "", best_for_fr: row.best_for_fr ?? "",
  });
  const [err, setErr] = useState<string | null>(null);
  async function save() {
    setErr(await onSave({
      name: name.trim() || row.name, category: category || null, pricing: pricing || null,
      description_en: opt(texts.description_en), description_ar: opt(texts.description_ar), description_fr: opt(texts.description_fr),
      best_for_en: opt(texts.best_for_en), best_for_ar: opt(texts.best_for_ar), best_for_fr: opt(texts.best_for_fr),
    }));
  }
  const input = "mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm";
  return (
    <div className="mt-4 space-y-4 border-t border-border pt-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm">Name<input value={name} maxLength={120} onChange={(e) => setName(e.target.value)} className={input} /></label>
        <label className="text-sm">Category<select value={category} onChange={(e) => setCategory(e.target.value)} className={input}><option value="">Not set</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.id}</option>)}</select></label>
        <label className="text-sm">Pricing (check the official site)<select value={pricing} onChange={(e) => setPricing(e.target.value)} className={input}><option value="">Not set</option><option value="free">Free</option><option value="freemium">Freemium</option><option value="paid">Paid</option></select></label>
      </div>
      {LANGS.map(([code, label]) => (
        <fieldset key={code} className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-1 text-sm font-semibold">{label}</legend>
          <label className="text-sm">Description<textarea dir={code === "ar" ? "rtl" : "ltr"} rows={3} maxLength={400} value={texts[`description_${code}`]} onChange={(e) => setTexts({ ...texts, [`description_${code}`]: e.target.value })} className={input} /></label>
          <label className="text-sm">Best for<textarea dir={code === "ar" ? "rtl" : "ltr"} rows={3} maxLength={200} value={texts[`best_for_${code}`]} onChange={(e) => setTexts({ ...texts, [`best_for_${code}`]: e.target.value })} className={input} /></label>
        </fieldset>
      ))}
      {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
      <button type="button" onClick={() => { void save(); }} className="rounded-xl bg-gradient-brand px-5 py-2 text-sm font-semibold text-primary-foreground">Save</button>
    </div>
  );
}
