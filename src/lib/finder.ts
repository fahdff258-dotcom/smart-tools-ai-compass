import type { CategoryId, Tool } from "./tools";

export type FinderAnswers = { task?: CategoryId | undefined; budget?: "free" | "any" | undefined; arabic?: boolean | undefined };

/** Suggests directory tools for the answers: same category, a free plan when the budget is free, confirmed Arabic when required. */
export function findTools(list: Tool[], a: FinderAnswers): Tool[] {
  if (!a.task) return [];
  return list.filter((t) => t.category === a.task && (a.budget !== "free" || t.pricing !== "paid") && (!a.arabic || t.arabic === true));
}

export const MAX_COMPARE = 3;
/** Keeps known, unique slugs, at most three. */
export function parseCompare(raw: unknown, known: string[]): string[] {
  if (typeof raw !== "string") return [];
  return [...new Set(raw.split(",").filter((s) => known.includes(s)))].slice(0, MAX_COMPARE);
}
