import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { tools, toolLastUpdated } from "@/lib/tools";
import { toolSlug } from "@/lib/tool-details";
import { articles } from "@/lib/articles";

const BASE_URL = "https://smart-arabic-ai-compass.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        if (Reflect.get(router.routesById, "/tools/$slug")) {
          for (const tool of tools) {
            const location = router.buildLocation({ to: "/tools/$slug", params: { slug: toolSlug(tool) }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, "/tools/$slug");
            if (path) entries.push({ path, lastmod: toolLastUpdated(tool) });
          }
        }
        for (const article of articles) {
          const location = router.buildLocation({ to: "/blog/$slug", params: { slug: article.slug }, search: () => ({}), hash: "" });
          const path = sitemapPathForLocation(router, location, "/blog/$slug");
          if (path) entries.push({ path });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
