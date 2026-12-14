import { describe, expect, it } from "vitest";
import { tools } from "@/lib/tools";
import { findTools, parseCompare } from "@/lib/finder";
import { relatedTools } from "@/lib/article-related";
import { toolSlug } from "@/lib/tool-details";
import { toolLogo } from "@/lib/tool-logos";

describe("tool finder", () => {
  it("only suggests directory tools in the chosen category", () => {
    const r = findTools(tools, { task: "coding" });
    expect(r.length).toBe(5);
    expect(r.every((t) => t.category === "coding")).toBe(true);
  });
  it("a free budget excludes paid tools", () => {
    expect(findTools(tools, { task: "coding", budget: "free" }).some((t) => t.pricing === "paid")).toBe(false);
  });
  it("requiring Arabic keeps only confirmed tools", () => {
    expect(findTools(tools, { task: "writing", arabic: true }).map((t) => t.name).toSorted()).toEqual(["ChatGPT", "Claude"]);
  });
  it("suggests nothing before a task is chosen", () => {
    expect(findTools(tools, {})).toEqual([]);
  });
});

describe("comparison", () => {
  it("keeps at most three known, unique tools", () => {
    expect(parseCompare("chatgpt,claude,chatgpt,nope,cursor,replit", tools.map(toolSlug))).toEqual(["chatgpt", "claude", "cursor"]);
  });
});

it("every related tool and logo exists", () => {
  for (const names of Object.values(relatedTools)) for (const n of names) expect(tools.some((t) => t.name === n), n).toBe(true);
  for (const t of tools) expect(toolLogo(toolSlug(t)), t.name).toBeTruthy();
});
