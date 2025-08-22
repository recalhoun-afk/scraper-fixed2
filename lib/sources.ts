import { Source } from "./types";

// Charleston, SC — User-requested sources
const SOURCES: Source[] = [
  // Post & Courier – Real Estate section (scrape list page)
  {
    id: "pnc-real-estate",
    name: "The Post and Courier – Real Estate",
    url: "https://www.postandcourier.com/business/real_estate/",
    homepage: "https://www.postandcourier.com/business/real_estate/",
    type: "scrape",
    category: "biz",
    state: "sc",
    city: "charleston",
    selectors: {
      item: "article, .tnt-headline, .c-card",
      title: "h3 a, h2 a, a.tnt-headline__link",
      link: "h3 a, h2 a, a.tnt-headline__link",
      summary: "p, .summary, .dek"
    }
  },
  // Post & Courier – Business section (scrape list page)
  {
    id: "pnc-business",
    name: "The Post and Courier – Business",
    url: "https://www.postandcourier.com/business/",
    homepage: "https://www.postandcourier.com/business/",
    type: "scrape",
    category: "biz",
    state: "sc",
    city: "charleston",
    selectors: {
      item: "article, .tnt-headline, .c-card",
      title: "h3 a, h2 a, a.tnt-headline__link",
      link: "h3 a, h2 a, a.tnt-headline__link",
      summary: "p, .summary, .dek"
    }
  },
  // SC Biz News – everything (scrape list page)
  {
    id: "scbiznews",
    name: "SC Biz News – All",
    url: "https://scbiznews.com/",
    homepage: "https://scbiznews.com/",
    type: "scrape",
    category: "biz",
    state: "sc",
    city: "charleston",
    selectors: {
      item: "article, .post, .entry-card, .grid-post",
      title: "h2 a, h3 a, a.entry-title-link",
      link: "h2 a, h3 a, a.entry-title-link",
      summary: "p, .entry-excerpt, .post-excerpt"
    }
  },
  // Charleston Regional Business Journal (charlestonbusiness.com) – everything
  {
    id: "crbj",
    name: "Charleston Regional Business Journal – All",
    url: "https://charlestonbusiness.com/",
    homepage: "https://charlestonbusiness.com/",
    type: "scrape",
    category: "biz",
    state: "sc",
    city: "charleston",
    selectors: {
      item: "article, .post, .entry-card, .grid-post",
      title: "h2 a, h3 a, a.entry-title-link",
      link: "h2 a, h3 a, a.entry-title-link",
      summary: "p, .entry-excerpt, .post-excerpt"
    }
  },
];

export function getAvailableRegions() {
  const byState: Record<string, Set<string>> = {};
  for (const s of SOURCES) {
    if (!byState[s.state]) byState[s.state] = new Set();
    byState[s.state].add(s.city);
  }
  return Object.entries(byState).map(([state, cities]) => ({
    state,
    cities: Array.from(cities).map((slug) => ({ slug, name: getCityDisplayName(state, slug), summary: "Headlines from your selected sections" })),
  }));
}

export function getCitiesForState(state: string) {
  const seen = new Set<string>();
  const cities = SOURCES.filter(s => s.state === state).map(s => s.city);
  return cities.filter(c => (seen.has(c) ? false : (seen.add(c), true))).map(slug => ({ slug, name: getCityDisplayName(state, slug), summary: "Headlines from your selected sections" }));
}

export function getCityDisplayName(state: string, city: string) {
  if (state === "sc" && city === "charleston") return "Charleston, South Carolina";
  return `${city}, ${state.toUpperCase()}`;
}

export function getSourcesForCity(state: string, city: string) {
  return SOURCES.filter(s => s.state === state && s.city === city);
}

export function groupedSources() {
  const out: Record<string, Record<string, Source[]>> = {};
  for (const s of SOURCES) {
    out[s.state] ||= {};
    out[s.state][s.city] ||= [];
    out[s.state][s.city].push(s);
  }
  return out;
}
