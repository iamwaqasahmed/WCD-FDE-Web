import type { RevealedCard } from "./card-client";

export function TeachBlock({
  card,
  missed,
  selected,
}: {
  card: RevealedCard;
  missed: boolean;
  selected: string | null;
}) {
  const teach = card.teach;
  return (
    <div className="mt-5 border-t border-line pt-4">
      {card.type === "sequence" && card.correctOrder ? (
        <p className="text-sm text-ink">
          Standard order: {card.correctOrder.map((id) => card.items?.find((item) => item.id === id)?.text ?? id).join(" → ")}
        </p>
      ) : null}
      {card.type === "match" && card.pairs ? (
        <ul className="mt-2 grid gap-1 text-sm text-ink">
          {card.pairs.map((pair) => (
            <li key={pair.id}>
              {pair.left} — {pair.right}
            </li>
          ))}
        </ul>
      ) : null}
      {card.type === "go_pause_refuse" && card.why ? (
        <p className="mt-2 text-sm text-ink-soft">
          {selected && card.why[selected] ? `Your gate: ${card.why[selected]} ` : ""}
          {card.correct && card.why[card.correct] ? `Standard: ${card.why[card.correct]}` : ""}
        </p>
      ) : null}
      {missed && card.type === "vignette" && selected && card.distractorNotes?.[selected] ? (
        <p className="mt-2 text-sm text-ink-soft">{card.distractorNotes[selected]}</p>
      ) : null}
      {missed && card.nearMiss ? <p className="mt-2 text-sm text-ink-soft">{card.nearMiss}</p> : null}
      {teach ? (
        <dl className="mt-4 grid gap-2 text-sm">
          <TeachLine label="Do" text={teach.do} />
          <TeachLine label="Refuse" text={teach.refuse} />
          <TeachLine label="Evidence" text={teach.evidence} />
          <TeachLine label="Weak work" text={teach.weak} />
        </dl>
      ) : null}
    </div>
  );
}

function TeachLine({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <dt className="font-semibold text-ink">{label}</dt>
      <dd className="text-ink-soft">{text}</dd>
    </div>
  );
}
