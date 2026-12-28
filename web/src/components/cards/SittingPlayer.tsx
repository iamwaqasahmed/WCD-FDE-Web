"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/Button";
import { cardsCompletePath, cardsPath } from "@/content/cards/routes";
import { CardFace } from "./CardFace";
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

  const card = (revealed ?? payload?.current?.card) as PublicCard | RevealedCard | undefined;

  useEffect(() => {
    void boot();
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if ((event.key === " " || event.key === "Enter") && card?.type === "recall" && !revealed) {
        event.preventDefault();
        void reveal();
      }
      if (revealed && card?.type === "recall" && ["1", "2", "3", "4"].includes(event.key) && !pendingNext) {
        void grade(Number(event.key) as 1 | 2 | 3 | 4);
      }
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
    setOrder(next.current?.card.items?.map((item) => item.id) ?? []);
    if (!next.current && next.session && next.session.total === 0) {
      setError("This hand has no cards. Choose another mode from the table.");
      return;
    }
    if (!next.current && next.session) {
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
    setTint(result.graded?.correct ? "knew" : "miss");
    if (result.session?.session) {
      setPayload((current) => (current ? { ...current, session: result.session.session } : current));
    }
    setPendingNext(result.closed ? "done" : result.session);
    if (result.closed) sessionStorage.setItem("fde-cards-recap", JSON.stringify(result.closed.recap));
  }

  function advance() {
    if (pendingNext === "done") {
      router.push(cardsCompletePath);
      return;
    }
    if (pendingNext) apply(pendingNext);
  }

  const remaining = payload?.session ? `${Math.min(payload.session.attemptsDone + 1, payload.session.total)} of ${payload.session.total}` : "";
  const canSubmit = useMemo(() => {
    if (!card) return false;
    if (card.type === "recall") return Boolean(revealed);
    if (card.type === "sequence") return order.length > 0;
    if (card.type === "match") return pairs.length === (card.left?.length ?? 0);
    return Boolean(selected);
  }, [card, revealed, order, pairs, selected]);

  if (error) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-10">
        <p>{error}</p>
        <ButtonLink href={cardsPath} className="mt-4">
          Back to the table
        </ButtonLink>
      </main>
    );
  }

  if (!payload?.current || !card) {
    return <main className="px-5 py-10 text-ink-soft">Dealing the hand…</main>;
  }

  return (
    <div className="cards-table min-h-screen">
      <a href="#sitting" className="sr-only focus:not-sr-only">
        Skip to sitting
      </a>
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <ButtonLink href={cardsPath} variant="quiet">
          Leave
        </ButtonLink>
        <p className="text-sm text-ink-soft">
          {remaining} · {payload.session?.combo.name} {payload.session?.combo.count}
          {payload.session?.combo.holdReady ? " · Hold ready" : ""}
        </p>
        <p className="text-sm font-semibold text-ink">Score {payload.session?.score ?? 0}</p>
      </header>
      <main id="sitting" className="mx-auto max-w-3xl px-4 py-6">
        <p className="text-sm text-ink-soft">{payload.current.why}</p>
        <p className="mt-1 text-xs text-ink-soft">
          Remaining stack {payload.session?.remaining ?? 0}. Discard {payload.session?.attemptsDone ?? 0}.
        </p>
        <article className="cards-card cards-deal mt-4 p-5" data-state={tint ?? "prompt"}>
          <CardFace
            card={card}
            revealed={Boolean(revealed)}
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
            missed={tint === "miss"}
            locked={locked}
          />
        </article>
        <div className="mt-5 flex flex-wrap gap-2">
          {card.type === "recall" && !revealed ? (
            <Button type="button" onClick={() => void reveal()}>
              Reveal the standard
            </Button>
          ) : null}
          {card.type === "recall" && revealed && !pendingNext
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
          {card.type !== "recall" && !pendingNext ? (
            <Button type="button" disabled={!canSubmit || locked} onClick={() => void grade(3)}>
              Commit
            </Button>
          ) : null}
          {pendingNext ? (
            <Button type="button" onClick={advance}>
              {pendingNext === "done" ? "See the recap" : "Next card"}
            </Button>
          ) : null}
        </div>
        <p className="sr-only" aria-live="polite">
          {tint === "knew" ? "Held." : tint === "miss" ? "Missed." : ""}
        </p>
      </main>
    </div>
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
