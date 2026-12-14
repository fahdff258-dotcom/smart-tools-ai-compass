import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/$lang/blog")({ staticData: { sitemap: false }, component: BlogLayout });
function BlogLayout() { return <Outlet />; }
