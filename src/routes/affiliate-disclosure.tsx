import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { pageHead } from "@/lib/page-head";

const sections = [
  { title: "ما هي الروابط التابعة؟", paragraphs: ["الرابط التابع (Affiliate) رابط خاص قد يمنح SmartAI Hub عمولة إذا اشتركت في خدمة أو اشتريتها بعد الضغط عليه، دون أي تكلفة إضافية عليك."] },
  { title: "الوضع الحالي", paragraphs: ["حتى الآن، جميع الروابط في الدليل روابط رسمية مباشرة لمواقع الأدوات، ولا يحصل SmartAI Hub على أي عمولة منها.", "إذا أضفنا روابط تابعة مستقبلاً، فسيظهر بجانب كل رابط منها تنبيه واضح، وسنحدّث هذه الصفحة."] },
  { title: "استقلالية المحتوى", paragraphs: ["لا تؤثر أي شراكة على تصنيف الأدوات أو وصفها أو نوع تسعيرها. نعرض معلومات التسعير كما تنشرها المصادر الرسمية، ولا ننشر مراجعات أو تقييمات مختلقة."] },
  { title: "الخصوصية", paragraphs: ["عند تفعيل تتبع النقرات مستقبلاً، سنحسب عدد النقرات على كل رابط فقط، دون حفظ اسمك أو بريدك أو عنوان IP الخاص بك. التفاصيل في سياسة الخصوصية."] },
];

export const Route = createFileRoute("/affiliate-disclosure")({
  staticData: { sitemap: true },
  head: () => pageHead("إفصاح الروابط التابعة", "كيف يتعامل SmartAI Hub مع الروابط التابعة والعمولات وما يعنيه ذلك لك.", "/affiliate-disclosure"),
  component: () => <ContentPage title="إفصاح الروابط التابعة" intro="نلتزم بالشفافية الكاملة حول أي علاقة مالية قد تربطنا بالأدوات المعروضة." sections={sections} />,
});
