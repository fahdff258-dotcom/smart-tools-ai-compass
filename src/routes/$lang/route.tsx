import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { isLang } from "@/lib/i18n";

export const Route = createFileRoute("/$lang")({
  staticData: { sitemap: false },
  beforeLoad: ({ params, location }) => {
    // Unprefixed URLs such as /about move permanently to the English page.
    if (params.lang === "fr") throw redirect({ href: `/en${location.href.slice(3)}`, statusCode: 301 });
    if (!isLang(params.lang)) throw redirect({ href: `/en${location.href}`, statusCode: 301 });
  },
  component: Outlet,
});
