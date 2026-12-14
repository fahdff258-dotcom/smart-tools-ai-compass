import type { Lang } from "./i18n";

type HomeText = {
  eyebrow: string; picks: string; picksNote: string; browse: string; tools: (n: number) => string;
  whyTitle: string; why: { title: string; body: string }[]; directoryNote: string;
};

export const homeDicts: Record<Lang, HomeText> = {
  en: {
    eyebrow: "Independent AI tools directory",
    picks: "Editor's picks",
    picksNote: "A short selection from our featured tools.",
    browse: "Browse by category",
    tools: (n) => `${n} tools`,
    whyTitle: "Why use SmartAI Hub",
    why: [
      { title: "Official links only", body: "Every listing points to the tool's own website. No redirects, no copycat sites." },
      { title: "Pricing checked at the source", body: "Free, freemium or paid is taken from each tool's official pricing or help pages, with the date we last checked." },
      { title: "No invented reviews", body: "We don't publish star ratings, testimonials or usage numbers we can't verify." },
    ],
    directoryNote: "Filter by price, Arabic support or sign-up, and sort the list.",
  },
  ar: {
    eyebrow: "دليل مستقل لأدوات الذكاء الاصطناعي",
    picks: "اختيارات المحرر",
    picksNote: "مختارات قصيرة من أدواتنا المميزة.",
    browse: "تصفّح حسب التصنيف",
    tools: (n) => `${n} أدوات`,
    whyTitle: "لماذا SmartAI Hub",
    why: [
      { title: "روابط رسمية فقط", body: "كل أداة تقودك إلى موقعها الرسمي مباشرة، دون تحويلات أو مواقع مقلّدة." },
      { title: "تسعير من المصدر", body: "نوع التسعير (مجاني، مجاني جزئياً، مدفوع) مأخوذ من صفحات الأسعار أو المساعدة الرسمية، مع تاريخ آخر مراجعة." },
      { title: "بلا مراجعات مختلقة", body: "لا ننشر تقييمات نجوم أو شهادات أو أرقام استخدام لا يمكننا التحقق منها." },
    ],
    directoryNote: "صفِّ حسب السعر أو دعم العربية أو التسجيل، ورتّب القائمة.",
  },
  fr: {
    eyebrow: "Annuaire indépendant d'outils d'IA",
    picks: "Sélection de la rédaction",
    picksNote: "Une courte sélection parmi nos outils à la une.",
    browse: "Parcourir par catégorie",
    tools: (n) => `${n} outils`,
    whyTitle: "Pourquoi SmartAI Hub",
    why: [
      { title: "Liens officiels uniquement", body: "Chaque fiche renvoie au site officiel de l'outil, sans redirection ni site imitateur." },
      { title: "Tarifs vérifiés à la source", body: "Gratuit, freemium ou payant provient des pages tarifs ou d'aide officielles, avec la date de dernière vérification." },
      { title: "Aucun avis inventé", body: "Nous ne publions ni notes, ni témoignages, ni chiffres d'usage invérifiables." },
    ],
    directoryNote: "Filtrez par prix, prise en charge de l'arabe ou inscription, et triez la liste.",
  },
};
