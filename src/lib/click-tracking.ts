import { supabase } from "@/integrations/supabase/client";
import { canTrack } from "@/lib/consent";

/** Adds one anonymous click to today's count for a tool, only with analytics consent. No personal data is sent. */
export function trackToolClick(slug: string): void {
  void canTrack("analytics").then(async (ok) => {
    if (!ok) return;
    await supabase.rpc("record_tool_click", { _slug: slug });
  }).catch(() => { /* counting must never block the visit */ });
}
