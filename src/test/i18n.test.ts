import { describe, expect, it } from "vitest";
import { detectLang, parseAcceptLanguage } from "@/lib/i18n";

describe("language detection", () => {
  it("keeps a manually saved language over everything else", () => {
    expect(detectLang({ saved: "fr", languages: ["ar"], country: "MA" })).toBe("fr");
  });
  it("uses browser languages in order", () => {
    expect(detectLang({ languages: ["ar-MA", "en"] })).toBe("ar");
    expect(detectLang({ languages: ["en-US"] })).toBe("en");
    expect(detectLang({ languages: ["fr-FR"] })).toBe("fr");
  });
  it("defaults to English for an unsupported browser language, even in Morocco", () => {
    expect(detectLang({ languages: ["de"], country: "MA" })).toBe("en");
  });
  it("falls back to country only without browser languages", () => {
    expect(detectLang({ languages: [], country: "MA" })).toBe("ar");
    expect(detectLang({ languages: [], country: "FR" })).toBe("fr");
    expect(detectLang({ languages: [], country: "US" })).toBe("en");
    expect(detectLang({})).toBe("en");
  });
  it("orders Accept-Language by quality", () => {
    expect(parseAcceptLanguage("en;q=0.5, fr-FR;q=0.9, *;q=0.1")).toEqual(["fr-FR", "en"]);
  });
});
