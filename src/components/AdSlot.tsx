import { useT } from "@/lib/i18n";
import { ADS_ENABLED } from "@/lib/site";

// Reserved space for a future Google AdSense unit. Renders nothing until ADS_ENABLED is turned on
// after AdSense approval, so visitors never see an empty placeholder. No ad script is loaded here.
export function AdSlot({ id, className = "" }: { id: string; className?: string }) {
  const t = useT();
  if (!ADS_ENABLED) return null;
  return (
    <aside
      aria-label={t.ad}
      data-ad-slot={id}
      className={`mx-auto my-12 flex min-h-[100px] w-full max-w-4xl items-center justify-center px-4 sm:min-h-[120px] ${className}`}
    />
  );
}
