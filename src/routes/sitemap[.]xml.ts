import { createFileRoute } from "@tanstack/react-router";
import { sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { tools, toolLastUpdated } from "@/lib/tools";
import { toolSlug } from "@/lib/tool-details";
import { articles } from "@/lib/articles";
import { LANGS } from "@/lib/i18n";

const BASE_URL = "https://smart-arabic-ai-compass.lovable.app";
// Pages whose interface is fully translated in every language.
const SHARED_PAGES = ["", "/about", "/contact", "/blog"];
// Pages whose body text is still Arabic-only; listed for Arabic until translated.
const ARABIC_ONLY_PAGES = ["/privacy", "/terms", "/affiliate-disclosure"];

function sitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  for (const lang of LANGS) {
    for (const p of SHARED_PAGES) entries.push({ path: `/${lang}${p}` });
    for (const tool of tools) entries.push({ path: `/${lang}/tools/${toolSlug(tool)}`, lastmod: toolLastUpdated(tool) });
  }
  for (const p of ARABIC_ONLY_PAGES) entries.push({ path: `/ar${p}` });
  for (const article of articles) entries.push({ path: `/ar/blog/${article.slug}` });
  return entries;
}

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: () =>
        new Response(sitemapXML(BASE_URL, sitemapEntries()), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        }),
    },
  },
});
