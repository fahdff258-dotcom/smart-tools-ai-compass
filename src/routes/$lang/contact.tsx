import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { CONTACT_EMAIL, X_HANDLE, X_URL } from "@/lib/site";
import { dictionaries, isLang, useT } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/$lang/contact")({
  staticData: { sitemap: true },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "en"; const t = dictionaries[lang].contact; return pageHead(lang, t.title, t.desc, "/contact"); },
  component: Contact,
});

function Contact() {
  const t = useT().contact;
  return (
    <SiteLayout>
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="mb-6 text-4xl font-extrabold">{t.h1a} <span className="text-gradient-brand">{t.h1b}</span></h1>
        <p className="mb-10 text-lg text-muted-foreground">{t.intro}</p>
        <div className="rounded-2xl border border-border bg-card p-8 shadow-glow">
          <p className="mb-2 text-sm text-muted-foreground">{t.email}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr" className="text-xl font-bold text-primary hover:underline">{CONTACT_EMAIL}</a>
          <p className="mb-2 mt-6 text-sm text-muted-foreground">{t.follow}</p>
          <a href={X_URL} target="_blank" rel="noopener noreferrer" dir="ltr" className="text-xl font-bold text-primary hover:underline">@{X_HANDLE}</a>
        </div>
      </section>
    </SiteLayout>
  );
}
