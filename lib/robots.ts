import robotsParser from "robots-parser";

const DEFAULT_UA = "se-re-news/1.0 (+https://yourdomain.com)";

export async function canFetch(targetUrl: string, userAgent = DEFAULT_UA): Promise<boolean> {
  try {
    const u = new URL(targetUrl);
    const robotsUrl = `${u.origin}/robots.txt`;
    const res = await fetch(robotsUrl, { headers: { "User-Agent": userAgent }, next: { revalidate: 3600 } });
    if (!res.ok) return true;
    const txt = await res.text();
    const rp = robotsParser(robotsUrl, txt);
    return rp.isAllowed(targetUrl, userAgent) !== false;
  } catch {
    return true;
  }
}
