import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Globe } from "lucide-react";
import logoMark from "@/assets/smartai_hub_logo_mark.png.asset.json";
import logoFull from "@/assets/smartai_hub_logo.png.asset.json";
import { SuggestToolDialog } from "./SuggestToolDialog";
import { openPrivacySettings } from "./CookieConsent";
import { X_URL } from "@/lib/site";
import { featureDicts } from "@/lib/i18n-features";
import { dictionaries, isLang, LANGS, langNames, saveLang, useLang } from "@/lib/i18n";

function LanguageSwitcher() {
  const lang = useLang();
  const t = dictionaries[lang].nav;
  const navigate = useNavigate();
  const { pathname, searchStr, hash } = useRouterState({ select: (s) => s.location });
  return (
    <label className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2 py-1.5 text-sm text-muted-foreground">
      <Globe aria-hidden="true" className="size-4 shrink-0" />
      <span className="sr-only">{t.language}</span>
      <select
        aria-label={t.language}
        value={lang}
        className="bg-transparent text-foreground outline-hidden"
        onChange={(e) => {
          const next = e.target.value;
          if (!isLang(next)) return;
          saveLang(next);
          const rest = pathname.replace(/^\/[^/]+/, "");
          void navigate({ href: `/${next}${rest}${searchStr}${hash ? `#${hash}` : ""}` });
        }}
      >
        {LANGS.map((l) => <option key={l} value={l} lang={l} className="bg-card">{langNames[l]}</option>)}
      </select>
    </label>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const lang = useLang();
  const t = dictionaries[lang];
  const f = featureDicts[lang].nav;
  const nav = [
    { to: "/$lang", label: t.nav.home },
    { to: "/$lang/finder", label: f.finder },
    { to: "/$lang/free-tools", label: f.free },
    { to: "/$lang/compare", label: f.compare },
    { to: "/$lang/blog", label: t.nav.blog },
    { to: "/$lang/about", label: t.nav.about },
    { to: "/$lang/contact", label: t.nav.contact },
  ] as const;
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link to="/$lang" params={{ lang }} aria-label="SmartAI Hub" className="inline-flex shrink-0 items-center gap-2 text-2xl font-extrabold">
            <img src={logoMark.url} alt="" width={40} height={40} className="size-9 shrink-0 object-contain sm:size-10" />
            <span className="text-gradient-brand">SmartAI</span> Hub
          </Link>
          <nav className="flex flex-wrap items-center gap-1 text-sm sm:gap-2">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                params={{ lang }}
                activeOptions={{ exact: true }}
                className="rounded-lg px-3 py-2 text-muted-foreground transition hover:text-foreground"
                activeProps={{ className: "bg-secondary text-foreground" }}
              >
                {n.label}
              </Link>
            ))}
            <SuggestToolDialog />
            <LanguageSwitcher />
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-card/40 px-4 py-10 text-sm text-muted-foreground">
        <div className="mx-auto mb-8 grid max-w-6xl gap-8 sm:grid-cols-3">
          <div><Link to="/$lang" params={{ lang }} className="mb-4 inline-block rounded-2xl bg-white/95 px-4 py-3"><img src={logoFull.url} alt="SmartAI Hub" width={1353} height={632} loading="lazy" className="h-16 w-auto object-contain" /></Link><p className="leading-loose">{t.footer.tagline}</p></div>
          <nav aria-label={t.footer.sitePages} className="flex flex-col items-start gap-3"><h2 className="font-bold text-foreground">{t.footer.explore}</h2><Link to="/$lang" params={{ lang }}>{t.footer.directory}</Link><Link to="/$lang/finder" params={{ lang }}>{f.finder}</Link><Link to="/$lang/free-tools" params={{ lang }}>{f.free}</Link><Link to="/$lang/compare" params={{ lang }}>{f.compare}</Link><Link to="/$lang/blog" params={{ lang }}>{t.nav.blog}</Link><Link to="/$lang/about" params={{ lang }}>{t.nav.about}</Link><Link to="/$lang/contact" params={{ lang }}>{t.nav.contact}</Link></nav>
          <nav aria-label={t.footer.legal} className="flex flex-col items-start gap-3"><h2 className="font-bold text-foreground">{t.footer.legal}</h2><Link to="/$lang/privacy" params={{ lang }}>{t.footer.privacy}</Link><Link to="/$lang/terms" params={{ lang }}>{t.footer.terms}</Link><Link to="/$lang/affiliate-disclosure" params={{ lang }}>{t.footer.affiliate}</Link><button onClick={openPrivacySettings} className="text-start transition-colors hover:text-foreground">{t.footer.privacySettings}</button></nav>
        </div>
        <div className="text-center">
        <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label={t.footer.x} className="mx-auto mb-3 flex size-10 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary">
          <XIcon />
        </a>
        © SmartAI Hub — {t.footer.copy}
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
