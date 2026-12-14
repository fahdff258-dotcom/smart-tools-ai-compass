import { describe, expect, it } from "vitest";
import { normalizeSuggestionUrl, urlKey } from "@/lib/suggestions";

describe("tool suggestion links", () => {
  it("accepts only real web addresses", () => {
    expect(normalizeSuggestionUrl("https://example.com")).toBe("https://example.com/");
    expect(normalizeSuggestionUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeSuggestionUrl("not a url")).toBeNull();
    expect(normalizeSuggestionUrl("https://localhost")).toBeNull();
  });
  it("treats the same site with or without www, https or a trailing slash as a duplicate", () => {
    expect(urlKey("https://www.Example.com/")).toBe(urlKey("http://example.com"));
  });
});
