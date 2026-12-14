import { useState, type FormEvent } from "react";
import { Plus, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { normalizeSuggestionUrl, urlKey } from "@/lib/suggestions";
import { tools } from "@/lib/tools";

const catalogKeys = new Set(tools.map((x) => urlKey(x.url)));
import { CONTACT_EMAIL } from "@/lib/site";
import { dirOf, dictionaries, useLang } from "@/lib/i18n";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function SuggestToolDialog() {
  const lang = useLang(); const t = dictionaries[lang].suggest;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const [status, setStatus] = useState<"idle" | "saving" | "sent" | "failed" | "duplicate" | "invalidUrl">("idle");

  async function submit(e: FormEvent) {
    e.preventDefault();
    const clean = normalizeSuggestionUrl(url);
    if (!clean) { setStatus("invalidUrl"); return; }
    if (catalogKeys.has(urlKey(clean))) { setStatus("duplicate"); return; }
    setStatus("saving");
    const { error } = await supabase.from("tool_suggestions").insert({ name: name.trim().slice(0, 120), url: clean, lang });
    if (error) { setStatus(error.code === "23505" ? "duplicate" : "failed"); return; }
    setStatus("sent");
    setName("");
    setUrl("");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => { setStatus("idle"); setOpen(true); }}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-gradient-brand px-3 py-2 font-semibold text-primary-foreground transition hover:opacity-90"
      >
        <Plus aria-hidden="true" className="size-4" />
        {t.button}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir={dirOf(lang)} className="max-w-md border-border bg-card p-6 sm:p-8">
          <form onSubmit={(e) => { void submit(e); }}>
            <DialogTitle className="mb-2 text-2xl font-bold">{t.title}</DialogTitle>
            <DialogDescription className="mb-6 leading-relaxed">{t.desc}</DialogDescription>
            <label className="mb-4 block text-sm">
              {t.name}
              <input required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 outline-hidden focus:border-primary" />
            </label>
            <label className="mb-6 block text-sm">
              {t.url}
              <input required maxLength={500} type="url" dir="ltr" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 outline-hidden focus:border-primary" />
            </label>
            <p className="mb-5 rounded-xl bg-secondary p-3 text-xs leading-relaxed text-muted-foreground">{t.note} <span dir="ltr">{CONTACT_EMAIL}</span>. {t.note2}</p>
            {status === "sent" && <p role="status" className="mb-4 rounded-xl border border-primary/40 bg-primary/10 p-3 text-sm">{t.sent}</p>}
            {(status === "duplicate" || status === "invalidUrl") && <p role="alert" className="mb-4 rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-sm">{t[status]}</p>}
            {status === "failed" && <p role="alert" className="mb-4 rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-sm">{t.failed}</p>}
            <div className="flex gap-2">
              <button type="submit" disabled={status === "saving"} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-brand py-2.5 font-semibold text-primary-foreground"><Send aria-hidden="true" className="size-4" />{t.send}</button>
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-border px-4 py-2.5">{t.cancel}</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
