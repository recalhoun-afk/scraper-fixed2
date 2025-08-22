import { groupedSources } from "@/lib/sources";

export default function SourcesPage() {
  const groups = groupedSources();
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Configured Sources</h1>
      {Object.entries(groups).map(([state, cities]) => (
        <div key={state} className="space-y-3">
          <h2 className="text-xl font-semibold capitalize">{state}</h2>
          {Object.entries(cities).map(([city, sources]) => (
            <div key={city} className="card">
              <div className="card-body">
                <h3 className="font-medium capitalize mb-2">{city}</h3>
                <ul className="list-disc ml-5 text-sm">
                  {sources.map((s: any) => (
                    <li key={s.id} className="mb-1">
                      <span className="font-medium">{s.name}</span>{" "}
                      <span className="text-gray-500">[{s.category}]</span>{" "}
                      — {s.type.toUpperCase()}{" "}
                      {s.url ? (<a href={s.url} target="_blank" className="text-blue-600">open</a>) : null}
                      {s.type === 'scrape' ? <em className="text-xs text-gray-500"> (scraping list page)</em> : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
