import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

// Owner-only review page. Access is enforced by row-level security (admin role), not by this UI.
export const Route = createFileRoute("/admin")({
  ssr: false,
  staticData: { sitemap: false },
  head: () => ({ meta: [{ title: "Suggestions admin — SmartAI Hub" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: AdminPage,
});

const STATUSES = ["new", "approved", "rejected"] as const;
type Status = (typeof STATUSES)[number];

function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <main dir="ltr" lang="en" className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Tool suggestions</h1>
        <Link to="/$lang" params={{ lang: "en" }} className="text-sm text-muted-foreground underline">Back to site</Link>
      </div>
      {!ready ? null : session ? <Suggestions session={session} /> : <SignIn />}
    </main>
  );
}

function SignIn() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  async function submit(e: FormEvent) {
    e.preventDefault(); setMsg("");
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMsg(error.message);
    } else {
      const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
      setMsg(error ? error.message : "Check your email and click the confirmation link, then sign in here.");
    }
  }
  return (
    <form onSubmit={(e) => { void submit(e); }} className="max-w-sm rounded-2xl border border-border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">{mode === "in" ? "Sign in" : "Create the owner account"}</h2>
      <label className="mb-3 block text-sm">Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2" /></label>
      <label className="mb-4 block text-sm">Password<input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2" /></label>
      {msg && <p role="status" className="mb-3 text-sm text-muted-foreground">{msg}</p>}
      <button type="submit" className="w-full rounded-xl bg-gradient-brand py-2.5 font-semibold text-primary-foreground">{mode === "in" ? "Sign in" : "Sign up"}</button>
      <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-3 w-full text-sm text-muted-foreground underline">{mode === "in" ? "First time? Create the owner account" : "Already have an account? Sign in"}</button>
    </form>
  );
}

function Suggestions({ session }: { session: Session }) {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<Status | "all">("new");
  const isAdmin = useQuery({
    queryKey: ["is-admin", session.user.id],
    queryFn: async () => { const { data, error } = await supabase.rpc("has_role", { _user_id: session.user.id, _role: "admin" }); if (error) throw error; return data; },
  });
  const list = useQuery({
    queryKey: ["suggestions"],
    enabled: isAdmin.data === true,
    queryFn: async () => { const { data, error } = await supabase.from("tool_suggestions").select("id,name,url,lang,status,created_at").order("created_at", { ascending: false }).limit(500); if (error) throw error; return data; },
  });
  async function setStatus(id: string, status: Status) {
    await supabase.from("tool_suggestions").update({ status }).eq("id", id);
    await qc.invalidateQueries({ queryKey: ["suggestions"] });
  }
  async function remove(id: string) {
    await supabase.from("tool_suggestions").delete().eq("id", id);
    await qc.invalidateQueries({ queryKey: ["suggestions"] });
  }
  const signOut = (
    <button type="button" onClick={() => { qc.clear(); void supabase.auth.signOut(); }} className="rounded-lg border border-border px-3 py-1.5 text-sm">Sign out</button>
  );
  if (isAdmin.isPending) return <p>Loading…</p>;
  if (!isAdmin.data) return <div className="space-y-4"><p>Signed in as {session.user.email}, but this account is not an admin.</p>{signOut}</div>;
  const rows = (list.data ?? []).filter((r) => filter === "all" || r.status === filter);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {(["new", "approved", "rejected", "all"] as const).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-lg border px-3 py-1.5 text-sm capitalize ${filter === f ? "border-primary bg-primary/15" : "border-border"}`}>{f} ({(list.data ?? []).filter((r) => f === "all" || r.status === f).length})</button>
        ))}
        <span className="ms-auto">{signOut}</span>
      </div>
      {list.isPending ? <p>Loading…</p> : rows.length === 0 ? <p className="text-muted-foreground">No suggestions here yet.</p> : (
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.id} className="grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <p className="font-semibold">{r.name}</p>
                <a href={r.url} target="_blank" rel="noopener noreferrer nofollow" className="block truncate text-sm text-primary underline">{r.url}</a>
                <p className="mt-1 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString("en")} · page language: {r.lang} · status: {r.status}</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-start gap-2">
                <button type="button" onClick={() => { void setStatus(r.id, "approved"); }} className="rounded-lg border border-border px-3 py-1.5 text-sm">Approve</button>
                <button type="button" onClick={() => { void setStatus(r.id, "rejected"); }} className="rounded-lg border border-border px-3 py-1.5 text-sm">Reject</button>
                <button type="button" onClick={() => { void remove(r.id); }} className="rounded-lg border border-destructive/50 px-3 py-1.5 text-sm">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
