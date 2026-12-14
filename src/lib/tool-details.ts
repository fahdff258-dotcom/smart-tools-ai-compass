import { type CategoryId, type Tool, tools } from "./tools";
import type { Lang } from "./i18n";
import { advantagesI18n, categoryFeaturesI18n } from "./tools-i18n";
import { localizeTool } from "./localized";
const categoryFeatures: Record<CategoryId, string[]> = {
  writing: ["تطوير مسودة كتابية قابلة للمراجعة", "تجربة صياغات تناسب الجمهور والغرض"],
  image: ["استكشاف أفكار بصرية انطلاقاً من وصف", "تجربة أساليب وتركيبات للصورة"],
  video: ["إعداد محتوى مرئي من فكرة أو مادة أولية", "تجربة مسار عمل للفيديو وفق الميزات المتاحة"],
  education: ["تنظيم مواد التعلم أو البحث", "دعم فهم المفاهيم والمراجعة مع التحقق من المصادر"],
  productivity: ["تنظيم المعلومات وتحويلها إلى مسودة عمل", "المساعدة في بدء مهمة معرفية أو متابعتها"],
  coding: ["المساعدة في تطوير مشروع برمجي", "مراجعة الاقتراحات وتجربتها قبل اعتمادها"],
};
const advantages: Record<CategoryId, string[]> = {
  writing: ["نقطة بداية للمسودة بدلاً من الصفحة الفارغة", "فرصة لتجربة التعبير بأكثر من أسلوب"],
  image: ["استكشاف اتجاه بصري قبل تنفيذ التصميم النهائي", "توضيح الفكرة من خلال أمثلة بصرية"],
  video: ["تجربة فكرة لمقطع قبل إنتاج نسخة نهائية", "إتاحة مسار عمل مرئي بحسب إمكانات الخطة"],
  education: ["تنويع طرق مراجعة المفهوم", "صياغة أسئلة تكشف نقاط الفهم الناقصة"],
  productivity: ["تقديم نقطة انطلاق لتنظيم المهمة", "تجميع الأفكار في صيغة قابلة للمراجعة"],
  coding: ["استكشاف مسار أولي لتنفيذ الفكرة", "توفير اقتراحات يمكن فحصها واختبارها"],
};
export function toolSlug(tool: Tool): string { return tool.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
const LEGACY_SLUGS: Record<string, string> = { "gemini-notebook-notebooklm": "google-notebooklm" };
export function findTool(slug: string): Tool | undefined { const target = LEGACY_SLUGS[slug] ?? slug; return tools.find(tool => toolSlug(tool) === target); }
export function toolDetails(tool: Tool, lang: Lang = "ar") {
  const t = localizeTool(tool, lang);
  if (lang === "ar") return { features: [t.description, ...categoryFeatures[tool.category]], advantages: advantages[tool.category] };
  return { features: [t.description, ...categoryFeaturesI18n[lang][tool.category]], advantages: advantagesI18n[lang][tool.category] };
}
