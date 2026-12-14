import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyPromptButton({ text, label, doneLabel }: { text: string; label: string; doneLabel: string }) {
  const [done, setDone] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 2000); }).catch(() => setDone(false));
  };
  return <button type="button" onClick={copy} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-primary hover:bg-primary/10">
    {done ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}<span aria-live="polite">{done ? doneLabel : label}</span>
  </button>;
}
