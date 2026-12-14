import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { detectLang, LANG_STORAGE_KEY } from "@/lib/i18n";

function readCookie(header: string | null, name: string) {
  return header?.split(";").map((c) => c.trim().split("=")).find(([k]) => k === name)?.[1] ?? null;
}

// "/" sends visitors to their saved language, otherwise English.
export const Route = createFileRoute("/")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: ({ request }) => {
        const h = request.headers;
        const lang = detectLang({
          saved: readCookie(h.get("cookie"), LANG_STORAGE_KEY),
        });
        const url = new URL(request.url);
        return new Response(null, { status: 302, headers: { Location: `/${lang}${url.search}`, Vary: "Cookie", "Cache-Control": "private, no-store" } });
      },
    },
  },
  component: ClientRedirect,
});

function ClientRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(LANG_STORAGE_KEY); } catch { /* ignore */ }
    void navigate({ to: "/$lang", params: { lang: detectLang({ saved }) }, replace: true });
  }, [navigate]);
  return null;
}
