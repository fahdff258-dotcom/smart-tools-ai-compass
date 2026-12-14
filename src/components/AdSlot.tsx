import { useT } from "@/lib/i18n";

// Reserved space for a future Google AdSense unit. Renders only a labelled placeholder; no ad script is loaded.
export function AdSlot({ id, className = "" }: { id: string; className?: string }) {
  const t = useT();
  return (
    <aside
      aria-label={t.ad}
      data-ad-slot={id}
      className={`mx-auto my-12 flex min-h-[100px] w-full max-w-4xl items-center justify-center rounded-2xl border border-dashed border-border bg-card/30 px-4 text-center text-xs text-muted-foreground sm:min-h-[120px] ${className}`}
    >
      {t.adPlaceholder}
    </aside>
  );
}
