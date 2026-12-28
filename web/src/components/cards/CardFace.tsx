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
}) {
  const shown = card as RevealedCard;
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
        {card.topicSlug.toUpperCase()} · {labelType(card.type)}
      </p>
      <h2 className="serif mt-2 text-2xl text-ink">{card.title}</h2>
      <div className="mt-4">
        {card.type === "recall" ? <RecallView prompt={card.prompt} answer={shown.answer} revealed={revealed} /> : null}
        {card.type === "vignette" ? (
          <ChoiceView
            prompt={card.prompt}
            extra={card.packet ? `${card.packet.setting} ${card.packet.facts.join(" ")} ${card.packet.ask}` : undefined}
            choices={card.choices ?? []}
            selected={selected}
            correctId={revealed ? shown.correctChoiceId : null}
            onSelect={onSelect}
            disabled={locked}
          />
        ) : null}
        {card.type === "spot_weak_work" ? (
          <ChoiceView
            prompt={card.prompt}
            extra={card.artifact ? `${card.artifact.title}. ${card.artifact.body}` : undefined}
            choices={card.choices ?? []}
            selected={selected}
            correctId={revealed ? shown.correctChoiceId : null}
            onSelect={onSelect}
            disabled={locked}
          />
        ) : null}
        {card.type === "go_pause_refuse" ? (
          <ChoiceView
            prompt={card.prompt}
            extra={card.situation}
            choices={(card.gates ?? []).map((gate) => ({ id: gate, text: gateLabel(gate) }))}
            selected={selected}
            correctId={revealed ? shown.correct : null}
            onSelect={onSelect}
            disabled={locked}
          />
        ) : null}
        {card.type === "sequence" ? (
          <SequenceView prompt={card.prompt} items={card.items ?? []} order={order} onMove={onMove} disabled={locked} />
        ) : null}
        {card.type === "match" ? (
          <MatchView
            prompt={card.prompt}
            left={card.left ?? []}
            right={card.right ?? []}
            pairs={pairs}
            activeLeft={activeLeft}
            onLeft={onLeft}
            onRight={onRight}
            disabled={locked}
          />
        ) : null}
      </div>
      {revealed && shown.explanation ? <p className="mt-5 text-ink-soft">{shown.explanation}</p> : null}
      {revealed && shown.strongerMove ? <p className="mt-2 text-ink">{shown.strongerMove}</p> : null}
      {revealed ? <TeachBlock card={shown} missed={Boolean(missed)} selected={selected} /> : null}
      {revealed ? (
        <p className="mt-4 text-sm">
          <a href={card.topicHref} className="font-semibold text-pine hover:underline">
            Open {card.topicSlug.toUpperCase()}
          </a>
        </p>
      ) : null}
    </div>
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
