"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageIntro } from "@/components/read/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { products } from "@/content/products";
import {
  cardsBinderPath,
  cardsHowPath,
  cardsMapPath,
  cardsMatchPath,
  cardsSessionPath,
  cardsStillPath,
} from "@/content/cards/routes";
import { CardsFrame } from "./CardsFrame";
import { timezone } from "./card-client";
import { FirstRun } from "./FirstRun";
import { StartSitting } from "./StartSitting";

type Home = {
  due: number;
  stillLearning: number;
  newRemaining: number;
  firstRun: boolean;
  openSession: { session: { remaining: number } } | null;
  week: { sittings_closed: number; goal_target: number };
  quests: { title: string; progress: number; target: number; completed: boolean }[];
  bests: { key: string; value: number }[];
  mastery: {
    overall: { unseenCount: number; attemptedCount: number; familiarCount: number; reliableCount: number; durableCount: number };
    clusters: { scopeId: string; standing: string; unseenCount: number; durableCount: number; reliableCount: number }[];
  };
  learner: { standing: string; weeksKept: number };
};

export function CardsHome() {
  const [home, setHome] = useState<Home | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void fetch(`/api/cards-progress?timezone=${encodeURIComponent(timezone())}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setHome(data);
      })
      .catch(() => setError("The table could not be opened."));
  }, []);

  if (error) {
    return (
      <CardsFrame place="Table">
        <main className="read-page py-10">{error}</main>
      </CardsFrame>
    );
  }
  if (!home) {
    return (
      <CardsFrame place="Table">
        <main className="read-page py-10 text-ink-soft">Opening the table…</main>
      </CardsFrame>
    );
  }

  const resume = home.openSession?.session;
  const comboBest = home.bests.find((item) => item.key === "combo_best")?.value ?? 0;
  const unseenTopics = home.mastery.overall.unseenCount;
  const caughtUp = home.due === 0 && home.newRemaining === 0 && unseenTopics === 0 && !resume;

  return (
    <CardsFrame place="Table">
      <main className="read-page cards-table pb-16">
        <PageIntro kicker="Cards" title="Sit at the table" dek={products.cards.job} meta={products.cards.time} />
        <p className="mt-3 text-ink-soft">{products.cards.limit}</p>
        {home.firstRun ? <FirstRun onSkip={() => setHome({ ...home, firstRun: false })} /> : null}
        <section className="cards-felt mt-8 p-5">
          <p className="text-sm text-ink-soft">
            New {home.newRemaining} · Learning {home.stillLearning} · Due {home.due} · Unseen topics {unseenTopics}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {Array.from({ length: Math.min(5, Math.max(home.due, 1)) }).map((_, index) => (
              <div key={index} className="h-16 w-12 rounded-md border border-line bg-paper-2" aria-hidden="true" />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {resume ? (
              <ButtonLink href={cardsSessionPath}>Resume sitting · {resume.remaining} left</ButtonLink>
            ) : caughtUp ? (
              <p className="font-semibold text-ink">The table is clear.</p>
            ) : (
              <StartSitting
                label={home.due > 0 ? `Sit today’s hand · ${home.due} due` : "Sit today’s hand"}
                body={{ mode: "sitting" }}
              />
            )}
            <StartSitting label="Short sitting" body={{ mode: "mission" }} variant="quiet" />
            <ButtonLink href={cardsStillPath} variant="quiet">
              Still-learning retry
            </ButtonLink>
            <ButtonLink href={cardsBinderPath} variant="quiet">
              Open binder
            </ButtonLink>
            <ButtonLink href={cardsMapPath} variant="quiet">
              Open map
            </ButtonLink>
          </div>
        </section>
        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="cards-felt p-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">This week</p>
            <p className="mt-2 text-ink">
              {home.week.sittings_closed} of {home.week.goal_target} sittings
            </p>
            <p className="mt-1 text-sm text-ink-soft">Weeks kept {home.learner.weeksKept}. Standing {home.learner.standing}.</p>
          </div>
          <div className="cards-felt p-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Today’s quests</p>
            <ul className="mt-2 grid gap-1 text-sm">
              {home.quests.map((quest) => (
                <li key={quest.title}>
                  {quest.title} · {quest.progress}/{quest.target}
                  {quest.completed ? " · done" : ""}
                </li>
              ))}
            </ul>
          </div>
          <div className="cards-felt p-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Personal best</p>
            <p className="mt-2 text-ink">Best combo {comboBest}</p>
            <p className="mt-3 text-sm">
              <Link href={cardsMatchPath} className="font-semibold text-pine hover:underline">
                Match warm-up
              </Link>
              {" · "}
              <Link href={cardsHowPath} className="font-semibold text-pine hover:underline">
                How Cards works
              </Link>
            </p>
          </div>
        </section>
        <section className="mt-8">
          <h2 className="serif text-2xl text-ink">Where the mass sits</h2>
          <p className="mt-2 text-sm text-ink-soft">Unseen is not a score of zero.</p>
          <Distribution overall={home.mastery.overall} />
        </section>
      </main>
    </CardsFrame>
  );
}

function Distribution({
  overall,
}: {
  overall: { unseenCount: number; attemptedCount: number; familiarCount: number; reliableCount: number; durableCount: number };
}) {
  const rows = [
    ["Unseen", overall.unseenCount],
    ["Attempted", overall.attemptedCount],
    ["Familiar", overall.familiarCount],
    ["Reliable", overall.reliableCount],
    ["Durable", overall.durableCount],
  ] as const;
  return (
    <ul className="mt-4 grid gap-2 sm:grid-cols-5">
      {rows.map(([label, count]) => (
        <li key={label} className="cards-felt p-3">
          <p className="text-sm text-ink-soft">{label}</p>
          <p className="serif text-2xl text-ink">{count}</p>
        </li>
      ))}
    </ul>
  );
}
