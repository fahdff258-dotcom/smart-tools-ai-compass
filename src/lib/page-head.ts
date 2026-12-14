export const ORIGIN = "https://smart-arabic-ai-compass.lovable.app";
export function pageHead(title: string, description: string, path: string, type = "website") {
  return {
    meta: [
      { title: `${title} — SmartAI Hub` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — SmartAI Hub` },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: `${ORIGIN}${path}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: `${ORIGIN}${path}` },
      { rel: "alternate", hrefLang: "ar", href: `${ORIGIN}${path}` },
      { rel: "alternate", hrefLang: "x-default", href: `${ORIGIN}${path}` },
    ],
  };
}
