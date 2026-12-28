"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { cardsMapPath, cardsPath, cardsStillPath } from "@/content/cards/routes";
import { CardsFrame } from "./CardsFrame";
import { StartSitting } from "./StartSitting";

type Miss = { prompt?: string; title?: string; explanation?: string; topicSlug?: string };
type Recap = {
  score?: number;
  comboBest?: number;
  correct?: number;
  attempts?: number;
  criticalMisses?: number;
  standing?: string;
  clusters?: { id: string; standing: string }[];
  misses?: Miss[];
  moved?: string[];
};

export function CardsRecap() {
  const [recap, setRecap] = useState<Recap | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("fde-cards-recap");
    setRecap(raw ? (JSON.parse(raw) as Recap) : {});
  }, []);

  const missed = Math.max(0, (recap?.attempts ?? 0) - (recap?.correct ?? 0));

  return (
    <CardsFrame place="Table">
      <main className="read-page pb-16">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Cards</p>
        <h1 className="serif mt-2 text-4xl text-ink">Sitting complete</h1>
        <p className="mt-3 text-ink-soft">Read the misses. Mastery is a distribution, not a streak.</p>
        <dl className="mt-8 grid gap-3 sm:grid-cols-2">
          <Item label="Cards answered" value={String(recap?.attempts ?? 0)} />
          <Item label="Held" value={String(recap?.correct ?? 0)} />
          <Item label="Missed" value={String(missed)} />
          <Item label="Critical misses" value={String(recap?.criticalMisses ?? 0)} />
          <Item label="Best combo" value={String(recap?.comboBest ?? 0)} />
          <Item label="Sitting score" value={String(recap?.score ?? 0)} />
        </dl>
        <p className="mt-6 text-ink">Standing now: {recap?.standing ?? "still-learning"}.</p>
        {recap?.clusters?.length ? (
          <ul className="mt-3 grid gap-1 text-sm text-ink-soft">
            {recap.clusters.map((cluster) => (
              <li key={cluster.id}>
                {cluster.id}: {cluster.standing}
              </li>
            ))}
          </ul>
        ) : null}
        {recap?.moved?.length ? <p className="mt-4 text-ink">Topics that moved: {recap.moved.join(", ")}.</p> : null}
        {recap?.misses?.length ? (
          <section className="mt-8">
            <h2 className="serif text-2xl text-ink">Cards to remember</h2>
            <ul className="mt-4 grid gap-4">
              {recap.misses.map((miss, index) => (
                <li key={`${miss.topicSlug}-${index}`} className="cards-felt p-4">
                  <p className="font-semibold text-ink">{miss.title ?? miss.topicSlug}</p>
                  <p className="mt-2 text-ink-soft">{miss.prompt}</p>
                  <p className="mt-2 text-ink">{miss.explanation}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-2">
          <StartSitting label="Sit another hand" body={{ mode: "sitting" }} />
          <ButtonLink href={cardsStillPath} variant="quiet">
            Review misses
          </ButtonLink>
          <ButtonLink href={cardsMapPath} variant="quiet">
            Open the map
          </ButtonLink>
          <ButtonLink href={cardsPath} variant="quiet">
            Back to the table
          </ButtonLink>
        </div>
      </main>
    </CardsFrame>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div className="cards-felt p-4">
      <dt className="text-sm text-ink-soft">{label}</dt>
      <dd className="serif mt-1 text-2xl text-ink">{value}</dd>
    </div>
  );
}
