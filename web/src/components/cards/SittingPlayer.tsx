"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cardsCompletePath, cardsPath } from "@/content/cards/routes";
import { CardFace } from "./CardFace";
import { CardStack, DiscardPile } from "./CardStack";
import { CardsTableShell } from "./CardsTableShell";
import { HandFan } from "./HandFan";
import { PlayCard } from "./PlayCard";
import { TableScene } from "./TableScene";
import type { PublicCard, RevealedCard, SittingPayload } from "./card-client";

export function SittingPlayer({ start }: { start?: Record<string, unknown> }) {
  const router = useRouter();
  const [payload, setPayload] = useState<SittingPayload | null>(null);
  const [revealed, setRevealed] = useState<RevealedCard | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>([]);
  const [pairs, setPairs] = useState<{ leftId: string; rightId: string }[]>([]);
  const [activeLeft, setActiveLeft] = useState<string | null>(null);
  const [locked, setLocked] = useState(false);
  const [tint, setTint] = useState<"knew" | "miss" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [guard, setGuard] = useState(false);
  const [pendingNext, setPendingNext] = useState<SittingPayload | "done" | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [dealing, setDealing] = useState(true);
  const [discarding, setDiscarding] = useState(false);

  const card = (revealed ?? payload?.current?.card) as PublicCard | RevealedCard | undefined;

  useEffect(() => {
    void boot();
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (!card) return;
      if (!flipped && card.type !== "recall" && card.type !== "sequence" && card.type !== "match") {
        const index = Number(event.key) - 1;
        const choice = card.type === "go_pause_refuse" ? card.gates?.[index] : card.choices?.[index]?.id;
        if (choice) setSelected(choice);
      }
      if ((event.key === " " || event.key === "Enter") && !pendingNext) {
        event.preventDefault();
        void turnCard();
      }
      if (flipped && card.type === "recall" && ["1", "2", "3", "4"].includes(event.key) && !pendingNext) {
        void grade(Number(event.key) as 1 | 2 | 3 | 4);
      }
      if (pendingNext && (event.key === "Enter" || event.key === "ArrowRight")) advance();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function boot() {
    const existing = await fetch("/api/cards-session").then((res) => res.json());
    if (existing.session?.status === "open" && existing.current) {
      apply(existing);
      return;
    }
    if (!start) {
      setError("No sitting is open.");
      return;
    }
    const started = await fetch("/api/cards-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(start),
    }).then((res) => res.json());
    apply(started);
  }

  function apply(next: SittingPayload) {
    setPayload(next);
    setRevealed(null);
    setSelected(null);
    setPairs([]);
    setActiveLeft(null);
    setTint(null);
    setLocked(false);
    setPendingNext(null);
    setFlipped(false);
    setDiscarding(false);
    setDealing(true);
    window.setTimeout(() => setDealing(false), 560);
    setOrder(next.current?.card.items?.map((item) => item.id) ?? []);
    if (!next.current && next.session && next.session.total === 0) {
      setError("This hand has no cards. Choose another mode from the table.");
      return;
    }
    if (!next.current && next.session) {
      if ((next.session.remaining ?? 0) > 0) {
        setError("This sitting lost its current card. Return to the table and deal again.");
        return;
      }
      sessionStorage.setItem("fde-cards-recap", JSON.stringify(next.session.recap ?? next.session));
      router.push(cardsCompletePath);
    }
  }

  async function reveal() {
    if (!payload?.session || !payload.current || revealed) return;
    const result = await fetch("/api/cards-reveal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId: payload.session.id, cardId: payload.current.card.cardId }),
    }).then((res) => res.json());
    if (result.error) {
      setError(result.error);
      return;
    }
    setRevealed(result.card);
    setFlipped(true);
    setGuard(true);
    window.setTimeout(() => setGuard(false), 300);
  }

  async function grade(rating?: 1 | 2 | 3 | 4) {
    if (!payload?.session || !payload.current || locked || guard) return;
    if (card?.type === "recall" && !revealed) return;
    setLocked(true);
    const result = await fetch("/api/cards-review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: payload.session.id,
        cardId: payload.current.card.cardId,
        response: buildResponse(card!, selected, order, pairs),
        rating,
      }),
    }).then((res) => res.json());
    if (result.error) {
      setError(result.error);
      setLocked(false);
      return;
    }
    setRevealed(result.card);
    setFlipped(true);
    setTint(result.graded?.correct ? "knew" : "miss");
    if (result.session?.session) {
      setPayload((current) => (current ? { ...current, session: result.session.session } : current));
    }
    setPendingNext(result.closed ? "done" : result.session);
    if (result.closed) sessionStorage.setItem("fde-cards-recap", JSON.stringify(result.closed.recap));
  }

  async function turnCard() {
    if (!card || pendingNext || locked) return;
    if (card.type === "recall") {
      if (!revealed) await reveal();
      return;
    }
    if (!canSubmit) return;
    await grade(3);
  }

  function advance() {
    if (!pendingNext || discarding) return;
    setDiscarding(true);
    window.setTimeout(() => {
      if (pendingNext === "done") {
        router.push(cardsCompletePath);
        return;
      }
      apply(pendingNext);
    }, 340);
  }

  const canSubmit = useMemo(() => {
    if (!card) return false;
    if (card.type === "recall") return true;
    if (card.type === "sequence") return order.length > 0;
    if (card.type === "match") return pairs.length === (card.left?.length ?? 0);
    return Boolean(selected);
  }, [card, order, pairs, selected]);

  if (error) {
    return (
      <CardsTableShell>
        <main className="px-5 py-16 text-center text-[#f6f3ea]">
          <p>{error}</p>
          <ButtonLink href={cardsPath} className="mt-4">
            Back to the table
          </ButtonLink>
        </main>
      </CardsTableShell>
    );
  }

  if (!payload?.current || !card) {
    return (
      <CardsTableShell>
        <main className="cards-stage text-[#f6f3ea]">
          <TableScene>
            <CardStack count={4} label="Dealing" />
            <DiscardPile count={0} />
          </TableScene>
          <p>Dealing the hand…</p>
        </main>
      </CardsTableShell>
    );
  }

  const remaining = payload.session?.remaining ?? 0;
  const done = payload.session?.attemptsDone ?? 0;
  const hint = pendingNext
    ? "Swipe the card or press Next"
    : card.type === "recall"
      ? "Tap the card or press Space to turn"
      : card.type === "sequence"
        ? "Put the moves in order, then turn the card"
        : card.type === "match"
          ? "Pair each item, then turn the card"
          : "Choose a call, then turn the card";

  return (
    <CardsTableShell
      hud={
        <>
          <span className="cards-hud-chip">
            {Math.min(done + 1, payload.session?.total ?? 0)} / {payload.session?.total ?? 0}
          </span>
          <span className="cards-hud-chip">
            {payload.session?.combo.name} {payload.session?.combo.count}
          </span>
          <span className="cards-hud-chip">Score {payload.session?.score ?? 0}</span>
        </>
      }
      dock={
        <div className="cards-dock">
          {!flipped ? (
            <Button type="button" disabled={!canSubmit || locked} onClick={() => void turnCard()}>
              {card.type === "recall" ? "Turn the card" : "Turn for the standard"}
            </Button>
          ) : null}
          {flipped && card.type === "recall" && !pendingNext
            ? (
                [
                  [1, "Again"],
                  [2, "Hard"],
                  [3, "Good"],
                  [4, "Easy"],
                ] as const
              ).map(([rating, label]) => (
                <Button key={rating} type="button" variant={rating === 3 ? "primary" : "quiet"} disabled={locked || guard} onClick={() => void grade(rating)}>
                  {label}
                </Button>
              ))
            : null}
          {pendingNext ? (
            <Button type="button" onClick={advance}>
              {pendingNext === "done" ? "See the recap" : "Next card"}
            </Button>
          ) : null}
          <ButtonLink href={cardsPath} variant="quiet">
            Leave
          </ButtonLink>
        </div>
      }
    >
      <main id="sitting" className="cards-stage">
        <TableScene>
          <HandFan count={Math.max(remaining - 1, 0)} />
          <CardStack count={remaining} label={`Stack ${remaining}`} />
          <DiscardPile count={done} />
        </TableScene>
        <div
          onClick={() => {
            if (card.type === "recall" && !flipped) void turnCard();
          }}
        >
          <PlayCard
            key={card.cardId}
            flipped={flipped}
            dealing={dealing}
            discarding={discarding}
            state={tint ?? "prompt"}
            interactive={!flipped}
            swipeEnabled={Boolean(pendingNext)}
            onSwipe={() => advance()}
            front={
              <CardFace
                card={card}
                revealed={false}
                selected={selected}
                order={order}
                pairs={pairs}
                activeLeft={activeLeft}
                onSelect={setSelected}
                onMove={(id, dir) => setOrder((current) => move(current, id, dir))}
                onLeft={setActiveLeft}
                onRight={(rightId) => {
                  if (!activeLeft) return;
                  setPairs((current) => [...current.filter((pair) => pair.leftId !== activeLeft), { leftId: activeLeft, rightId }]);
                  setActiveLeft(null);
                }}
                locked={locked || flipped}
                side="front"
              />
            }
            back={
              revealed ? (
                <CardFace
                  card={revealed}
                  revealed
                  selected={selected}
                  order={order}
                  pairs={pairs}
                  activeLeft={activeLeft}
                  missed={tint === "miss"}
                  onSelect={setSelected}
                  onMove={() => undefined}
                  onLeft={() => undefined}
                  onRight={() => undefined}
                  locked
                  side="back"
                />
              ) : (
                <div className="cards-back-pattern">FDE</div>
              )
            }
          />
        </div>
        <p className="cards-hint">{hint}</p>
        <p className="sr-only" aria-live="polite">
          {tint === "knew" ? "Held." : tint === "miss" ? "Missed." : ""}
        </p>
      </main>
    </CardsTableShell>
  );
}

function move(order: string[], id: string, dir: -1 | 1) {
  const index = order.indexOf(id);
  const next = index + dir;
  if (index < 0 || next < 0 || next >= order.length) return order;
  const copy = [...order];
  [copy[index], copy[next]] = [copy[next], copy[index]];
  return copy;
}

function buildResponse(card: PublicCard, selected: string | null, order: string[], pairs: { leftId: string; rightId: string }[]) {
  if (card.type === "recall") return { revealed: true };
  if (card.type === "go_pause_refuse") return { choice: selected };
  if (card.type === "sequence") return { order };
  if (card.type === "match") return { pairs };
  return { choiceId: selected };
}
