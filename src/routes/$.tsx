import { createFileRoute } from "@tanstack/react-router";
import { isLang } from "@/lib/i18n";

// Legacy deep links (e.g. /tools/chatgpt) move to the Arabic version; unknown paths 404.
export const Route = createFileRoute("/$")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: ({ request }) => {
        const url = new URL(request.url);
        const first = url.pathname.split("/")[1] ?? "";
        if (isLang(first) || !/^(tools|blog)$/.test(first)) return new Response("Not found", { status: 404 });
        return new Response(null, { status: 301, headers: { Location: `/en${url.pathname}${url.search}` } });
      },
    },
  },
});
