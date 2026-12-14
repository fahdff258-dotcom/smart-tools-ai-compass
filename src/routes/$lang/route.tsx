import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { isLang } from "@/lib/i18n";

export const Route = createFileRoute("/$lang")({
  staticData: { sitemap: false },
  beforeLoad: ({ params, location }) => {
    // Old Arabic-only URLs such as /about move permanently to /ar/about.
    if (!isLang(params.lang)) throw redirect({ href: `/ar${location.href}`, statusCode: 301 });
  },
  component: Outlet,
});
