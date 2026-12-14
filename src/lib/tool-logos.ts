// Official site icons, stored as CDN assets so visitors' browsers never contact a third-party logo service.
const pointers = import.meta.glob<{ url: string }>("../assets/tool-logos/*.png.asset.json", { eager: true, import: "default" });

const logos: Record<string, string> = {};
for (const [path, pointer] of Object.entries(pointers)) {
  const slug = path.split("/").pop()?.replace(".png.asset.json", "");
  if (slug) logos[slug] = pointer.url;
}

export function toolLogo(slug: string): string | undefined {
  return logos[slug];
}
