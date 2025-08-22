import Link from "next/link";
import { getAvailableRegions } from "@/lib/sources";
import { Sparkles } from "@/components/icons";

export default async function HomePage() {
  const regions = getAvailableRegions();
  return (
    <div className="space-y-10">
      <section className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-xs text-gray-600 shadow-sm">
          <Sparkles className="h-3.5 w-3.5" /> Curated directly from the source
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Southeast Real Estate News</h1>
        <p className="mx-auto max-w-2xl text-gray-600">
          See what’s moving in Charleston—fast, clean, no fluff. Headlines and snippets link straight back to publishers.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {regions.map((r) => (
          <Link key={r.state} href={`/${r.state}`} className="card">
            <div className="card-body">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold capitalize">{r.state}</h2>
                <span className="badge badge-muted">Cities {r.cities.length}</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">Cities: {r.cities.map(c => c.name).join(", ")}</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="card">
        <div className="card-body">
          <h3 className="font-semibold mb-2">About</h3>
          <p className="text-sm text-gray-700">
            We respect robots.txt and publisher terms. This site only displays headlines and short excerpts with a link to the original source.
          </p>
        </div>
      </section>
    </div>
  );
}
