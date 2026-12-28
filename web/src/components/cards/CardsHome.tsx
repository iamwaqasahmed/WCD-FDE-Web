"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cardsSessionPath } from "@/content/cards/routes";
import { CardsTableShell } from "./CardsTableShell";
import { CardStack, DiscardPile } from "./CardStack";
import { FirstRun } from "./FirstRun";
import { HandFan } from "./HandFan";
import { PlayCard } from "./PlayCard";
import { StartSitting } from "./StartSitting";
import { TableScene } from "./TableScene";
import { timezone } from "./card-client";

type Home = {
  due: number;
  stillLearning: number;
  newRemaining: number;
  firstRun: boolean;
  openSession: { session: { remaining: number } } | null;
  week: { sittings_closed: number; goal_target: number };
  learner: { standing: string };
};

export function CardsHome() {
  const router = useRouter();
  const [home, setHome] = useState<Home | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dealing, setDealing] = useState(false);

  useEffect(() => {
    void fetch(`/api/cards-progress?timezone=${encodeURIComponent(timezone())}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) setError(data.error);
        else setHome(data);
      })
      .catch(() => setError("The table could not be opened."));
  }, []);

  async function dealToday() {
    if (!home || dealing) return;
    if (home.openSession?.session) {
      router.push(cardsSessionPath);
      return;
    }
    setDealing(true);
    const response = await fetch("/api/cards-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "sitting", timezone: timezone() }),
    });
    if (!response.ok) {
      setDealing(false);
      setError("The hand could not be dealt.");
      return;
    }
    router.push(cardsSessionPath);
  }

  if (error) {
    return (
      <CardsTableShell>
        <main className="px-5 py-16 text-center text-[#f6f3ea]">{error}</main>
      </CardsTableShell>
    );
  }
  if (!home) {
    return (
      <CardsTableShell>
        <main className="px-5 py-16 text-center text-[#f6f3ea]">Setting the table…</main>
      </CardsTableShell>
    );
  }

  const resume = home.openSession?.session;
  const stack = Math.max(home.due + home.newRemaining, 1);

  return (
    <CardsTableShell
      hud={
        <>
          <span className="cards-hud-chip">Due {home.due}</span>
          <span className="cards-hud-chip">New {home.newRemaining}</span>
        </>
      }
      dock={
        <div className="cards-dock">
          <StartSitting label="Short sitting" body={{ mode: "mission" }} variant="quiet" />
          <StartSitting label="Field calls" body={{ mode: "field_call" }} variant="quiet" />
          <StartSitting label="Weak-work hunt" body={{ mode: "hunt" }} variant="quiet" />
        </div>
      }
    >
      <main className="cards-stage">
        <TableScene>
          <HandFan count={Math.min(stack, 3)} />
          <CardStack count={stack} label={`Stack ${stack}`} />
          <DiscardPile count={0} />
        </TableScene>
        <button type="button" className="cards-lobby-card focus-ring rounded-[1.35rem]" onClick={() => void dealToday()}>
          <PlayCard
            flipped={false}
            dealing={dealing}
            interactive
            front={
              <div className="grid min-h-[22rem] place-items-center text-center">
                <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Today’s hand</p>
                <h1 className="serif mt-3 text-4xl text-ink">{resume ? "Resume the sitting" : "Pick up the card"}</h1>
                <p className="mt-3 max-w-md text-ink-soft">
                  {resume
                    ? `${resume.remaining} cards remain in this hand.`
                    : "Turn a decision over, choose the call, then take the next card."}
                </p>
                <p className="mt-6 text-sm font-semibold text-pine">
                  {dealing ? "Dealing…" : resume ? "Continue" : "Deal today’s hand"}
                </p>
              </div>
            }
            back={<div className="cards-back-pattern">FDE</div>}
          />
        </button>
        <p className="cards-hint">{resume ? "Click the card to resume the sitting" : "Click the card to deal today’s hand"}</p>
        {home.firstRun ? (
          <div className="cards-first-run">
            <FirstRun onSkip={() => setHome({ ...home, firstRun: false })} />
          </div>
        ) : null}
      </main>
    </CardsTableShell>
  );
}
