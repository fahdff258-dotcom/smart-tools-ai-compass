import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SuggestToolDialog } from "./SuggestToolDialog";
import { openPrivacySettings } from "./CookieConsent";
import { X_URL } from "@/lib/site";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/blog", label: "المدونة" },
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
      <footer className="border-t border-border bg-card/40 px-4 py-10 text-sm text-muted-foreground">
        <div className="mx-auto mb-8 grid max-w-6xl gap-8 sm:grid-cols-3">
          <div><h2 className="mb-3 text-xl font-bold text-foreground">SmartAI Hub</h2><p className="leading-loose">دليل عربي لأدوات حقيقية ومقالات عملية. تحقق من المعلومات والشروط الرسمية قبل الاستخدام.</p></div>
          <nav aria-label="صفحات الموقع" className="flex flex-col items-start gap-3"><h2 className="font-bold text-foreground">استكشف الموقع</h2><Link to="/">دليل الأدوات</Link><Link to="/blog">المدونة</Link><Link to="/about">من نحن</Link><Link to="/contact">تواصل معنا</Link></nav>
          <nav aria-label="المعلومات القانونية" className="flex flex-col items-start gap-3"><h2 className="font-bold text-foreground">المعلومات والخصوصية</h2><Link to="/privacy">سياسة الخصوصية</Link><Link to="/terms">شروط الاستخدام</Link><Link to="/affiliate-disclosure">إفصاح الروابط التابعة</Link><button onClick={openPrivacySettings} className="text-start underline underline-offset-4">إعدادات الخصوصية</button></nav>
        </div>
        <div className="text-center">
        <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="حسابنا على X" className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary">
          <XIcon />
        </a>
        © SmartAI Hub — دليلك العربي لأدوات الذكاء الاصطناعي
        </div>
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
