import { useState, type FormEvent } from "react";
import { Mail, Plus } from "lucide-react";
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
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-gradient-brand px-3 py-2 font-semibold text-primary-foreground transition hover:opacity-90"
      >
        <Plus aria-hidden="true" className="size-4" />
        أضف أداة
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl" className="max-w-md border-border bg-card p-6 sm:p-8">
          <form onSubmit={submit}>
            <DialogTitle className="mb-2 text-2xl font-bold">أضف أداة</DialogTitle>
            <DialogDescription className="mb-6 leading-relaxed">تعرف أداة مفيدة؟ اقترح اسمها ورابط موقعها الرسمي لمراجعتها وإضافتها إلى الدليل.</DialogDescription>
            <label className="mb-4 block text-sm">
              اسم الأداة
              <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 outline-hidden focus:border-primary" />
            </label>
            <label className="mb-6 block text-sm">
              رابط الموقع الرسمي
              <input required type="url" dir="ltr" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-2.5 outline-hidden focus:border-primary" />
            </label>
            <p className="mb-5 rounded-xl bg-secondary p-3 text-xs leading-relaxed text-muted-foreground">سيُفتح تطبيق بريدك برسالة جاهزة إلى <span dir="ltr">{CONTACT_EMAIL}</span>. يجب إرسال الرسالة من تطبيق البريد؛ لا يُحفظ الاقتراح في الموقع.</p>
            <div className="flex gap-2">
              <button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-brand py-2.5 font-semibold text-primary-foreground"><Mail aria-hidden="true" className="size-4" />فتح البريد للإرسال</button>
              <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-border px-4 py-2.5">إلغاء</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
