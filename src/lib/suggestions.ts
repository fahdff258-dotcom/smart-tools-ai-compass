/** Returns a cleaned http(s) URL, or null when the text is not a valid public web address. */
export function normalizeSuggestionUrl(input: string): string | null {
  let u: URL;
  try { u = new URL(input.trim()); } catch { return null; }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  if (!u.hostname.includes(".") || u.username || u.password) return null;
  const out = u.toString();
  return out.length > 500 ? null : out;
}

/** Same normalisation as the database's url_key: no scheme, no www., lowercase, no trailing slashes. */
export function urlKey(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/+$/, "").toLowerCase();
}
