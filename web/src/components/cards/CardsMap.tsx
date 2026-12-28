"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { PageIntro } from "@/components/read/PageIntro";
import { topicClusterNav } from "@/content/product-nav";
import { cardsTopicPath } from "@/content/cards/routes";
import { CardsFrame } from "./CardsFrame";

type Topic = {
  scopeId: string;
  level: string;
  standing: string;
  unseenCount: number;
  meanRetrievability: number | null;
};

type Cluster = {
  scopeId: string;
  standing: string;
  unseenCount: number;
  attemptedCount: number;
  familiarCount: number;
  reliableCount: number;
  durableCount: number;
  meanRetrievability: number | null;
};

export function CardsMap() {
  const [data, setData] = useState<{
    mastery: { overall: Cluster & { unseenCount: number }; clusters: Cluster[]; topics: Topic[] };
    firstRun: boolean;
  } | null>(null);
  const [table, setTable] = useState(false);
  const [history, setHistory] = useState<{ localDate: string; unseenCount: number; durableCount: number }[]>([]);

  useEffect(() => {
    void fetch("/api/cards-mastery")
      .then((res) => res.json())
      .then(setData);
    void fetch("/api/cards-mastery-history?scopeKind=overall&scopeId=overall")
      .then((res) => res.json())
      .then((payload) => setHistory(payload.history ?? []));
  }, []);

  const assessed = useMemo(
    () => (data?.mastery.topics ?? []).filter((topic) => topic.level !== "unseen" && topic.meanRetrievability != null),
    [data],
  );
  const weakest = [...assessed].sort((a, b) => (a.meanRetrievability ?? 0) - (b.meanRetrievability ?? 0)).slice(0, 3);
  const strongest = [...assessed].sort((a, b) => (b.meanRetrievability ?? 0) - (a.meanRetrievability ?? 0)).slice(0, 3);

  if (!data) {
    return (
      <CardsFrame place="Map">
        <main className="read-page py-10 text-ink-soft">Opening the map…</main>
      </CardsFrame>
    );
  }

  const overall = data.mastery.overall;
  const first = history[0];
  const last = history[history.length - 1];

  return (
    <CardsFrame place="Map">
      <main className="read-page pb-16">
        <PageIntro
          kicker="Cards"
          title="Mastery atlas"
          dek="Unseen topics sit in their own lane. They are not a score of zero."
        />
        <p className="mt-4">
          <button type="button" className="focus-ring min-h-11 rounded-full border border-line px-4" onClick={() => setTable((value) => !value)}>
            {table ? "Show the map" : "Show the table"}
          </button>
        </p>
        <section className="mt-8">
          <h2 className="serif text-2xl text-ink">Where the mass sits</h2>
          <p className="mt-2 text-ink-soft">
            Unseen {overall.unseenCount}. Attempted {overall.attemptedCount}. Familiar {overall.familiarCount}. Reliable{" "}
            {overall.reliableCount}. Durable {overall.durableCount}.
          </p>
        </section>
        <section className="mt-8">
          <h2 className="serif text-2xl text-ink">Cluster meters</h2>
          <ul className="mt-4 grid gap-3">
            {data.mastery.clusters.map((cluster) => {
              const label = topicClusterNav.find((item) => item.id === cluster.scopeId)?.label ?? cluster.scopeId;
              const seen = cluster.attemptedCount + cluster.familiarCount + cluster.reliableCount + cluster.durableCount;
              const total = seen + cluster.unseenCount;
              return (
                <li key={cluster.scopeId} className="cards-felt p-4">
                  <p className="font-semibold text-ink">
                    {label} · {cluster.standing === "unseen" ? "Unseen" : cluster.standing === "holding" ? "Holding" : "Still learning"}
                  </p>
                  <p className="text-sm text-ink-soft">
                    {seen} of {total} topics seen
                    {cluster.standing === "unseen" ? " · Unseen, not zero" : ""}
                  </p>
                  <div className="cards-meter mt-2">
                    <span style={{ width: `${total ? (seen / total) * 100 : 0}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="mt-8">
          <h2 className="serif text-2xl text-ink">The spread</h2>
          {assessed.length === 0 ? (
            <p className="mt-2 text-ink-soft">No assessed topics yet. Unseen topics stay in the Unseen lane.</p>
          ) : (
            <Beeswarm topics={assessed} />
          )}
          <p className="mt-3 text-sm text-ink-soft">
            Weakest assessed: {weakest.map((item) => item.scopeId.toUpperCase()).join(", ") || "none yet"}. Strongest:{" "}
            {strongest.map((item) => item.scopeId.toUpperCase()).join(", ") || "none yet"}.
          </p>
        </section>
        <section className="mt-8">
          <h2 className="serif text-2xl text-ink">Then and now</h2>
          <p className="mt-2 text-ink-soft">
            {first && last
              ? `Since ${first.localDate}: Unseen ${first.unseenCount} to ${last.unseenCount}, Durable ${first.durableCount} to ${last.durableCount}.`
              : "History appears after the first sitting."}
          </p>
        </section>
        <section className="mt-8">
          <h2 className="serif text-2xl text-ink">Topic plates</h2>
          {table ? <TopicTable topics={data.mastery.topics} /> : <TopicGrid topics={data.mastery.topics} />}
        </section>
      </main>
    </CardsFrame>
  );
}

function Beeswarm({ topics }: { topics: Topic[] }) {
  return (
    <svg viewBox="0 0 320 80" className="mt-4 w-full max-w-xl" role="img" aria-label="Assessed topic scores">
      <line x1="10" y1="50" x2="310" y2="50" stroke="currentColor" />
      {topics.map((topic, index) => (
        <circle
          key={topic.scopeId}
          cx={10 + (topic.meanRetrievability ?? 0) * 300}
          cy={30 + (index % 5) * 8}
          r="4"
          fill="var(--color-pine)"
        />
      ))}
    </svg>
  );
}

function TopicGrid({ topics }: { topics: Topic[] }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6">
      {topics.map((topic) => (
        <Link key={topic.scopeId} href={cardsTopicPath(topic.scopeId)} className="cards-cell focus-ring p-2 text-sm" data-level={topic.level} data-thin={topic.level === "attempted" ? "true" : "false"}>
          <span className="font-semibold">{topic.scopeId.toUpperCase()}</span>
          <span className="mt-1 block text-xs">{topic.level}</span>
        </Link>
      ))}
    </div>
  );
}

function TopicTable({ topics }: { topics: Topic[] }) {
  return (
    <table className="mt-4 w-full text-left text-sm">
      <thead>
        <tr>
          <th className="py-2">Topic</th>
          <th>Level</th>
          <th>Standing</th>
        </tr>
      </thead>
      <tbody>
        {topics.map((topic) => (
          <tr key={topic.scopeId} className="border-t border-line">
            <td className="py-2">
              <Link href={cardsTopicPath(topic.scopeId)} className="text-pine hover:underline">
                {topic.scopeId.toUpperCase()}
              </Link>
            </td>
            <td>{topic.level}</td>
            <td>{topic.standing}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
