import type { Lang } from "./i18n";
import type { Tool } from "./tools";
import { toolTexts } from "./tools-i18n";
import { articles, type Article } from "./articles";
import { articlesEn } from "./articles-en";
import { articlesFr } from "./articles-fr";
import { privacySections, termsSections } from "./legal";
import { affiliateSections } from "./affiliate";
import { legalI18n } from "./legal-i18n";
import type { ContentSection } from "@/components/ContentPage";

/** Returns the tool with its description, tip and pricing note in the given language. */
export function localizeTool(tool: Tool, lang: Lang): Tool {
  if (lang === "ar") return tool;
  const text = toolTexts[lang][tool.name];
  if (!text) return tool;
  const out: Tool = { ...tool, description: text.description, bestFor: text.bestFor };
  if (tool.pricingNote) out.pricingNote = text.pricingNote ?? tool.pricingNote;
  return out;
}

export function articlesFor(lang: Lang): Article[] {
  return lang === "en" ? articlesEn : lang === "fr" ? articlesFr : articles;
}

export function legalFor(lang: Lang): { privacy: ContentSection[]; terms: ContentSection[]; affiliate: ContentSection[] } {
  return lang === "ar" ? { privacy: privacySections, terms: termsSections, affiliate: affiliateSections } : legalI18n[lang];
}
