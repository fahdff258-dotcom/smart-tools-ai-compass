import { describe, expect, it } from "vitest";
import { categories, filterTools, tools } from "@/lib/tools";

describe("Curated directory", () => {
  it("has at least 25 unique tools", () => {
    expect(tools.length).toBeGreaterThanOrEqual(25);
    expect(new Set(tools.map((tool) => tool.name)).size).toBe(tools.length);
  });

  it.each(categories)("distributes five tools in $id", ({ id }) => {
    expect(filterTools(tools, "", id)).toHaveLength(5);
  });

  it("keeps search restricted to the selected category", () => {
    expect(filterTools(tools, "  CHATGPT  ", "writing").map((tool) => tool.name)).toEqual(["ChatGPT"]);
    expect(filterTools(tools, "ChatGPT", "video")).toEqual([]);
  });
});

describe("directory filters", () => {
  it("pricing filter only returns that pricing", () => {
    const r = filterTools(tools, "", "", { pricing: "paid" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((t) => t.pricing === "paid")).toBe(true);
  });
  it("arabic and no-signup filters only return flagged tools", () => {
    const r = filterTools(tools, "", "", { arabic: true, noSignup: true });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((t) => t.arabic && t.noSignup)).toBe(true);
  });
  it("az sort orders by name", () => {
    const names = filterTools(tools, "", "", { sort: "az" }).map((t) => t.name);
    expect(names).toEqual(names.toSorted((a, b) => a.localeCompare(b, "en")));
  });
});
