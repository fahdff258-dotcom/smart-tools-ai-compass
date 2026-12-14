import type { ReactNode } from "react";
import { SiteLayout } from "./SiteLayout";
export type ContentSection = { title: string; paragraphs: string[] };
export function ContentPage({ title, intro, sections, children }: { title: string; intro: string; sections: ContentSection[]; children?: ReactNode }) {
  return <SiteLayout><article className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
    <p className="mb-3 text-sm font-semibold text-primary">SmartAI Hub · معرفة واضحة بالعربية</p>
    <h1 className="mb-6 text-3xl font-extrabold sm:text-4xl">{title}</h1>
    <p className="mb-10 text-lg leading-loose text-muted-foreground">{intro}</p>
    <div className="space-y-6">{sections.map(section => <section key={section.title} className="rounded-2xl border border-border bg-card p-5 sm:p-8"><h2 className="mb-4 text-xl font-bold">{section.title}</h2><div className="space-y-3">{section.paragraphs.map(text => <p key={text} className="leading-loose text-muted-foreground">{text}</p>)}</div></section>)}</div>
    {children}
  </article></SiteLayout>;
}
