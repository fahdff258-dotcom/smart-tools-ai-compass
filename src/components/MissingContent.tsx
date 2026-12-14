import { Link } from "@tanstack/react-router";
import { SiteLayout } from "./SiteLayout";
import { dictionaries, useLang } from "@/lib/i18n";
export function MissingContent() { const lang = useLang(); const t = dictionaries[lang].content; return <SiteLayout><div className="mx-auto max-w-4xl px-4 py-20"><h1 className="mb-5 text-3xl font-bold">{t.missing}</h1><Link to="/$lang" params={{ lang }} className="text-primary">{t.backHome}</Link></div></SiteLayout>; }
export function ContentError() { const lang = useLang(); const t = dictionaries[lang].content; return <SiteLayout><div className="mx-auto max-w-4xl px-4 py-20"><h1 className="mb-5 text-3xl font-bold">{t.error}</h1><Link to="/$lang" params={{ lang }} className="text-primary">{t.backHome}</Link></div></SiteLayout>; }
