import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { privacySections } from "@/lib/legal";
import { dictionaries, isLang, useT } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/$lang/privacy")({ staticData: { sitemap: true }, head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; const t = dictionaries[lang].legal; return pageHead(lang, t.privacy, t.privacyDesc, "/privacy"); }, component: Privacy });
function Privacy() {
  const t = useT().legal;
  return <ContentPage arabicBody title={t.privacy} intro={t.privacyIntro} sections={privacySections}><div className="mt-8 flex flex-wrap gap-5 text-primary"><a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">{t.lovablePolicy} ↗</a><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">{t.googlePolicy} ↗</a></div></ContentPage>;
}
