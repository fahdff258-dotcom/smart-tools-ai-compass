export type CategoryId = "writing" | "image" | "video" | "coding" | "education";

export const categories: { id: CategoryId; name: string; icon: string }[] = [
  { id: "writing", name: "الكتابة بالذكاء الاصطناعي", icon: "✍️" },
  { id: "image", name: "توليد الصور", icon: "🎨" },
  { id: "video", name: "الفيديو", icon: "🎬" },
  { id: "coding", name: "البرمجة", icon: "💻" },
  { id: "education", name: "التعليم والإنتاجية", icon: "📚" },
];

export type Tool = {
  name: string;
  description: string;
  category: CategoryId;
  url: string;
  featured?: boolean;
};

export const tools: Tool[] = [
  { name: "ChatGPT", description: "مساعد محادثة من OpenAI للكتابة والإجابة عن الأسئلة وتلخيص النصوص.", category: "writing", url: "https://chatgpt.com", featured: true },
  { name: "Claude", description: "مساعد ذكي من Anthropic متميز في الكتابة الطويلة وتحليل المستندات.", category: "writing", url: "https://claude.ai", featured: true },
  { name: "Grammarly", description: "تدقيق لغوي وتحسين أسلوب الكتابة باللغة الإنجليزية.", category: "writing", url: "https://www.grammarly.com" },
  { name: "Jasper", description: "منصة لكتابة المحتوى التسويقي والإعلانات للشركات.", category: "writing", url: "https://www.jasper.ai" },
  { name: "QuillBot", description: "إعادة صياغة النصوص وتلخيصها وتحسين جودتها.", category: "writing", url: "https://quillbot.com" },
  { name: "Midjourney", description: "توليد صور فنية عالية الجودة من الأوصاف النصية.", category: "image", url: "https://www.midjourney.com", featured: true },
  { name: "Adobe Firefly", description: "أدوات Adobe لتوليد الصور وتعديلها بأمان تجاري.", category: "image", url: "https://firefly.adobe.com" },
  { name: "Leonardo.Ai", description: "توليد صور وأصول للألعاب والتصميم بتحكم دقيق.", category: "image", url: "https://leonardo.ai" },
  { name: "Ideogram", description: "توليد صور تتقن كتابة النصوص داخل التصميم.", category: "image", url: "https://ideogram.ai" },
  { name: "Runway", description: "توليد مقاطع الفيديو وتحريرها بأدوات ذكاء اصطناعي متقدمة.", category: "video", url: "https://runwayml.com", featured: true },
  { name: "Synthesia", description: "إنشاء فيديوهات بمقدمين افتراضيين وبلغات متعددة.", category: "video", url: "https://www.synthesia.io" },
  { name: "Pika", description: "تحويل النصوص والصور إلى مقاطع فيديو قصيرة.", category: "video", url: "https://pika.art" },
  { name: "CapCut", description: "محرر فيديو بميزات ذكية مثل الترجمة التلقائية وإزالة الخلفية.", category: "video", url: "https://www.capcut.com" },
  { name: "GitHub Copilot", description: "مساعد برمجة ذكي يقترح الأكواد ويكملها داخل محرر الكود مباشرة.", category: "coding", url: "https://github.com/features/copilot", featured: true },
  { name: "Cursor", description: "محرر أكواد مبني على الذكاء الاصطناعي يفهم مشروعك بالكامل ويعدّل الملفات بطلب نصي.", category: "coding", url: "https://cursor.com" },
  { name: "Replit", description: "بيئة تطوير سحابية مع وكيل ذكي يبني التطبيقات وينشرها من المتصفح.", category: "coding", url: "https://replit.com" },
  { name: "Lovable", description: "منصة لبناء تطبيقات ومواقع ويب كاملة عبر المحادثة بالذكاء الاصطناعي.", category: "coding", url: "https://lovable.dev" },
  { name: "Tabnine", description: "إكمال تلقائي للأكواد يدعم عشرات اللغات مع خيارات خصوصية للشركات.", category: "coding", url: "https://www.tabnine.com" },
  { name: "Notion AI", description: "مساعد ذكي داخل Notion لتنظيم الملاحظات وكتابة المستندات.", category: "education", url: "https://www.notion.com/product/ai", featured: true },
  { name: "Khanmigo", description: "معلم ذكي من أكاديمية خان يساعد الطلاب على التعلم.", category: "education", url: "https://www.khanmigo.ai" },
  { name: "Perplexity", description: "محرك بحث بالذكاء الاصطناعي يقدم إجابات مع المصادر.", category: "education", url: "https://www.perplexity.ai", featured: true },
  { name: "NotebookLM", description: "أداة Google لفهم المستندات وتلخيصها وطرح الأسئلة عليها.", category: "education", url: "https://notebooklm.google" },
  { name: "Otter.ai", description: "تفريغ الاجتماعات صوتيًا وتلخيصها تلقائيًا.", category: "education", url: "https://otter.ai" },
];

export function filterTools(list: Tool[], q: string, cat: string): Tool[] {
  const query = q.trim().toLowerCase();
  return list.filter(
    (t) =>
      (cat === "" || t.category === cat) &&
      (query === "" || t.name.toLowerCase().includes(query) || t.description.includes(query)),
  );
}

export function categoryName(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.name ?? "";
}
