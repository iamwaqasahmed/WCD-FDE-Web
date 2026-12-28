"use client";

import type { PublicCard, RevealedCard } from "./card-client";
import { TeachBlock } from "./TeachBlock";
import { ChoiceView } from "./views/ChoiceView";
import { MatchView } from "./views/MatchView";
import { RecallView } from "./views/RecallView";
import { SequenceView } from "./views/SequenceView";

export function CardFace({
  card,
  revealed,
  selected,
  order,
  pairs,
  activeLeft,
  missed,
  onSelect,
  onMove,
  onLeft,
  onRight,
  locked,
  side = "front",
}: {
  card: PublicCard | RevealedCard;
  revealed: boolean;
  selected: string | null;
  order: string[];
  pairs: { leftId: string; rightId: string }[];
  activeLeft: string | null;
  missed?: boolean;
  onSelect: (id: string) => void;
  onMove: (id: string, dir: -1 | 1) => void;
  onLeft: (id: string) => void;
  onRight: (id: string) => void;
  locked: boolean;
  side?: "front" | "back";
}) {
  const shown = card as RevealedCard;
  if (side === "back") {
    return <CardBack card={shown} missed={Boolean(missed)} selected={selected} />;
  }
  return (
    <div className="cards-face-layout">
      <div className="cards-face-scroll">
        <CardKicker card={card} />
        <h2 className="serif mt-2 text-2xl text-ink">{card.title}</h2>
        <div className="mt-4">
          {card.type === "recall" ? <RecallView prompt={card.prompt} revealed={false} /> : null}
          {card.type === "vignette" ? (
            <ChoiceView prompt={card.prompt} packet={card.packet} choices={card.choices ?? []} selected={selected} onSelect={onSelect} disabled={locked} section="brief" />
          ) : null}
          {card.type === "spot_weak_work" ? (
            <ChoiceView prompt={card.prompt} artifact={card.artifact} choices={card.choices ?? []} selected={selected} onSelect={onSelect} disabled={locked} section="brief" />
          ) : null}
          {card.type === "go_pause_refuse" ? (
            <ChoiceView
              prompt={card.prompt}
              extra={card.situation}
              choices={(card.gates ?? []).map((gate) => ({ id: gate, text: gateLabel(gate) }))}
              selected={selected}
              onSelect={onSelect}
              disabled={locked}
              section="brief"
            />
          ) : null}
          {card.type === "sequence" ? <SequenceView prompt={card.prompt} items={card.items ?? []} order={order} onMove={onMove} disabled={locked} section="brief" /> : null}
          {card.type === "match" ? (
            <MatchView prompt={card.prompt} left={card.left ?? []} right={card.right ?? []} pairs={pairs} activeLeft={activeLeft} onLeft={onLeft} onRight={onRight} disabled={locked} section="brief" />
          ) : null}
        </div>
      </div>
      {card.type !== "recall" ? (
        <div className="cards-face-tray">
          {card.type === "vignette" || card.type === "spot_weak_work" ? (
            <ChoiceView prompt={card.prompt} choices={card.choices ?? []} selected={selected} onSelect={onSelect} disabled={locked} section="choices" />
          ) : null}
          {card.type === "go_pause_refuse" ? (
            <ChoiceView
              prompt={card.prompt}
              choices={(card.gates ?? []).map((gate) => ({ id: gate, text: gateLabel(gate) }))}
              selected={selected}
              onSelect={onSelect}
              disabled={locked}
              section="choices"
            />
          ) : null}
          {card.type === "sequence" ? <SequenceView prompt={card.prompt} items={card.items ?? []} order={order} onMove={onMove} disabled={locked} section="choices" /> : null}
          {card.type === "match" ? (
            <MatchView prompt={card.prompt} left={card.left ?? []} right={card.right ?? []} pairs={pairs} activeLeft={activeLeft} onLeft={onLeft} onRight={onRight} disabled={locked} section="choices" />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function CardBack({
  card,
  missed,
  selected,
}: {
  card: RevealedCard;
  missed: boolean;
  selected: string | null;
}) {
  return (
    <div className="cards-face-scroll">
      <CardKicker card={card} />
      <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-gold uppercase">The standard</p>
      <h2 className="serif mt-2 text-2xl text-ink">{card.title}</h2>
      {card.type === "recall" && card.answer ? <p className="mt-4 text-ink">{card.answer}</p> : null}
      {card.explanation ? <p className="mt-4 text-ink-soft">{card.explanation}</p> : null}
      {card.strongerMove ? <p className="mt-2 text-ink">{card.strongerMove}</p> : null}
      <TeachBlock card={card} missed={missed} selected={selected} />
      <p className="mt-4 text-sm">
        <a href={card.topicHref} className="font-semibold text-pine hover:underline">
          Open {card.topicSlug.toUpperCase()}
        </a>
      </p>
    </div>
  );
}

function CardKicker({ card }: { card: PublicCard | RevealedCard }) {
  return (
    <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
      {card.topicSlug.toUpperCase()} · {labelType(card.type)}
    </p>
  );
}

function labelType(type: PublicCard["type"]) {
  if (type === "go_pause_refuse") return "Field call";
  if (type === "spot_weak_work") return "Weak-work hunt";
  return type[0].toUpperCase() + type.slice(1);
}

function gateLabel(gate: string) {
  return gate[0].toUpperCase() + gate.slice(1);
}
