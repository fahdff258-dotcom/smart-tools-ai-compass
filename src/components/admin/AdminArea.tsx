import { Link, useSearch } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { SuggestionsAdmin } from "./SuggestionsAdmin";
import { ClicksAdmin } from "./ClicksAdmin";

const tabCls = (on: boolean) => `rounded-lg border px-4 py-2 text-sm font-semibold ${on ? "border-primary bg-primary/15" : "border-border"}`;

export function AdminArea({ session }: { session: Session }) {
  const qc = useQueryClient();
  const { tab } = useSearch({ from: "/admin" });
  const isAdmin = useQuery({
    queryKey: ["is-admin", session.user.id],
    queryFn: async () => { const { data, error } = await supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" }); if (error) throw error; return data; },
  });
  const signOut = <button type="button" onClick={() => { qc.clear(); void supabase.auth.signOut(); }} className="rounded-lg border border-border px-3 py-1.5 text-sm">Sign out</button>;
  if (isAdmin.isPending) return <p>Loading…</p>;
  if (!isAdmin.data) return <div className="space-y-4"><p>Signed in as {session.user.email}, but this account is not an admin.</p>{signOut}</div>;
  return (
    <div>
      <nav className="mb-6 flex flex-wrap items-center gap-2" aria-label="Admin sections">
        <Link to="/admin" search={{}} className={tabCls(tab !== "clicks")}>Suggestions</Link>
        <Link to="/admin" search={{ tab: "clicks" }} className={tabCls(tab === "clicks")}>Link clicks</Link>
        <span className="ms-auto">{signOut}</span>
      </nav>
      {tab === "clicks" ? <ClicksAdmin /> : <SuggestionsAdmin />}
    </div>
  );
}
