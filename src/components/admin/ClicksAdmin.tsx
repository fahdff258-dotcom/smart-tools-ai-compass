import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { tools } from "@/lib/tools";
import { toolSlug } from "@/lib/tool-details";

const names = new Map(tools.map((t) => [toolSlug(t), t.name]));
const RANGES = [7, 30, 90] as const;

export function ClicksAdmin() {
  const [days, setDays] = useState<(typeof RANGES)[number]>(30);
  const q = useQuery({
    queryKey: ["tool-clicks", days],
    queryFn: async () => {
      const since = new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10);
      const all: { tool_slug: string; day: string; clicks: number }[] = [];
      for (let from = 0; ; from += 1000) {
        const { data, error } = await supabase.from("tool_clicks").select("tool_slug,day,clicks").gte("day", since).order("day").order("tool_slug").range(from, from + 999);
        if (error) throw error;
        all.push(...data);
        if (data.length < 1000) break;
      }
      return all;
    },
  });
  const totals = new Map<string, number>();
  for (const r of q.data ?? []) totals.set(r.tool_slug, (totals.get(r.tool_slug) ?? 0) + r.clicks);
  const rows = [...totals].toSorted((a, b) => b[1] - a[1]);
  const total = rows.reduce((n, [, c]) => n + c, 0);
  const max = rows[0]?.[1] ?? 1;
  return (
    <div>
      <p className="mb-4 text-sm text-muted-foreground">Clicks on "Visit official site" buttons, counted only for visitors who accepted analytics. No names, emails or IP addresses are stored. None of these links are affiliate links yet, so there are no conversions or commissions to show.</p>
      <div className="mb-4 flex gap-2">
        {RANGES.map((r) => <button key={r} type="button" aria-pressed={days === r} onClick={() => setDays(r)} className={`rounded-lg border px-3 py-1.5 text-sm ${days === r ? "border-primary bg-primary/15" : "border-border"}`}>Last {r} days</button>)}
      </div>
      <p className="mb-4 text-lg font-semibold">{total} clicks in the last {days} days</p>
      {q.isPending ? <p>Loading…</p> : rows.length === 0 ? <p className="text-muted-foreground">No clicks recorded in this period yet.</p> : (
        <table className="w-full text-sm">
          <thead><tr className="text-start text-muted-foreground"><th className="p-2 text-start">Tool</th><th className="p-2 text-start">Clicks</th><th className="w-1/2 p-2"><span className="sr-only">Share</span></th></tr></thead>
          <tbody>{rows.map(([slug, c]) => (
            <tr key={slug} className="border-t border-border"><td className="p-2">{names.get(slug) ?? slug}</td><td className="p-2 tabular-nums">{c}</td><td className="p-2"><div className="h-2 rounded bg-gradient-brand" style={{ width: `${(c / max) * 100}%` }} /></td></tr>
          ))}</tbody>
        </table>
      )}
    </div>
  );
}
