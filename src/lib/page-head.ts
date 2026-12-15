import { LANGS, type Lang } from "./i18n";

export const ORIGIN = "https://smart-tools-ai-compass.lovable.app";
const ogLocale: Record<Lang, string> = { ar: "ar_AR", en: "en_US", fr: "fr_FR" };

/** `path` is the page path without the language prefix, e.g. "/about" or "". */
export function pageHead(lang: Lang, title: string, description: string, path: string, type = "website", crumbs: { name: string; path: string }[] = []) {
  const url = `${ORIGIN}/${lang}${path}`;
  return {
    meta: [
      { title: `${title} — SmartAI Hub` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — SmartAI Hub` },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:locale", content: ogLocale[lang] },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...LANGS.map((l) => ({ rel: "alternate", hrefLang: l, href: `${ORIGIN}/${l}${path}` })),
      { rel: "alternate", hrefLang: "x-default", href: `${ORIGIN}/en${path}` },
    ],
    scripts: crumbs.length
      ? [{
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${ORIGIN}/${lang}${c.path}` })),
          }),
        }]
      : [],
  };
}
