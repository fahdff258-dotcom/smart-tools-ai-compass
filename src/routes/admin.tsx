import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { AdminArea } from "@/components/admin/AdminArea";

// Owner-only review page. Access is enforced by row-level security (admin role), not by this UI.
export const Route = createFileRoute("/admin")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>): { tab?: "suggestions" | "clicks" } => (s["tab"] === "clicks" ? { tab: "clicks" } : {}),
  staticData: { sitemap: false },
  head: () => ({ meta: [{ title: "Suggestions admin — SmartAI Hub" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: AdminPage,
});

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
        <h1 className="text-2xl font-bold">SmartAI Hub admin</h1>
        <Link to="/$lang" params={{ lang: "en" }} className="text-sm text-muted-foreground underline">Back to site</Link>
      </div>
      {!ready ? null : session ? <AdminArea session={session} /> : <SignIn />}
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
