import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { privacySections } from "@/lib/legal";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/privacy")({ staticData: { sitemap: true }, head: () => pageHead("سياسة الخصوصية", "كيف يتعامل SmartAI Hub مع المراسلات وإحصاءات الزيارة واختيارات الخصوصية.", "/privacy"), component: Privacy });
function Privacy() {
  return <ContentPage title="سياسة الخصوصية" intro="نوضح هنا ما يجمعه الموقع، ولماذا، وكيف يمكنك التحكم في اختياراتك." sections={privacySections}><div className="mt-8 flex flex-wrap gap-5 text-primary"><a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">سياسة خصوصية Lovable ↗</a><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">سياسة خصوصية Google ↗</a></div></ContentPage>;
}
