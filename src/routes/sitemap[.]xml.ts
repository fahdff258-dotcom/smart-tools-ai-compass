import { createFileRoute } from "@tanstack/react-router";
import { sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { tools, toolLastUpdated } from "@/lib/tools";
import { toolSlug } from "@/lib/tool-details";
import { articles } from "@/lib/articles";
import { LANGS } from "@/lib/i18n";

const BASE_URL = "https://smart-arabic-ai-compass.lovable.app";
const SHARED_PAGES = ["", "/about", "/contact", "/blog", "/privacy", "/terms", "/affiliate-disclosure", "/compare", "/free-tools", "/finder"];

function sitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  for (const lang of LANGS) {
    for (const p of SHARED_PAGES) entries.push({ path: `/${lang}${p}` });
    for (const tool of tools) entries.push({ path: `/${lang}/tools/${toolSlug(tool)}`, lastmod: toolLastUpdated(tool) });
    for (const article of articles) entries.push({ path: `/${lang}/blog/${article.slug}` });
  }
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
