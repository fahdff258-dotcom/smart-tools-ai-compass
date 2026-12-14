import { Fragment, type ReactNode } from "react";
import { SiteLayout } from "./SiteLayout";
import { useT } from "@/lib/i18n";
export type ContentSection = { title: string; paragraphs: string[] };
/** arabicBody/arabicTitle mark content that is still Arabic-only so it keeps RTL inside LTR pages. */
export function ContentPage({ title, intro, sections, children, midContent, arabicBody = false, arabicTitle = false }: { title: string; intro: string; sections: ContentSection[]; children?: ReactNode; midContent?: ReactNode; arabicBody?: boolean; arabicTitle?: boolean }) {
  const t = useT();
  const body = arabicBody ? ({ lang: "ar", dir: "rtl" } as const) : {};
  const head = arabicTitle ? body : {};
  return <SiteLayout><article className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
    <p className="mb-3 text-sm font-semibold text-primary">{t.content.kicker}</p>
    <h1 {...head} className="mb-6 text-3xl font-extrabold sm:text-4xl">{title}</h1>
    <p {...head} className="mb-6 text-lg leading-loose text-muted-foreground">{intro}</p>
    {arabicBody && t.content.arabicOnly && <p className="mb-8 rounded-xl border border-border bg-secondary p-3 text-sm text-muted-foreground">{t.content.arabicOnly}</p>}
    <div {...body} className="mt-4 space-y-6">{sections.map((section, i) => <Fragment key={section.title}>{midContent && sections.length >= 4 && i === Math.floor(sections.length / 2) && midContent}<section className="rounded-2xl border border-border bg-card p-5 sm:p-8"><h2 className="mb-4 text-xl font-bold">{section.title}</h2><div className="space-y-3">{section.paragraphs.map(text => <p key={text} className="leading-loose text-muted-foreground">{text}</p>)}</div></section></Fragment>)}</div>
    {children}
  </article></SiteLayout>;
}
