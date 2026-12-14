import { describe, expect, it } from "vitest";
import { tools } from "@/lib/tools";
import { findTool, toolSlug } from "@/lib/tool-details";
describe("Tool detail identity", () => {
  it("provides a unique detail address for every existing tool", () => { expect(new Set(tools.map(toolSlug)).size).toBe(tools.length); });
  it.each(tools)("retains the catalog entry for $name", tool => { expect(findTool(toolSlug(tool))).toBe(tool); });
  it("does not substitute a tool for an unknown address", () => { expect(findTool("unknown-tool")).toBeUndefined(); });
});
