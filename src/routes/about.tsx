import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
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
  { t: "أدوات حقيقية فقط", d: "نختار أدوات معروفة ونضع روابط مواقعها الرسمية مباشرة." },
  { t: "محتوى عربي", d: "وصف واضح ومختصر لكل أداة بلغتك." },
  { t: "تصنيف منظم", d: "الكتابة، الصور، الفيديو، والتعليم والإنتاجية." },
];

function About() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-4xl px-4 py-20">
        <h1 className="mb-6 text-4xl font-extrabold">من <span className="text-gradient-brand">نحن</span></h1>
        <p className="mb-12 text-lg leading-loose text-muted-foreground">
          SmartAI Hub دليل عربي يساعدك على اكتشاف أدوات الذكاء الاصطناعي المناسبة لعملك ودراستك وإبداعك، دون عناء البحث بين مئات المواقع.
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          {points.map((p) => (
            <div key={p.t} className="rounded-2xl border border-border bg-card p-6">
              <h2 className="mb-2 text-lg font-bold text-primary">{p.t}</h2>
              <p className="text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
