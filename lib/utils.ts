export function normalizeUrl(u: string) {
  try { const url = new URL(u); url.hash = ""; return url.toString(); } catch { return u; }
}
export function absolutize(href: string, base: string) {
  try { return new URL(href, base).toString(); } catch { return href; }
}
