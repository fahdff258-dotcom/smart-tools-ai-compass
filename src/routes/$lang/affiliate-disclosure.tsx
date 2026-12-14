import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/ContentPage";
import { pageHead } from "@/lib/page-head";
import { dictionaries, isLang, useT } from "@/lib/i18n";

const sections = [
  { title: "ما هي الروابط التابعة؟", paragraphs: ["الرابط التابع (Affiliate) رابط خاص قد يمنح SmartAI Hub عمولة إذا اشتركت في خدمة أو اشتريتها بعد الضغط عليه، دون أي تكلفة إضافية عليك."] },
  { title: "الوضع الحالي", paragraphs: ["حتى الآن، جميع الروابط في الدليل روابط رسمية مباشرة لمواقع الأدوات، ولا يحصل SmartAI Hub على أي عمولة منها.", "إذا أضفنا روابط تابعة مستقبلاً، فسيظهر بجانب كل رابط منها تنبيه واضح، وسنحدّث هذه الصفحة."] },
  { title: "استقلالية المحتوى", paragraphs: ["لا تؤثر أي شراكة على تصنيف الأدوات أو وصفها أو نوع تسعيرها. نعرض معلومات التسعير كما تنشرها المصادر الرسمية، ولا ننشر مراجعات أو تقييمات مختلقة."] },
  { title: "الخصوصية", paragraphs: ["عند تفعيل تتبع النقرات مستقبلاً، سنحسب عدد النقرات على كل رابط فقط، دون حفظ اسمك أو بريدك أو عنوان IP الخاص بك. التفاصيل في سياسة الخصوصية."] },
];

export const Route = createFileRoute("/$lang/affiliate-disclosure")({
  staticData: { sitemap: true },
  head: ({ params }) => { const lang = isLang(params.lang) ? params.lang : "ar"; const t = dictionaries[lang].legal; return pageHead(lang, t.affiliate, t.affiliateDesc, "/affiliate-disclosure"); },
  component: Affiliate,
});

function Affiliate() { const t = useT().legal; return <ContentPage arabicBody title={t.affiliate} intro={t.affiliateIntro} sections={sections} />; }
