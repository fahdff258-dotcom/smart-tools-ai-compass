import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { pageHead } from "@/lib/page-head";
import { legalFor } from "@/lib/localized";
import { dictionaries, isLang, useLang } from "@/lib/i18n";


export const Route = createFileRoute("/$lang/affiliate-disclosure")({
  staticData: { sitemap: true },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "en"; const t = dictionaries[lang].legal; return pageHead(lang, t.affiliate, t.affiliateDesc, "/affiliate-disclosure"); },
  component: Affiliate,
});

function Affiliate() { const lang = useLang(); const t = dictionaries[lang].legal; return <ContentPage title={t.affiliate} intro={t.affiliateIntro} sections={legalFor(lang).affiliate} />; }
