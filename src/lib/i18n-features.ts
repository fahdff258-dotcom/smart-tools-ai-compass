import type { Lang } from "./i18n";

const ar = {
  nav: { compare: "قارن", free: "أدوات مجانية", finder: "اعثر على أداة" },
  card: { compare: "قارن", logoAlt: (n: string) => `شعار ${n}` },
  compare: {
    title: "قارن أدوات الذكاء الاصطناعي", desc: "اختر حتى ثلاث أدوات وقارن التسعير والتصنيف ودعم العربية وأفضل الاستخدامات.",
    intro: "اختر حتى ثلاث أدوات من الدليل. نعرض فقط المعلومات الموثقة لدينا، وكل ما لم نتحقق منه يظهر بوضوح.",
    slot: (n: number) => `الأداة ${n}`, none: "— اختر أداة —", empty: "اختر أداة واحدة على الأقل لبدء المقارنة.",
    rows: { category: "التصنيف", pricing: "التسعير", arabic: "دعم العربية", noSignup: "استخدام بدون تسجيل", bestFor: "أفضل استخدام", features: "الميزات", source: "مصدر التسعير", site: "الموقع الرسمي" },
    yes: "مؤكد", unknown: "غير مؤكد لدينا", open: "فتح", note: "«غير مؤكد لدينا» لا يعني أن الميزة غير موجودة؛ تحقق من الموقع الرسمي.",
  },
  free: {
    title: "أدوات ذكاء اصطناعي مجانية", desc: "أدوات من الدليل توفر استخدامًا مجانيًا، مع توضيح الفرق بين المجاني بالكامل والخطط المجانية المحدودة.",
    intro: "نفرّق بين نوعين: أدوات مجانية بالكامل، وأدوات بخطة مجانية محدودة (Freemium) تتطلب الدفع لحدود أعلى أو ميزات إضافية.",
    fullyT: "مجانية بالكامل", fullyNone: "لا توجد حاليًا في دليلنا أداة نستطيع تأكيد أنها مجانية بالكامل دون حدود. لن نصنّف أداة كمجانية بالكامل دون مصدر رسمي.",
    limitedT: "خطط مجانية محدودة", limitedIntro: (n: number) => `${n} أداة تقدم استخدامًا مجانيًا محدودًا. حدود شائعة قد تنطبق:`,
    limits: ["عدد محدود من الطلبات أو الرصيد يوميًا أو شهريًا", "بعض النماذج أو الميزات المتقدمة متاحة للخطط المدفوعة فقط", "قيود على التصدير أو العلامة المائية أو الاستخدام التجاري", "قد تختلف الحدود حسب البلد وتتغير دون إشعار"],
    check: "راجع صفحة التسعير الرسمية لكل أداة لمعرفة حدودها الدقيقة.",
  },
  finder: {
    title: "اعثر على الأداة المناسبة", desc: "أجب عن ثلاثة أسئلة قصيرة لنقترح أدوات من الدليل تناسب مهمتك.",
    intro: "أجب عن ثلاثة أسئلة. نقترح أدوات مدرجة في الدليل فقط، وفق التصنيف والتسعير والمعلومات المؤكدة.",
    q1: "ماذا تريد أن تنجز؟", q2: "ما ميزانيتك؟", q3: "هل تحتاج واجهة أو محادثة بالعربية؟",
    tasks: { writing: "الكتابة", education: "الدراسة والتعلم", coding: "البرمجة", image: "الصور والتصميم", video: "الفيديو", productivity: "الإنتاجية والعمل" },
    budgets: { free: "أريد البدء مجانًا", any: "لا مانع من الدفع" }, arabic: { yes: "نعم، ضروري", no: "لا يهم" },
    results: (n: number) => `${n} أداة مقترحة`, none: "لا توجد أداة تطابق كل اختياراتك. جرّب تخفيف أحد الشروط.", start: "اختر نوع المهمة لعرض الاقتراحات.", reset: "ابدأ من جديد",
    arabicNote: "نعرض فقط الأدوات التي تأكدنا من دعمها للعربية؛ قد تدعمها أدوات أخرى.",
  },
  guides: { search: "ابحث في الأدلة", all: "كل التصنيفات", none: "لا توجد مقالات مطابقة.", related: "أدوات ذات صلة" },
};
export type FeatureDict = typeof ar;

const en: FeatureDict = {
  nav: { compare: "Compare", free: "Free tools", finder: "Tool finder" },
  card: { compare: "Compare", logoAlt: (n: string) => `${n} logo` },
  compare: {
    title: "Compare AI tools", desc: "Pick up to three tools and compare pricing, category, Arabic support and best uses.",
    intro: "Pick up to three tools from the directory. We only show information we have verified; anything unverified is clearly marked.",
    slot: (n: number) => `Tool ${n}`, none: "— Choose a tool —", empty: "Choose at least one tool to start comparing.",
    rows: { category: "Category", pricing: "Pricing", arabic: "Arabic support", noSignup: "Use without sign-up", bestFor: "Best use", features: "Features", source: "Pricing source", site: "Official website" },
    yes: "Confirmed", unknown: "Not confirmed by us", open: "Open", note: "“Not confirmed by us” doesn't mean the feature is missing; check the official site.",
  },
  free: {
    title: "Free AI tools", desc: "Directory tools you can use for free, separating fully free tools from limited free plans.",
    intro: "We separate two kinds: fully free tools, and tools with a limited free plan (freemium) that require payment for higher limits or extra features.",
    fullyT: "Fully free", fullyNone: "Our directory currently has no tool we can confirm is fully free without limits. We won't label a tool fully free without an official source.",
    limitedT: "Limited free plans", limitedIntro: (n: number) => `${n} tools offer limited free use. Common limits that may apply:`,
    limits: ["A limited number of requests or credits per day or month", "Some models or advanced features are reserved for paid plans", "Restrictions on exports, watermarks or commercial use", "Limits may vary by country and change without notice"],
    check: "Check each tool's official pricing page for its exact limits.",
  },
  finder: {
    title: "Find the right tool", desc: "Answer three short questions and we'll suggest directory tools that fit your task.",
    intro: "Answer three questions. We only suggest tools listed in the directory, based on category, pricing and verified information.",
    q1: "What do you want to do?", q2: "What's your budget?", q3: "Do you need an Arabic interface or chat?",
    tasks: { writing: "Writing", education: "Studying and learning", coding: "Coding", image: "Images and design", video: "Video", productivity: "Productivity and work" },
    budgets: { free: "I want to start free", any: "Paying is fine" }, arabic: { yes: "Yes, required", no: "Doesn't matter" },
    results: (n: number) => `${n} suggested ${n === 1 ? "tool" : "tools"}`, none: "No tool matches all your choices. Try relaxing one of them.", start: "Choose a task to see suggestions.", reset: "Start over",
    arabicNote: "We only show tools whose Arabic support we've confirmed; others may support it too.",
  },
  guides: { search: "Search the guides", all: "All categories", none: "No matching articles.", related: "Related tools" },
};

const fr: FeatureDict = {
  nav: { compare: "Comparer", free: "Outils gratuits", finder: "Trouver un outil" },
  card: { compare: "Comparer", logoAlt: (n: string) => `Logo de ${n}` },
  compare: {
    title: "Comparer des outils d'IA", desc: "Choisissez jusqu'à trois outils et comparez tarif, catégorie, prise en charge de l'arabe et meilleurs usages.",
    intro: "Choisissez jusqu'à trois outils de l'annuaire. Nous n'affichons que les informations vérifiées ; le reste est clairement signalé.",
    slot: (n: number) => `Outil ${n}`, none: "— Choisir un outil —", empty: "Choisissez au moins un outil pour commencer la comparaison.",
    rows: { category: "Catégorie", pricing: "Tarif", arabic: "Prise en charge de l'arabe", noSignup: "Utilisation sans inscription", bestFor: "Meilleur usage", features: "Fonctionnalités", source: "Source tarifaire", site: "Site officiel" },
    yes: "Confirmé", unknown: "Non confirmé par nous", open: "Ouvrir", note: "« Non confirmé par nous » ne signifie pas que la fonction est absente ; vérifiez sur le site officiel.",
  },
  free: {
    title: "Outils d'IA gratuits", desc: "Les outils de l'annuaire utilisables gratuitement, en distinguant les outils entièrement gratuits des offres gratuites limitées.",
    intro: "Nous distinguons deux cas : les outils entièrement gratuits, et ceux avec une offre gratuite limitée (freemium) qui demandent un paiement pour plus de limites ou de fonctions.",
    fullyT: "Entièrement gratuits", fullyNone: "Notre annuaire ne contient actuellement aucun outil dont nous pouvons confirmer qu'il est entièrement gratuit et sans limite. Nous ne classons pas un outil ainsi sans source officielle.",
    limitedT: "Offres gratuites limitées", limitedIntro: (n: number) => `${n} outils offrent un usage gratuit limité. Limites courantes possibles :`,
    limits: ["Un nombre limité de requêtes ou de crédits par jour ou par mois", "Certains modèles ou fonctions avancées réservés aux offres payantes", "Restrictions sur l'export, filigrane ou usage commercial", "Les limites peuvent varier selon le pays et changer sans préavis"],
    check: "Consultez la page tarifaire officielle de chaque outil pour connaître ses limites exactes.",
  },
  finder: {
    title: "Trouver le bon outil", desc: "Répondez à trois questions et nous vous suggérons des outils de l'annuaire adaptés à votre tâche.",
    intro: "Répondez à trois questions. Nous ne suggérons que des outils de l'annuaire, selon la catégorie, le tarif et les informations vérifiées.",
    q1: "Que voulez-vous faire ?", q2: "Quel est votre budget ?", q3: "Avez-vous besoin d'une interface ou d'un chat en arabe ?",
    tasks: { writing: "Écrire", education: "Étudier et apprendre", coding: "Programmer", image: "Images et design", video: "Vidéo", productivity: "Productivité et travail" },
    budgets: { free: "Je veux commencer gratuitement", any: "Payer ne me dérange pas" }, arabic: { yes: "Oui, indispensable", no: "Peu importe" },
    results: (n: number) => `${n} outil${n > 1 ? "s" : ""} suggéré${n > 1 ? "s" : ""}`, none: "Aucun outil ne correspond à tous vos choix. Essayez d'en assouplir un.", start: "Choisissez une tâche pour voir les suggestions.", reset: "Recommencer",
    arabicNote: "Nous n'affichons que les outils dont la prise en charge de l'arabe est confirmée ; d'autres peuvent aussi la proposer.",
  },
  guides: { search: "Rechercher dans les guides", all: "Toutes les catégories", none: "Aucun article correspondant.", related: "Outils associés" },
};

export const featureDicts: Record<Lang, FeatureDict> = { ar, en, fr };
