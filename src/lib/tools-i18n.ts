import type { CategoryId } from "./tools";
export type ToolText = { description: string; bestFor: string; pricingNote?: string };
export const toolTexts: Record<"en" | "fr", Record<string, ToolText>> = {
  en: {
    "ChatGPT": { description: "An OpenAI assistant for drafting and summarizing text and developing ideas through conversation.", bestFor: "Turn your ideas into a clear article or message draft." },
    "Claude": { description: "An Anthropic assistant for long-form writing, document analysis, and text review.", bestFor: "Upload a document and ask for a summary or style improvement." },
    "Grammarly": { description: "A writing tool for checking and improving grammar, tone, and clarity, especially in English.", bestFor: "Review work emails and English texts before sending them." },
    "Jasper": { description: "A platform for creating marketing content consistent with a brand voice and managing content campaigns.", bestFor: "Create ad and product-description drafts for your brand." },
    "QuillBot": { description: "Tools for paraphrasing, summarizing, and proofreading text, with support varying by language and feature.", bestFor: "Try alternative wording without changing the core idea." },
    "Midjourney": { description: "A platform for generating artistic images and visual designs from text prompts and reference images.", bestFor: "Describe the scene, lighting, and style to get a visual concept." },
    "Adobe Firefly": { description: "Adobe tools for generating and editing images with generative fill and developing visual ideas.", bestFor: "Edit part of an image or add elements with a text prompt." },
    "Leonardo.Ai": { description: "A platform for creating images and visual assets and controlling their style with references and editing tools.", bestFor: "Create visual assets for games and design in a consistent style." },
    "Ideogram": { description: "A tool for generating images and designs, with a focus on incorporating text into images.", pricingNote: "New accounts require paid credits; free credits may be available to eligible accounts.", bestFor: "Design a poster with short text, then check the letter accuracy." },
    "Canva AI": { description: "Canva's AI tools for generating and editing images and turning ideas into customizable designs.", bestFor: "Create an image for a post, then format it in a ready-made design." },
    "Runway": { description: "A platform for creating video from text and images and editing it with AI tools.", pricingNote: "The free-plan credits are granted once and do not renew.", bestFor: "Turn an image into a short shot with a camera-motion prompt." },
    "Synthesia": { description: "Create videos with virtual presenters and multilingual voiceovers from text.", bestFor: "Turn training text into an explanatory video with a virtual presenter." },
    "Pika": { description: "A tool for generating short video clips from text and images and adding visual effects.", bestFor: "Animate a product image or try an effect on a short clip." },
    "CapCut": { description: "A video editor with AI tools for automatic captions, background removal, and easier editing.", bestFor: "Prepare a social media clip and add captions." },
    "HeyGen": { description: "A platform for producing avatar videos and translating video, with options for lip synchronization.", bestFor: "Create a short explainer or a version of a video in another language." },
    "Khanmigo": { description: "An educational assistant from Khan Academy that supports guided learning and teacher-material preparation.", pricingNote: "Teacher tools are free for eligible users; student tutoring is paid and availability varies by country.", bestFor: "Explore the steps to a solution instead of settling for the final answer." },
    "Gemini Notebook (NotebookLM)": { description: "A Google tool for studying sources you add and turning them into summaries and review materials.", bestFor: "Upload your references and ask for a summary and related review questions." },
    "Quizlet": { description: "A study platform with flashcards and tests, plus AI tools for preparing study materials.", bestFor: "Turn lesson concepts into flashcards and quiz yourself." },
    "Elicit": { description: "A research assistant for finding and summarizing scientific papers and comparing information extracted from them.", bestFor: "Search with a research question, then review the papers and original sources." },
    "Google Gemini": { description: "Google's assistant for conversation, explaining concepts, and developing ideas, with guided-learning tools.", bestFor: "Ask for a concept to be explained with an example, then request questions to check your understanding." },
    "Notion AI": { description: "An assistant within Notion for searching your workspace, drafting documents, and summarizing notes.", pricingNote: "A limited trial is available; ongoing use of AI features is included in eligible paid plans.", bestFor: "Turn your team's notes into a summary and action items." },
    "Perplexity": { description: "An AI answer engine that gathers information and provides links to sources for further reading.", bestFor: "Start a quick search, then check the cited sources." },
    "Otter.ai": { description: "A tool for transcribing and summarizing conversations and meetings; language support differs from Arabic support.", bestFor: "Summarize a meeting in a supported language and extract follow-up items." },
    "Gamma": { description: "A tool for creating presentations, documents, and pages from ideas or text with AI assistance.", pricingNote: "The initial free AI credits do not renew monthly.", bestFor: "Turn your outline of ideas into a presentation draft." },
    "Microsoft Copilot": { description: "Microsoft's assistant for research, writing, and organizing ideas, with additional integrations depending on the subscription.", bestFor: "Ask for a message draft or a task list for a work plan." },
    "GitHub Copilot": { description: "A coding assistant that suggests, explains, and reviews code within supported development environments.", bestFor: "Ask it to suggest a function, then review and test it before using it." },
    "Cursor": { description: "A code editor with an AI assistant that understands project context and suggests file changes.", bestFor: "Describe the change you want and review the diff before saving." },
    "Replit": { description: "A cloud development environment with an AI agent that helps create, run, and deploy applications.", bestFor: "Start an app prototype with a clear description of its pages and functions." },
    "Lovable": { description: "A platform for creating web applications and websites through conversation and developing them from a description.", bestFor: "Describe your idea, then improve the website step by step." },
    "Tabnine": { description: "A coding assistant offering code completion and chat, with deployment and privacy options for organizations.", bestFor: "Assist your development team while accounting for code-privacy requirements." }
  },
  fr: {
    "ChatGPT": { description: "Un assistant d’OpenAI pour rédiger et résumer des textes et développer des idées par la conversation.", bestFor: "Transformez vos idées en brouillon clair d’article ou de message." },
    "Claude": { description: "Un assistant d’Anthropic pour la rédaction longue, l’analyse de documents et la révision de textes.", bestFor: "Importez un document et demandez-en un résumé ou une amélioration du style." },
    "Grammarly": { description: "Un outil de rédaction pour vérifier et améliorer la grammaire, le ton et la clarté, surtout en anglais.", bestFor: "Relisez vos courriels professionnels et textes anglais avant de les envoyer." },
    "Jasper": { description: "Une plateforme de création de contenu marketing cohérent avec l’identité de marque et de gestion de campagnes de contenu.", bestFor: "Créez des brouillons de publicités et de descriptions de produits pour votre marque." },
    "QuillBot": { description: "Des outils de reformulation, de résumé et de correction, dont la prise en charge varie selon la langue et la fonctionnalité.", bestFor: "Essayez d’autres formulations sans changer l’idée principale." },
    "Midjourney": { description: "Une plateforme de génération d’images artistiques et de créations visuelles à partir de descriptions textuelles et d’images de référence.", bestFor: "Décrivez la scène, l’éclairage et le style pour obtenir un concept visuel." },
    "Adobe Firefly": { description: "Les outils d’Adobe pour générer et retoucher des images avec le remplissage génératif et développer des idées visuelles.", bestFor: "Modifiez une partie d’une image ou ajoutez des éléments à l’aide d’une description textuelle." },
    "Leonardo.Ai": { description: "Une plateforme de création d’images et de ressources visuelles, avec contrôle du style par références et outils de retouche.", bestFor: "Créez des ressources visuelles pour les jeux et le design dans un style cohérent." },
    "Ideogram": { description: "Un outil de génération d’images et de créations graphiques, particulièrement attentif à l’intégration de texte dans l’image.", pricingNote: "Les nouveaux comptes nécessitent des crédits payants ; des crédits gratuits peuvent être proposés aux comptes admissibles.", bestFor: "Concevez une affiche avec un texte court, puis vérifiez la précision des lettres." },
    "Canva AI": { description: "Les outils d’IA de Canva pour générer et retoucher des images et transformer des idées en créations personnalisables.", bestFor: "Créez une image pour une publication, puis mettez-la en forme dans un modèle prêt à l’emploi." },
    "Runway": { description: "Une plateforme de création de vidéos à partir de textes et d’images et de montage avec des outils d’IA.", pricingNote: "Les crédits du forfait gratuit sont accordés une seule fois et ne sont pas renouvelés.", bestFor: "Transformez une image en courte séquence en décrivant le mouvement de caméra." },
    "Synthesia": { description: "Création de vidéos avec des présentateurs virtuels et des voix off multilingues à partir d’un texte.", bestFor: "Transformez un texte de formation en vidéo explicative avec un présentateur virtuel." },
    "Pika": { description: "Un outil de génération de courtes vidéos à partir de textes et d’images, avec ajout d’effets visuels.", bestFor: "Animez l’image d’un produit ou essayez un effet sur une courte séquence." },
    "CapCut": { description: "Un éditeur vidéo doté d’outils d’IA pour le sous-titrage automatique, la suppression d’arrière-plan et un montage simplifié.", bestFor: "Préparez une vidéo pour les réseaux sociaux et ajoutez des sous-titres." },
    "HeyGen": { description: "Une plateforme de création de vidéos avec avatars et de traduction vidéo, avec des options de synchronisation labiale.", bestFor: "Créez une courte vidéo explicative ou une version dans une autre langue." },
    "Khanmigo": { description: "Un assistant pédagogique de Khan Academy qui accompagne l’apprentissage guidé et la préparation de ressources pour les enseignants.", pricingNote: "Les outils pour enseignants sont gratuits pour les personnes admissibles ; le tutorat des élèves est payant et sa disponibilité varie selon le pays.", bestFor: "Explorez les étapes de résolution au lieu de vous contenter de la réponse finale." },
    "Gemini Notebook (NotebookLM)": { description: "Un outil Google pour étudier les sources que vous ajoutez et les transformer en résumés et supports de révision.", bestFor: "Importez vos références et demandez un résumé ainsi que des questions de révision associées." },
    "Quizlet": { description: "Une plateforme de révision avec cartes mémoire et tests, ainsi que des outils d’IA pour préparer des supports d’étude.", bestFor: "Transformez les notions du cours en cartes mémoire et testez-vous." },
    "Elicit": { description: "Un assistant de recherche pour trouver et résumer des articles scientifiques et comparer les informations qui en sont extraites.", bestFor: "Lancez une recherche avec une question scientifique, puis examinez les articles et les sources originales." },
    "Google Gemini": { description: "L’assistant de Google pour converser, expliquer des notions et développer des idées, avec des outils d’apprentissage guidé.", bestFor: "Demandez l’explication d’une notion avec un exemple, puis des questions pour vérifier votre compréhension." },
    "Notion AI": { description: "Un assistant intégré à Notion pour rechercher dans l’espace de travail, rédiger des documents et résumer des notes.", pricingNote: "Un essai limité est disponible ; l’utilisation continue des fonctionnalités d’IA est incluse dans les forfaits payants admissibles.", bestFor: "Transformez les notes de votre équipe en résumé et en actions à entreprendre." },
    "Perplexity": { description: "Un moteur de réponses par IA qui rassemble des informations et fournit des liens vers les sources pour approfondir.", bestFor: "Lancez une recherche rapide, puis vérifiez les sources citées." },
    "Otter.ai": { description: "Un outil de transcription et de résumé des conversations et réunions ; la prise en charge des langues diffère de celle de l’arabe.", bestFor: "Résumez une réunion dans une langue prise en charge et relevez les actions de suivi." },
    "Gamma": { description: "Un outil de création de présentations, de documents et de pages à partir d’idées ou de textes avec l’aide de l’IA.", pricingNote: "Les crédits d’IA gratuits initiaux ne sont pas renouvelés chaque mois.", bestFor: "Transformez votre plan d’idées en brouillon de présentation." },
    "Microsoft Copilot": { description: "L’assistant de Microsoft pour la recherche, la rédaction et l’organisation des idées, avec des intégrations supplémentaires selon l’abonnement.", bestFor: "Demandez un brouillon de message ou une liste de tâches pour un plan de travail." },
    "GitHub Copilot": { description: "Un assistant de programmation qui suggère, explique et révise du code dans les environnements de développement pris en charge.", bestFor: "Demandez une suggestion de fonction, puis relisez-la et testez-la avant de l’utiliser." },
    "Cursor": { description: "Un éditeur de code avec assistant IA qui comprend le contexte du projet et suggère des modifications de fichiers.", bestFor: "Décrivez la modification souhaitée et examinez le diff avant de l’enregistrer." },
    "Replit": { description: "Un environnement de développement cloud avec un agent IA qui aide à créer, exécuter et déployer des applications.", bestFor: "Commencez un prototype d’application en décrivant clairement ses pages et ses fonctions." },
    "Lovable": { description: "Une plateforme de création d’applications web et de sites par conversation, à partir d’une description des besoins.", bestFor: "Décrivez votre idée, puis améliorez le site étape par étape." },
    "Tabnine": { description: "Un assistant de programmation proposant la complétion de code et le dialogue, avec des options de déploiement et de confidentialité pour les organisations.", bestFor: "Aidez votre équipe de développement en tenant compte des exigences de confidentialité du code." }
  }
};
export const categoryFeaturesI18n: Record<"en"|"fr", Record<CategoryId, string[]>> = {
  en: {
    writing: ["Develop a draft that can be reviewed", "Try wording suited to the audience and purpose"],
    image: ["Explore visual ideas from a description", "Experiment with image styles and compositions"],
    video: ["Prepare visual content from an idea or source material", "Try a video workflow according to available features"],
    education: ["Organize learning or research materials", "Support understanding and review, while checking sources"],
    productivity: ["Organize information and turn it into a working draft", "Help start or follow up on a knowledge task"],
    coding: ["Assist with developing a software project", "Review and test suggestions before adopting them"]
  },
  fr: {
    writing: ["Élaborer un brouillon à relire", "Essayer des formulations adaptées au public et à l’objectif"],
    image: ["Explorer des idées visuelles à partir d’une description", "Essayer des styles et des compositions d’image"],
    video: ["Préparer un contenu visuel à partir d’une idée ou d’un matériau de départ", "Essayer un flux de travail vidéo selon les fonctionnalités disponibles"],
    education: ["Organiser des supports d’apprentissage ou de recherche", "Aider à comprendre et à réviser, en vérifiant les sources"],
    productivity: ["Organiser les informations et les transformer en brouillon de travail", "Aider à commencer ou à suivre une tâche intellectuelle"],
    coding: ["Aider au développement d’un projet logiciel", "Examiner et tester les suggestions avant de les adopter"]
  }
};
export const advantagesI18n: Record<"en"|"fr", Record<CategoryId, string[]>> = {
  en: {
    writing: ["A starting point for a draft instead of a blank page", "A chance to try different styles of expression"],
    image: ["Explore a visual direction before producing the final design", "Clarify an idea through visual examples"],
    video: ["Try an idea for a clip before producing the final version", "Access a visual workflow according to plan capabilities"],
    education: ["Vary the ways of reviewing a concept", "Formulate questions that reveal gaps in understanding"],
    productivity: ["Provide a starting point for organizing a task", "Gather ideas in a format that can be reviewed"],
    coding: ["Explore an initial approach to implementing an idea", "Offer suggestions that can be inspected and tested"]
  },
  fr: {
    writing: ["Un point de départ pour le brouillon plutôt qu’une page blanche", "L’occasion d’essayer plusieurs styles d’expression"],
    image: ["Explorer une orientation visuelle avant de réaliser le design final", "Clarifier une idée à l’aide d’exemples visuels"],
    video: ["Essayer une idée de séquence avant d’en produire la version finale", "Disposer d’un flux de travail visuel selon les capacités du forfait"],
    education: ["Varier les façons de revoir une notion", "Formuler des questions qui révèlent les lacunes de compréhension"],
    productivity: ["Fournir un point de départ pour organiser une tâche", "Rassembler les idées dans un format révisable"],
    coding: ["Explorer une première approche pour mettre en œuvre une idée", "Proposer des suggestions pouvant être examinées et testées"]
  }
};
