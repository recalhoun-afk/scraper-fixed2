import Link from "next/link";
import { getCitiesForState } from "@/lib/sources";

export default function StatePage({ params }: { params: { state: string } }) {
  const cities = getCitiesForState(params.state);
  if (!cities.length) return <div className="text-center text-gray-600">No cities configured yet.</div>;
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold capitalize">{params.state}</h1>
          <p className="text-gray-600">Choose a city to view its feed.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cities.map((c) => (
          <Link key={c.slug} href={`/${params.state}/${c.slug}`} className="card">
            <div className="card-body">
              <h2 className="text-xl font-semibold capitalize">{c.name}</h2>
              <p className="mt-2 text-sm text-gray-600">{c.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
