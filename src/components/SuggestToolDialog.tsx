import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/site";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function SuggestToolDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`اقتراح أداة: ${name}`);
    const body = encodeURIComponent(`اسم الأداة: ${name}\nالرابط: ${url}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setOpen(false);
    setName("");
    setUrl("");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-gradient-brand px-3 py-2 font-semibold text-primary-foreground transition hover:opacity-90"
      >
        اقترح أداة
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md border-border bg-card">
          <form onSubmit={submit}>
            <DialogTitle className="mb-1 text-2xl font-bold">اقترح أداة</DialogTitle>
            <DialogDescription className="mb-5">سيُفتح بريدك الإلكتروني لإرسال الاقتراح إلينا.</DialogDescription>
            <label className="mb-4 block text-sm">
              اسم الأداة
              <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 outline-hidden focus:border-primary" />
            </label>
            <label className="mb-6 block text-sm">
              رابط الموقع الرسمي
              <input required type="url" dir="ltr" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 outline-hidden focus:border-primary" />
            </label>
            <div className="flex gap-2">
              <button type="submit" className="flex-1 rounded-xl bg-gradient-brand py-2.5 font-semibold text-primary-foreground">إرسال</button>
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-border px-4 py-2.5">إلغاء</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
