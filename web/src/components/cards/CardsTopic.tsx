"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cardsForTopic } from "@/content/cards/catalog";
import { findTopic, topicPath } from "@/content/topics";
import { CardsFrame } from "./CardsFrame";
import { StartSitting } from "./StartSitting";

export function CardsTopic({ slug }: { slug: string }) {
  const topic = findTopic(slug);
  const cards = cardsForTopic(slug);
  const [level, setLevel] = useState("unseen");
  const [history, setHistory] = useState<{ localDate: string; standing: string }[]>([]);

  useEffect(() => {
    void fetch("/api/cards-mastery")
      .then((res) => res.json())
      .then((data) => {
        const row = data.mastery?.topics?.find((item: { scopeId: string }) => item.scopeId === slug);
        if (row) setLevel(row.level);
      });
    void fetch(`/api/cards-mastery-history?scopeKind=topic&scopeId=${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((data) => setHistory(data.history ?? []));
  }, [slug]);

  return (
    <CardsFrame place="Map">
      <main className="read-page pb-16">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Topic plate</p>
        <h1 className="serif mt-2 text-4xl text-ink">{topic?.id ?? slug.toUpperCase()}</h1>
        <p className="mt-2 text-ink-soft">{topic?.title}</p>
        <p className="mt-4 text-ink">
          Level {level}. {level === "unseen" ? "Unseen is not a score of zero." : "This plate uses sitting evidence."}
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          {history.length ? `Last assessed ${history[history.length - 1]?.localDate}.` : "No sitting evidence yet."}
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {cards.length ? <StartSitting label="Sit this topic" body={{ mode: "free", queueKind: "topic", topicSlug: slug }} /> : null}
          <Link href={topicPath(slug)} className="focus-ring inline-flex min-h-11 items-center rounded-full border border-line px-4 font-semibold text-pine">
            Open the topic
          </Link>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {cards.map((card) => (
            <li key={card.cardId} className="py-4">
              {card.title}
            </li>
          ))}
        </ul>
      </main>
    </CardsFrame>
  );
}
