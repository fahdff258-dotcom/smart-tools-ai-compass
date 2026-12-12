import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SuggestToolDialog } from "./SuggestToolDialog";
import { X_URL } from "@/lib/site";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="text-2xl font-extrabold">
            <span className="text-gradient-brand">SmartAI</span> Hub
          </Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm sm:gap-2">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                className="rounded-lg px-3 py-2 text-muted-foreground transition hover:text-foreground"
                activeProps={{ className: "bg-secondary text-foreground" }}
              >
                {n.label}
              </Link>
            ))}
            <SuggestToolDialog />
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="حسابنا على X" className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary">
          <XIcon />
        </a>
        © SmartAI Hub — دليلك العربي لأدوات الذكاء الاصطناعي
      </footer>
    </div>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
