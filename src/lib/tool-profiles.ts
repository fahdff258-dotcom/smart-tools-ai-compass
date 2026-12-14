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
    source: "https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq",
    text: {
      en: {
        features: [
          "Search the web from inside a conversation to get answers with links to sources.",
          "Upload files and images to ask questions about them, summarize them or analyze data.",
          "Talk with it out loud using voice mode in the mobile and desktop apps.",
        ],
        limitations: [
          "Answers can be wrong or out of date, so important facts need checking against reliable sources.",
          "The free plan has usage limits on the most capable model and on features such as file uploads and image generation.",
        ],
        prompts: [
          "Rewrite this paragraph in a clear, professional tone and keep it under 120 words: [paste text]",
          "Summarize the attached document in 5 bullet points, then list 3 questions I should ask about it.",
          "Plan a 4-week study schedule to learn [topic] with 30 minutes a day, and suggest a small exercise for each week.",
        ],
        arabicSupport: "You can write to ChatGPT in Arabic and it answers in Arabic. Arabic is on OpenAI's list of supported languages; quality can vary between Modern Standard Arabic and dialects, so review the wording before you use it.",
      },
      ar: {
        features: [
          "البحث في الويب من داخل المحادثة للحصول على إجابات مع روابط للمصادر.",
          "رفع الملفات والصور لطرح أسئلة عنها أو تلخيصها أو تحليل البيانات.",
          "التحدث معه صوتياً عبر الوضع الصوتي في تطبيقات الهاتف وسطح المكتب.",
        ],
        limitations: [
          "قد تكون الإجابات خاطئة أو قديمة، لذا تحقق من المعلومات المهمة من مصادر موثوقة.",
          "الخطة المجانية لها حدود استخدام للنموذج الأقوى ولميزات مثل رفع الملفات وتوليد الصور.",
        ],
        prompts: [
          "أعد صياغة هذه الفقرة بأسلوب واضح ومهني في أقل من 120 كلمة: [ألصق النص]",
          "لخّص المستند المرفق في 5 نقاط، ثم اقترح 3 أسئلة يجب أن أطرحها حوله.",
          "ضع لي خطة دراسة لمدة 4 أسابيع لتعلّم [الموضوع] بمعدل 30 دقيقة يومياً، مع تمرين صغير لكل أسبوع.",
        ],
        arabicSupport: "يمكنك الكتابة إلى ChatGPT بالعربية ويجيبك بالعربية. العربية ضمن قائمة اللغات المدعومة لدى OpenAI، وقد تختلف الجودة بين الفصحى واللهجات، لذا راجع الصياغة قبل استخدامها.",
      },
      fr: {
        features: [
          "Rechercher sur le web depuis la conversation pour obtenir des réponses avec des liens vers les sources.",
          "Importer des fichiers et des images pour poser des questions, les résumer ou analyser des données.",
          "Discuter à voix haute grâce au mode vocal des applications mobile et ordinateur.",
        ],
        limitations: [
          "Les réponses peuvent être fausses ou dépassées : vérifiez les informations importantes auprès de sources fiables.",
          "Le forfait gratuit limite l’usage du modèle le plus performant et de fonctions comme l’import de fichiers et la génération d’images.",
        ],
        prompts: [
          "Réécris ce paragraphe sur un ton clair et professionnel en moins de 120 mots : [coller le texte]",
          "Résume le document joint en 5 points, puis propose 3 questions à poser à son sujet.",
          "Prépare un programme de 4 semaines pour apprendre [sujet] à raison de 30 minutes par jour, avec un petit exercice par semaine.",
        ],
        arabicSupport: "Vous pouvez écrire à ChatGPT en arabe et il répond en arabe. L’arabe figure dans la liste des langues prises en charge par OpenAI ; la qualité peut varier entre l’arabe standard et les dialectes, relisez donc le texte avant de l’utiliser.",
      },
    },
  },
};
