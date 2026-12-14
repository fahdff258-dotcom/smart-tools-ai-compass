import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({ staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "من نحن — SmartAI Hub" },
      { name: "description", content: "تعرف على SmartAI Hub، الدليل العربي لأدوات الذكاء الاصطناعي." },
      { property: "og:title", content: "من نحن — SmartAI Hub" },
      { property: "og:description", content: "تعرف على SmartAI Hub، الدليل العربي لأدوات الذكاء الاصطناعي." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const points = [
  { t: "أدوات حقيقية فقط", d: "نعرض أسماء الأدوات وروابط مواقعها الرسمية؛ ذكرها لا يعني شراكة مع أصحابها." },
  { t: "وضوح بالعربية", d: "نشرح الاستخدامات ونوع التسعير وحدود المعلومات حتى تبدأ بتجربة واعية." },
  { t: "محتوى مسؤول", d: "لا ننشر مراجعات مزعومة أو أرقاماً بلا مصدر، ولا نعدك بنتائج مضمونة." },
];
function About() {
  return <SiteLayout><section className="mx-auto max-w-4xl px-4 py-20">
    <h1 className="mb-6 text-4xl font-extrabold">من <span className="text-gradient-brand">نحن</span></h1>
    <p className="mb-10 text-lg leading-loose text-muted-foreground">SmartAI Hub دليل عربي يساعدك على اكتشاف أدوات الذكاء الاصطناعي المناسبة للكتابة والتصميم والفيديو والتعليم والإنتاجية والبرمجة. هدفنا تقديم نقطة انطلاق واضحة، لا استبدال البحث والتحقق أو اتخاذ القرار نيابةً عنك.</p>
    <div className="grid gap-6 sm:grid-cols-3">{points.map(point => <div key={point.t} className="rounded-2xl border border-border bg-card p-6"><h2 className="mb-3 text-lg font-bold text-primary">{point.t}</h2><p className="leading-loose text-muted-foreground">{point.d}</p></div>)}</div>
    <section className="mt-8 rounded-2xl border border-border bg-card p-8"><h2 className="mb-4 text-2xl font-bold">كيف نقدم المعلومات؟</h2><p className="leading-loose text-muted-foreground">نستخدم أوصافاً عربية تحريرية وروابط رسمية، ونوضح الفرق بين المجاني والمدفوع والمجاني جزئياً. صفحات الأدوات تربط بمصادر التسعير بدلاً من عرض مبالغ غير مؤكدة. لا نعتبر أي أداة الأفضل للجميع؛ تختلف الملاءمة حسب المهمة ودعم اللغة والخصوصية والميزانية.</p><p className="mt-4 leading-loose text-muted-foreground">المقالات محتوى أصلي إرشادي من SmartAI Hub، وليست تجارب عملاء أو شهادات استخدام. قد تتغير خصائص الأدوات وخططها؛ راجع المزود مباشرة، وأبلغنا إذا لاحظت معلومة تحتاج إلى تصحيح.</p></section>
    <section className="mt-8 rounded-2xl border border-border bg-card p-8"><h2 className="mb-4 text-2xl font-bold">ساهم في تحسين الدليل</h2><p className="leading-loose text-muted-foreground">يمكنك اقتراح أداة من زر «أضف أداة» أو التواصل عبر البريد الظاهر في صفحة التواصل. تجهز النافذة رسالة في تطبيق بريدك؛ عليك إرسالها بنفسك. نراجع الاقتراحات دون وعد بالإدراج أو زمن محدد للرد.</p></section>
  </section></SiteLayout>;
}
