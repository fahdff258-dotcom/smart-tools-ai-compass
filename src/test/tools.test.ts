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
