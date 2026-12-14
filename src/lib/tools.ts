export type CategoryId = "writing" | "image" | "video" | "education" | "productivity" | "coding";
export type PricingId = "free" | "paid" | "freemium";

export const categories: { id: CategoryId; name: string; icon: string }[] = [
  { id: "writing", name: "الكتابة", icon: "✍️" },
  { id: "image", name: "توليد الصور", icon: "🎨" },
  { id: "video", name: "الفيديو", icon: "🎬" },
  { id: "education", name: "التعليم", icon: "📚" },
  { id: "productivity", name: "الإنتاجية", icon: "⚡" },
  { id: "coding", name: "البرمجة", icon: "💻" },
];

export const pricingLabels: Record<PricingId, string> = {
  free: "مجاني", paid: "مدفوع", freemium: "مجاني جزئياً",
};

export type Tool = {
  name: string;
  description: string;
  category: CategoryId;
  url: string;
  pricing: PricingId;
  pricingSource: string;
  pricingNote?: string;
  bestFor: string;
  featured?: boolean;
  /** ISO date this profile's details and pricing were last checked; defaults to CATALOG_REVIEWED. */
  lastUpdated?: string;
  /** Interface or chat officially usable in Arabic. Only set when confirmed. */
  arabic?: boolean;
  /** Core feature usable without creating an account. Only set when confirmed. */
  noSignup?: boolean;
};

// Fixed curated sample directory; pricing categories checked against official pages.
// Limited trials are not free plans. Recheck sources before changing classifications.
export const tools: Tool[] = [
  { name: "ChatGPT", description: "مساعد من OpenAI لصياغة النصوص وتلخيصها وتطوير الأفكار عبر المحادثة.", category: "writing", url: "https://chatgpt.com", pricing: "freemium", pricingSource: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq", bestFor: "حوّل أفكارك إلى مسودة مقال أو رسالة واضحة.", featured: true, arabic: true, noSignup: true },
  { name: "Claude", description: "مساعد من Anthropic لكتابة المحتوى الطويل وتحليل المستندات ومراجعة النصوص.", category: "writing", url: "https://claude.ai", pricing: "freemium", pricingSource: "https://claude.com/pricing", bestFor: "ارفع مستنداً واطلب تلخيصه أو تحسين أسلوبه.", featured: true, arabic: true },
  { name: "Grammarly", description: "أداة لتدقيق الكتابة وتحسين القواعد والنبرة والوضوح، خصوصاً باللغة الإنجليزية.", category: "writing", url: "https://www.grammarly.com", pricing: "freemium", pricingSource: "https://www.grammarly.com/plans", bestFor: "راجع رسائل العمل والنصوص الإنجليزية قبل إرسالها." },
  { name: "Jasper", description: "منصة لإنشاء محتوى تسويقي متسق مع صوت العلامة التجارية وإدارة حملات المحتوى.", category: "writing", url: "https://www.jasper.ai", pricing: "paid", pricingSource: "https://www.jasper.ai/pricing", bestFor: "أنشئ مسودات إعلانات ووصف منتجات لعلامتك التجارية." },
  { name: "QuillBot", description: "أدوات لإعادة صياغة النصوص وتلخيصها وتدقيقها مع دعم يختلف حسب اللغة والميزة.", category: "writing", url: "https://quillbot.com", pricing: "freemium", pricingSource: "https://quillbot.com/premium", bestFor: "جرّب صياغات بديلة دون تغيير الفكرة الأساسية." },
  { name: "Midjourney", description: "منصة لتوليد صور فنية وتصميمات بصرية من الأوصاف النصية والصور المرجعية.", category: "image", url: "https://www.midjourney.com", pricing: "paid", pricingSource: "https://www.midjourney.com/pricing", bestFor: "صف المشهد والإضاءة والأسلوب للحصول على تصور بصري.", featured: true },
  { name: "Adobe Firefly", description: "مجموعة Adobe لتوليد الصور وتعديلها بالتعبئة التوليدية وتطوير الأفكار البصرية.", category: "image", url: "https://www.adobe.com/products/firefly.html", pricing: "freemium", pricingSource: "https://www.adobe.com/products/firefly/plans.html", bestFor: "عدّل جزءاً من صورة أو أضف عناصر بوصف نصي." },
  { name: "Leonardo.Ai", description: "منصة لإنشاء الصور والأصول البصرية والتحكم في أسلوبها باستخدام مراجع وأدوات تحرير.", category: "image", url: "https://leonardo.ai", pricing: "freemium", pricingSource: "https://leonardo.ai/pricing", bestFor: "ابتكر أصولاً بصرية للألعاب والتصميم بأسلوب متناسق." },
  { name: "Ideogram", description: "أداة لتوليد الصور والتصميمات، مع اهتمام بإدماج النصوص داخل الصورة.", category: "image", url: "https://ideogram.ai", pricing: "paid", pricingSource: "https://docs.ideogram.ai/plans-and-billing/available-plans", pricingNote: "الحسابات الجديدة تحتاج رصيداً مدفوعاً؛ قد تتاح أرصدة مجانية لحسابات مؤهلة.", bestFor: "صمّم ملصقاً بنص قصير ثم راجع دقة الحروف." },
  { name: "Canva AI", description: "أدوات Canva الذكية لتوليد الصور وتحريرها وتحويل الأفكار إلى تصميمات قابلة للتخصيص.", category: "image", url: "https://www.canva.com/magic/", pricing: "freemium", pricingSource: "https://www.canva.com/pricing/", bestFor: "أنشئ صورة لمنشور ثم نسّقها داخل تصميم جاهز.", arabic: true },
  { name: "Runway", description: "منصة لإنشاء الفيديو من النصوص والصور وتحريره بأدوات ذكاء اصطناعي.", category: "video", url: "https://runway.com", pricing: "freemium", pricingSource: "https://runway.com/pricing", pricingNote: "رصيد الخطة المجانية يُمنح مرة واحدة ولا يتجدد.", bestFor: "حوّل صورة إلى لقطة قصيرة مع وصف لحركة الكاميرا.", featured: true },
  { name: "Synthesia", description: "إنشاء فيديوهات بمقدّمين افتراضيين وتعليق صوتي متعدد اللغات انطلاقاً من نص.", category: "video", url: "https://www.synthesia.io", pricing: "freemium", pricingSource: "https://www.synthesia.io/pricing", bestFor: "حوّل نصاً تدريبياً إلى فيديو توضيحي بمقدّم افتراضي." },
  { name: "Pika", description: "أداة لتوليد مقاطع فيديو قصيرة من النصوص والصور وإضافة تأثيرات بصرية.", category: "video", url: "https://pika.art", pricing: "freemium", pricingSource: "https://pika.art/pricing", bestFor: "حرّك صورة منتج أو جرّب تأثيراً على مقطع قصير." },
  { name: "CapCut", description: "محرر فيديو يتضمن أدوات ذكية للترجمة التلقائية وإزالة الخلفية وتسهيل المونتاج.", category: "video", url: "https://www.capcut.com", pricing: "freemium", pricingSource: "https://www.capcut.com/pricing", bestFor: "جهّز مقطعاً للشبكات الاجتماعية وأضف ترجمة مصاحبة." },
  { name: "HeyGen", description: "منصة لإنتاج فيديوهات بأفاتار وترجمة الفيديو مع خيارات لمزامنة حركة الشفاه.", category: "video", url: "https://www.heygen.com", pricing: "freemium", pricingSource: "https://www.heygen.com/pricing", bestFor: "أنشئ شرحاً قصيراً أو نسخة بلغة أخرى من فيديو." },
  { name: "Khanmigo", description: "مساعد تعليمي من أكاديمية خان يدعم التعلم الموجّه وإعداد مواد للمعلمين.", category: "education", url: "https://www.khanmigo.ai", pricing: "freemium", pricingSource: "https://www.khanmigo.ai/pricing", pricingNote: "أدوات المعلمين مجانية للمؤهلين؛ تعليم الطلاب مدفوع والتوفر يختلف حسب البلد.", bestFor: "استكشف خطوات الحل بدلاً من الاكتفاء بالإجابة النهائية." },
  { name: "Gemini Notebook (NotebookLM)", description: "أداة Google لدراسة المصادر التي تضيفها وتحويلها إلى ملخصات ومواد للمراجعة.", category: "education", url: "https://notebook.google", pricing: "freemium", pricingSource: "https://notebook.google/plans", bestFor: "ارفع مراجعك واطلب ملخصاً وأسئلة مراجعة مرتبطة بها.", featured: true },
  { name: "Quizlet", description: "منصة للمذاكرة بالبطاقات التعليمية والاختبارات مع أدوات ذكية لإعداد مواد دراسية.", category: "education", url: "https://quizlet.com", pricing: "freemium", pricingSource: "https://quizlet.com/upgrade", bestFor: "حوّل مفاهيم الدرس إلى بطاقات واختبر نفسك بها." },
  { name: "Elicit", description: "مساعد بحثي للعثور على الأوراق العلمية وتلخيصها ومقارنة المعلومات المستخرجة منها.", category: "education", url: "https://elicit.com", pricing: "freemium", pricingSource: "https://elicit.com/pricing", bestFor: "ابحث بسؤال علمي ثم راجع الأوراق والمصادر الأصلية." },
  { name: "Google Gemini", description: "مساعد Google للمحادثة وشرح المفاهيم وتطوير الأفكار مع أدوات للتعلم الموجّه.", category: "education", url: "https://gemini.google/students/", pricing: "freemium", pricingSource: "https://gemini.google/subscriptions/", bestFor: "اطلب شرح مفهوم بمثال ثم أسئلة للتأكد من فهمك.", arabic: true },
  { name: "Notion AI", description: "مساعد داخل Notion للبحث في مساحة العمل وصياغة المستندات وتلخيص الملاحظات.", category: "productivity", url: "https://www.notion.com/product/ai", pricing: "paid", pricingSource: "https://www.notion.com/help/notion-ai-faqs", pricingNote: "تجربة محدودة متاحة؛ استخدام ميزات AI المستمر ضمن الخطط المؤهلة المدفوعة.", bestFor: "حوّل ملاحظات فريقك إلى ملخص وخطوات عمل.", featured: true },
  { name: "Perplexity", description: "محرك إجابات بالذكاء الاصطناعي يجمع المعلومات ويعرض روابط المصادر للاستزادة.", category: "productivity", url: "https://www.perplexity.ai", pricing: "freemium", pricingSource: "https://www.perplexity.ai/hub/pricing", bestFor: "ابدأ بحثاً سريعاً ثم تحقق من المصادر المرفقة.", arabic: true, noSignup: true },
  { name: "Otter.ai", description: "أداة لتفريغ المحادثات والاجتماعات وتلخيصها؛ دعم اللغات يختلف عن دعم العربية.", category: "productivity", url: "https://otter.ai", pricing: "freemium", pricingSource: "https://otter.ai/pricing", bestFor: "لخّص اجتماعاً بلغة مدعومة واستخرج نقاط المتابعة." },
  { name: "Gamma", description: "أداة لإنشاء عروض تقديمية ومستندات وصفحات من الأفكار أو النصوص بمساعدة AI.", category: "productivity", url: "https://gamma.app", pricing: "freemium", pricingSource: "https://gamma.app/pricing", pricingNote: "رصيد AI المجاني الأولي لا يتجدد شهرياً.", bestFor: "حوّل مخطط أفكارك إلى مسودة عرض تقديمي." },
  { name: "Microsoft Copilot", description: "مساعد Microsoft للبحث والكتابة وتنظيم الأفكار، مع تكاملات إضافية حسب الاشتراك.", category: "productivity", url: "https://www.microsoft.com/en-us/copilot", pricing: "freemium", pricingSource: "https://www.microsoft.com/en-us/copilot/pricing/individuals", bestFor: "اطلب مسودة رسالة أو قائمة مهام لخطة عمل.", arabic: true, noSignup: true },
  { name: "GitHub Copilot", description: "مساعد برمجة لاقتراح الأكواد وشرحها ومراجعتها داخل بيئات التطوير المدعومة.", category: "coding", url: "https://github.com/features/copilot", pricing: "freemium", pricingSource: "https://github.com/features/copilot/plans", bestFor: "اطلب اقتراح دالة ثم راجعها واختبرها قبل اعتمادها.", featured: true },
  { name: "Cursor", description: "محرر أكواد بمساعد ذكي يفهم سياق المشروع ويقترح تعديلات على الملفات.", category: "coding", url: "https://cursor.com", pricing: "freemium", pricingSource: "https://cursor.com/help/account-and-billing/pricing", bestFor: "اشرح التعديل المطلوب وراجع الفروق قبل حفظه." },
  { name: "Replit", description: "بيئة تطوير سحابية مع وكيل ذكي يساعد على إنشاء التطبيقات وتشغيلها ونشرها.", category: "coding", url: "https://replit.com", pricing: "paid", pricingSource: "https://replit.com/pricing", bestFor: "ابدأ نموذج تطبيق بوصف واضح للصفحات والوظائف." },
  { name: "Lovable", description: "منصة لإنشاء تطبيقات ومواقع ويب عبر المحادثة وتطويرها من خلال وصف المطلوب.", category: "coding", url: "https://lovable.dev", pricing: "freemium", pricingSource: "https://lovable.dev/pricing", bestFor: "صف فكرتك ثم حسّن الموقع خطوة بخطوة." },
  { name: "Tabnine", description: "مساعد برمجة يقدم إكمال الأكواد والمحادثة مع خيارات نشر وخصوصية للمؤسسات.", category: "coding", url: "https://www.tabnine.com", pricing: "paid", pricingSource: "https://docs.tabnine.com/main/welcome/readme/tabnine-subscription-plans", bestFor: "ساعد فريق التطوير مع مراعاة متطلبات خصوصية الأكواد." },
];

export type ToolFilters = { pricing?: string; arabic?: boolean; noSignup?: boolean; sort?: string };

/** Date the whole catalog's links and pricing were last checked against official pages. */
export const CATALOG_REVIEWED = "2026-12-12";

export function toolLastUpdated(t: Tool): string {
  return t.lastUpdated ?? CATALOG_REVIEWED;
}

export function formatArabicDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("ar", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export function filterTools(list: Tool[], q: string, cat: string, f: ToolFilters = {}): Tool[] {
  const query = q.trim().toLowerCase();
  const out = list.filter(
    (t) =>
      (cat === "" || t.category === cat) &&
      (!f.pricing || t.pricing === f.pricing) &&
      (!f.arabic || t.arabic === true) &&
      (!f.noSignup || t.noSignup === true) &&
      (query === "" || t.name.toLowerCase().includes(query) || t.description.includes(query) || t.bestFor.includes(query)),
  );
  return f.sort === "az" ? out.toSorted((a, b) => a.name.localeCompare(b.name, "en")) : out;
}

export function categoryName(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.name ?? "";
}
