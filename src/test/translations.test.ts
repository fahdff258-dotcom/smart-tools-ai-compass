import { describe, expect, it } from "vitest";
import { tools } from "@/lib/tools";
import { toolTexts } from "@/lib/tools-i18n";
import { articles } from "@/lib/articles";
import { articlesFor } from "@/lib/localized";

const arabic = /\p{Script=Arabic}/u;
describe("translations", () => {
  for (const lang of ["en", "fr"] as const) {
    it(`every tool has ${lang} text without Arabic`, () => {
      for (const tool of tools) {
        const t = toolTexts[lang][tool.name];
        expect(t, tool.name).toBeDefined();
        expect(arabic.test(`${t?.description}${t?.bestFor}${t?.pricingNote ?? ""}`), tool.name).toBe(false);
        if (tool.pricingNote) expect(t?.pricingNote, tool.name).toBeTruthy();
      }
    });
    it(`every article exists in ${lang}`, () => {
      expect(articlesFor(lang).map((a) => a.slug)).toEqual(articles.map((a) => a.slug));
    });
  }
});
