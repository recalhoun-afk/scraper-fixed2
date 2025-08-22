import { load, Cheerio, AnyNode } from "cheerio";
import { Source, AggregatedItem } from "./types";
import { absolutize } from "./utils";
import { canFetch } from "./robots";

const UA = "se-re-news/1.0 (+https://yourdomain.com)";

function grabText($el: Cheerio<AnyNode>, sel?: string) {
  if (sel) return $el.find(sel).first().text().trim();
  return $el.text().trim();
}
function grabHref($el: Cheerio<AnyNode>, base: string, sel?: string) {
  const node = sel ? $el.find(sel).first() : $el.find("a").first();
  const h = node.attr("href") || "";
  return absolutize(h, base);
}

export async function scrapeList(source: Source, maxItems = 40): Promise<AggregatedItem[]> {
  if (!(await canFetch(source.url))) return [];
  const res = await fetch(source.url, { headers: { "User-Agent": UA }, next: { revalidate: 300 } });
  if (!res.ok) return [];
  const html = await res.text();

  const $ = load(html);
  const items: AggregatedItem[] = [];
  const itemSel = source.selectors?.item || "article, li, .post, .c-article, .card";

  $(itemSel).each((i, el) => {
    if (items.length >= maxItems) return false;
    const $el = $(el) as Cheerio<AnyNode>;
    const title =
      grabText($el, source.selectors?.title) ||
      $el.find("h1,h2,h3,a").first().text().trim();
    const link = grabHref($el, source.url, source.selectors?.link);
    const summary =
      grabText($el, source.selectors?.summary) ||
      $el.find("p,.excerpt").first().text().trim();

    if (!title || !link) return;
    items.push({
      uid: `${source.id}-${i}-${link}`,
      title,
      link,
      published: new Date().toISOString(),
      summary,
      sourceName: source.name,
      category: source.category,
    });
  });

  return items;
}
