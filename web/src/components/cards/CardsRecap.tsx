"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { cardsMapPath, cardsPath, cardsStillPath } from "@/content/cards/routes";
import { CardsTableShell } from "./CardsTableShell";
import { StartSitting } from "./StartSitting";

type Miss = { prompt?: string; title?: string; explanation?: string; topicSlug?: string };
type Recap = {
  score?: number;
  comboBest?: number;
  correct?: number;
  attempts?: number;
  criticalMisses?: number;
  standing?: string;
  misses?: Miss[];
};

export function CardsRecap() {
  const [recap, setRecap] = useState<Recap | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("fde-cards-recap");
    setRecap(raw ? (JSON.parse(raw) as Recap) : {});
  }, []);

  const missed = Math.max(0, (recap?.attempts ?? 0) - (recap?.correct ?? 0));

  return (
    <CardsTableShell hud={<span className="cards-hud-chip">Hand complete</span>} scroll>
      <main className="mx-auto w-full max-w-3xl px-4 py-8">
        <section className="rounded-[1.35rem] border border-[#f2c56a55] bg-[#fffdf8] p-6 text-[#13211c] shadow-xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Sitting complete</p>
          <h1 className="serif mt-2 text-4xl">The hand is down</h1>
          <p className="mt-3 text-[#3e5249]">Read the misses, then take another card.</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            <Item label="Held" value={String(recap?.correct ?? 0)} />
            <Item label="Missed" value={String(missed)} />
            <Item label="Score" value={String(recap?.score ?? 0)} />
          </dl>
          {recap?.misses?.length ? (
            <ul className="mt-6 grid gap-3">
              {recap.misses.map((miss, index) => (
                <li key={`${miss.topicSlug}-${index}`} className="rounded-2xl border border-line p-4">
                  <p className="font-semibold">{miss.title ?? miss.topicSlug}</p>
                  <p className="mt-2 text-sm text-[#3e5249]">{miss.explanation}</p>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-2">
            <StartSitting label="Sit another hand" body={{ mode: "sitting" }} />
            <ButtonLink href={cardsStillPath} variant="quiet">
              Repair misses
            </ButtonLink>
            <ButtonLink href={cardsMapPath} variant="quiet">
              Progress map
            </ButtonLink>
            <ButtonLink href={cardsPath} variant="quiet">
              Back to the table
            </ButtonLink>
          </div>
        </section>
      </main>
    </CardsTableShell>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line p-3">
      <dt className="text-sm text-[#3e5249]">{label}</dt>
      <dd className="serif mt-1 text-2xl">{value}</dd>
    </div>
  );
}
