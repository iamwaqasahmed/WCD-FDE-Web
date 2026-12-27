"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { topicPath } from "@/content/topics";

type Hit = { slug: string; title: string; line: string; id?: string; snippet: string };

export function TopicSearch() {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setHits([]);
      return;
    }
    const handle = window.setTimeout(() => {
      void fetch(`/api/topics/search?q=${encodeURIComponent(query)}`)
        .then((response) => response.json())
        .then((data: { hits?: Hit[] }) => setHits(data.hits ?? []))
        .catch(() => setHits([]));
    }, 200);
    return () => window.clearTimeout(handle);
  }, [query]);

  return (
    <div>
      <label className="block text-sm font-semibold text-ink" htmlFor="topic-search">
        Search the library
      </label>
      <input
        id="topic-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="RAG, identity resolution, handover…"
        className="focus-ring mt-2 w-full rounded-xl border border-line bg-paper-raised px-4 py-3 text-ink"
      />
      {hits.length > 0 ? (
        <ul className="mt-3 grid gap-2">
          {hits.map((hit) => (
            <li key={hit.slug}>
              <Link href={topicPath(hit.slug)} className="focus-ring block rounded-xl border border-line bg-paper-raised px-4 py-3">
                <span className="font-semibold text-ink">
                  {hit.id ? `${hit.id} ` : ""}
                  {hit.title}
                </span>
                <span className="mt-1 block text-sm text-ink-soft">{hit.snippet}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
