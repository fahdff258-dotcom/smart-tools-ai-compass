import { toolLogo } from "@/lib/tool-logos";
import { toolSlug } from "@/lib/tool-details";
import type { Tool } from "@/lib/tools";

/** Official site icon on a neutral tile; falls back to the tool's initial. Decorative next to the visible name. */
export function ToolLogo({ tool, size = 40 }: { tool: Tool; size?: number }) {
  const src = toolLogo(toolSlug(tool));
  return (
    <span style={{ width: size, height: size }} className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary">
      {src ? <img src={src} alt="" width={size} height={size} loading="lazy" decoding="async" className="size-full object-contain p-1" /> : <span aria-hidden="true" className="font-bold text-primary">{tool.name.charAt(0)}</span>}
    </span>
  );
}
