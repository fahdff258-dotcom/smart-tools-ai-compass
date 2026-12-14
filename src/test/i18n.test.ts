import { describe, expect, it } from "vitest";
import { detectLang, parseAcceptLanguage } from "@/lib/i18n";

describe("language detection", () => {
  it("keeps a manually saved language", () => {
    expect(detectLang({ saved: "ar" })).toBe("ar");
    expect(detectLang({ saved: "fr" })).toBe("en");
  });
  it("defaults to English without a saved choice", () => {
    expect(detectLang({})).toBe("en");
    expect(detectLang({ saved: null })).toBe("en");
    expect(detectLang({ saved: "de" })).toBe("en");
  });
  it("orders Accept-Language by quality", () => {
    expect(parseAcceptLanguage("en;q=0.5, fr-FR;q=0.9, *;q=0.1")).toEqual(["fr-FR", "en"]);
  });
});
