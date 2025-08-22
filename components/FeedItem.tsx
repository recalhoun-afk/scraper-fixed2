import Link from "next/link";
import { AggregatedItem } from "@/lib/types";

export function FeedItem({ item }: { item: AggregatedItem }) {
  const date = new Date(item.published);
  const nice = isNaN(date.getTime()) ? "" : date.toLocaleString();
  return (
    <li className="card">
      <div className="card-body">
        <div className="space-y-2">
          <Link href={item.link} target="_blank" className="text-lg font-semibold leading-snug hover:underline">
            {item.title}
          </Link>
          {item.summary ? (
            <p className="text-sm text-gray-700 line-clamp-3" dangerouslySetInnerHTML={{ __html: item.summary }} />
          ) : null}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
            {nice ? <span>{nice}</span> : null}
            <span>•</span>
            <span className="text-gray-700">{item.sourceName}</span>
          </div>
        </div>
      </div>
    </li>
  );
}
