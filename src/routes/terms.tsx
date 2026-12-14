import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { termsSections } from "@/lib/legal";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/terms")({ staticData: { sitemap: true }, head: () => pageHead("شروط الاستخدام", "شروط تصفح دليل SmartAI Hub واستخدام محتواه وروابط الأدوات الخارجية.", "/terms"), component: Terms });
function Terms() { return <ContentPage title="شروط الاستخدام" intro="يرجى قراءة هذه الشروط لفهم دور الدليل وحدود المعلومات وحقوقك عند استخدامه." sections={termsSections} />; }
