export type SourceCategory = "gov" | "biz" | "tv" | "brokers";
export type SourceType = "rss" | "scrape";

export interface Source {
  id: string;
  name: string;
  url: string;
  homepage?: string;
  type: SourceType;
  category: SourceCategory;
  state: string;
  city: string;
  selectors?: {
    item: string;
    title?: string;
    link?: string;
    date?: string;
    summary?: string;
  };
}

export interface AggregatedItem {
  uid: string;
  title: string;
  link: string;
  published: string;
  summary?: string;
  sourceName: string;
  category: SourceCategory;
}
