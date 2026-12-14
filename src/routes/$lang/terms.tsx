import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { legalFor } from "@/lib/localized";
import { dictionaries, isLang, useLang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/$lang/terms")({ staticData: { sitemap: true }, head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; const t = dictionaries[lang].legal; return pageHead(lang, t.terms, t.termsDesc, "/terms"); }, component: Terms });
function Terms() { const lang = useLang(); const t = dictionaries[lang].legal; return <ContentPage title={t.terms} intro={t.termsIntro} sections={legalFor(lang).terms} />; }
