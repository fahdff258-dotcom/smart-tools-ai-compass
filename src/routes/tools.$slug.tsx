import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ContentError, MissingContent } from "@/components/MissingContent";
import { findTool, toolDetails, toolSlug } from "@/lib/tool-details";
import { categoryName, formatArabicDate, pricingLabels, toolLastUpdated } from "@/lib/tools";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/tools/$slug")({ staticData: { sitemap: true },
  loader: ({ params }) => { const tool = findTool(params.slug); if (!tool) throw notFound(); return tool; },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.name, loaderData.description, `/tools/${toolSlug(loaderData)}`) : { meta: [{ title: "الأداة غير موجودة — SmartAI Hub" }, { name: "robots", content: "noindex" }] },
  component: ToolPage, errorComponent: ContentError, notFoundComponent: MissingContent,
});
function ToolPage() {
  const tool = Route.useLoaderData(); const details = toolDetails(tool);
  return <SiteLayout><article className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
    <Link to="/" search={{ cat: tool.category }} className="text-sm text-primary">الدليل / {categoryName(tool.category)}</Link>
    <div className="mt-6 rounded-2xl border border-border bg-card p-6 sm:p-9"><p className="mb-3 text-sm text-primary">{categoryName(tool.category)} · {pricingLabels[tool.pricing]}</p><h1 dir="auto" className="mb-4 text-4xl font-extrabold">{tool.name}</h1><p className="mb-4 text-lg leading-loose text-muted-foreground">{tool.description}</p><p className="mb-6 text-sm text-muted-foreground">آخر تحديث للمعلومات: <time dateTime={toolLastUpdated(tool)}>{formatArabicDate(toolLastUpdated(tool))}</time></p><a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 font-semibold text-primary-foreground">زيارة الموقع الرسمي <ExternalLink aria-hidden="true" className="size-4" /></a></div>
    <div className="mt-6 grid gap-6 sm:grid-cols-2"><section className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">الميزات والاستخدامات</h2><ul className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{details.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section><section className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">المزايا المحتملة</h2><ul className="list-inside list-disc space-y-3 leading-loose text-muted-foreground">{details.advantages.map(advantage => <li key={advantage}>{advantage}</li>)}</ul><p className="mt-4 text-xs leading-loose text-muted-foreground">هذه فوائد استخدام محتملة، وليست مراجعة شخصية أو ضماناً للنتائج.</p></section></div>
    <section className="mt-6 rounded-2xl border border-border bg-card p-6"><h2 className="mb-4 text-xl font-bold">معلومات التسعير</h2><p className="font-semibold text-primary">{pricingLabels[tool.pricing]}</p><p className="mt-3 leading-loose text-muted-foreground">{tool.pricingNote ?? (tool.pricing === "paid" ? "الاستخدام المستمر يتطلب خطة مدفوعة؛ راجع تفاصيل الاشتراك لدى المزود." : "يتوفر استخدام مجاني محدود وقد تكون ميزات إضافية أو حدود أعلى مدفوعة.")}</p><p className="mt-3 leading-loose text-muted-foreground">لا نعرض مبلغاً غير مؤكد. قد تختلف الخطط والحدود والتوفر حسب البلد وتتغير بمرور الوقت؛ تحقق من السعر والتجديد والإلغاء في المصدر الرسمي قبل الاشتراك.</p><a href={tool.pricingSource} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-primary">مصدر التسعير الرسمي <ExternalLink aria-hidden="true" className="size-4" /></a></section>
    <section className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-6"><h2 className="mb-4 text-xl font-bold">كيف تبدأ؟</h2><p className="leading-loose">{tool.bestFor}</p><p className="mt-3 leading-loose text-muted-foreground">ابدأ بمثال صغير غير حساس. راجع المخرجات ودعم اللغة وحقوق الاستخدام قبل الاعتماد عليها. لا ترفع معلومات شخصية أو ملفات سرية دون إذن وفهم سياسة المزود.</p><Link to="/blog/$slug" params={{ slug: "choose-your-ai-tool" }} className="mt-4 inline-block text-primary">اقرأ دليل اختيار الأداة ←</Link></section>
  </article></SiteLayout>;
}
