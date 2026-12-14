import type { Lang } from "./i18n";
import data from "./editorial-data.json";

export interface EditorialText { overview: string; uses: string[]; audience: string; freePlan: string; drawbacks: string[]; editorNote: string; }
export interface Editorial { verified: string; sources: { label: string; url: string }[]; text: Record<Lang, EditorialText>; }

/** Researched editorial copy per tool slug, written from the official pages listed in `sources`. */
const editorial: Record<string, Editorial> = data;

export function editorialFor(slug: string): Editorial | undefined { return editorial[slug]; }
