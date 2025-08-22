import { aggregateFeed } from "@/lib/aggregate";
import { getSourcesForCity, getCityDisplayName } from "@/lib/sources";
import { FeedItem } from "@/components/FeedItem";

export const revalidate = 600;

export default async function CityFeedPage({ params }: { params: { state: string; city: string }}) {
  const sources = getSourcesForCity(params.state, params.city);
  const items = await aggregateFeed(sources, "all");
  const cityName = getCityDisplayName(params.state, params.city);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold capitalize">{cityName} – Headlines</h1>
          <p className="text-gray-600">{items.length} stories • updated frequently</p>
        </div>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((it) => (
          <FeedItem key={it.uid} item={it} />
        ))}
      </ul>

      <p className="text-xs text-gray-500">Headlines link to original publishers. Respects robots.txt; skips disallowed paths.</p>
    </div>
  );
}
