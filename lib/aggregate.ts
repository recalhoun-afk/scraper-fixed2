import Parser from "rss-parser";
import { AggregatedItem, Source } from "./types";
import { normalizeUrl } from "./utils";
import { scrapeList } from "./scrape";

const parser = new Parser({
  timeout: 15000,
  requestOptions: {
    headers: { "User-Agent": "se-re-news/1.0 (+https://yourdomain.com)" }
  }
});

export async function aggregateFeed(sources: Source[], category: string): Promise<AggregatedItem[]> {
  const filtered = category === "all" ? sources : sources.filter(s => s.category === category);

  const results = await Promise.allSettled(filtered.map(async (s) => {
    if (s.type === "scrape") {
      return await scrapeList(s);
    } else {
      const feed = await parser.parseURL(s.url);
      return feed.items.map((it, idx): AggregatedItem => ({
        uid: `${s.id}-${idx}-${it.link}`,
        title: it.title || "Untitled",
        link: normalizeUrl(it.link || s.homepage || "#"),
        published: (it.isoDate || it.pubDate || new Date().toISOString()) as string,
        summary: (it as any)['content:encoded'] || (it as any).contentSnippet || (it as any).content || "",
        sourceName: s.name,
        category: s.category,
      }));
    }
  }));

  const items: AggregatedItem[] = results.flatMap(r => r.status === "fulfilled" ? (r.value as AggregatedItem[]) : []);

  // de-dupe by link
  const seen = new Set<string>();
  const deduped = items.filter(i => {
    const key = (i.link ? i.link.toLowerCase() : "").split("#")[0];
    if (seen.has(key)) return false; seen.add(key); return true;
  });

  // sort newest first
  deduped.sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime());
  return deduped.slice(0, 200);
}
