import type { Lang } from "./i18n";

/** Hand-written, tool-specific page content. Only facts stated on the tool's official pages. */
export interface ToolProfileText { features: string[]; limitations: string[]; prompts: string[]; arabicSupport: string; }
export interface ToolProfile {
  source: string;
  text: Record<Lang, ToolProfileText>;
  /** Owner-written "Our experience" text; the section stays hidden while empty. */
  experience?: Partial<Record<Lang, string>>;
}

export const toolProfiles: Record<string, ToolProfile> = {
  chatgpt: {
    source: "https://help.openai.com/en/articles/8357869-changing-the-language-of-chatgpts-menus-and-controls",
    text: {
      en: {
        features: [
          "Search the web for current information, with links to the sources it used.",
          "Upload documents, spreadsheets and images to summarize, compare or analyze them.",
          "Have spoken conversations with Voice on the web and in the iOS and Android apps.",
        ],
        limitations: [
          "It can give incorrect or misleading answers, even when it sounds confident, so check important facts against reliable sources.",
          "On the free plan, file and image uploads, data analysis and image creation have their own usage limits; once one is reached, you wait for it to reset.",
        ],
        prompts: [
          "Rewrite this paragraph in a clear, professional tone and keep it under 120 words: [paste text]",
          "Summarize the attached document in 5 bullet points, then list 3 questions I should ask about it.",
          "Plan a 4-week study schedule to learn [topic] with 30 minutes a day, and suggest a small exercise for each week.",
        ],
        arabicSupport: "Arabic is one of the languages you can choose for ChatGPT's menus and controls (Settings > General > App language). To get replies in Arabic, ask for them in the chat; you don't need to change the setting.",
      },
      ar: {
        features: [
          "البحث في الويب عن معلومات حديثة مع روابط للمصادر التي استخدمها.",
          "رفع المستندات وجداول البيانات والصور لتلخيصها أو مقارنتها أو تحليلها.",
          "إجراء محادثات صوتية عبر ميزة Voice على الويب وفي تطبيقي iOS وAndroid.",
        ],
        limitations: [
          "قد يقدّم إجابات خاطئة أو مضللة حتى لو بدا واثقاً، لذا تحقق من المعلومات المهمة من مصادر موثوقة.",
          "في الخطة المجانية، لرفع الملفات والصور وتحليل البيانات وإنشاء الصور حدود استخدام خاصة بها، وعند بلوغ أحدها تنتظر حتى يُعاد ضبطه.",
        ],
        prompts: [
          "أعد صياغة هذه الفقرة بأسلوب واضح ومهني في أقل من 120 كلمة: [ألصق النص]",
          "لخّص المستند المرفق في 5 نقاط، ثم اقترح 3 أسئلة يجب أن أطرحها حوله.",
          "ضع لي خطة دراسة لمدة 4 أسابيع لتعلّم [الموضوع] بمعدل 30 دقيقة يومياً، مع تمرين صغير لكل أسبوع.",
        ],
        arabicSupport: "العربية من اللغات المتاحة لقوائم ChatGPT وعناصر التحكم فيه (الإعدادات > عام > لغة التطبيق). ولتحصل على الردود بالعربية اطلب ذلك في المحادثة دون الحاجة إلى تغيير الإعداد.",
      },
      fr: {
        features: [
          "Rechercher sur le web des informations récentes, avec des liens vers les sources utilisées.",
          "Importer des documents, des tableurs et des images pour les résumer, les comparer ou les analyser.",
          "Avoir des conversations orales avec Voice sur le web et dans les applications iOS et Android.",
        ],
        limitations: [
          "Il peut donner des réponses fausses ou trompeuses, même avec assurance : vérifiez les informations importantes auprès de sources fiables.",
          "Avec le forfait gratuit, l’import de fichiers et d’images, l’analyse de données et la création d’images ont chacun leur propre limite ; une fois atteinte, il faut attendre sa réinitialisation.",
        ],
        prompts: [
          "Réécris ce paragraphe sur un ton clair et professionnel en moins de 120 mots : [coller le texte]",
          "Résume le document joint en 5 points, puis propose 3 questions à poser à son sujet.",
          "Prépare un programme de 4 semaines pour apprendre [sujet] à raison de 30 minutes par jour, avec un petit exercice par semaine.",
        ],
        arabicSupport: "L’arabe fait partie des langues proposées pour les menus et commandes de ChatGPT (Paramètres > Général > Langue de l’application). Pour obtenir des réponses en arabe, demandez-le dans la conversation, sans changer ce réglage.",
      },
    },
  },
};
