export function CardStack({ count, label }: { count: number; label: string }) {
  const shown = Math.max(1, Math.min(5, count || 1));
  return (
    <div className="cards-stack" aria-hidden="true">
      {Array.from({ length: shown }).map((_, index) => (
        <div key={index} className="cards-stack-card" style={{ ["--i" as string]: String(index) }} />
      ))}
      <p className="cards-pile-label">{label}</p>
    </div>
  );
}

export function DiscardPile({ count }: { count: number }) {
  const shown = Math.max(0, Math.min(4, count));
  return (
    <div className="cards-discard-pile" aria-hidden="true">
      {Array.from({ length: shown }).map((_, index) => (
        <div key={index} className="cards-discard-card" style={{ ["--i" as string]: String(index) }} />
      ))}
      <p className="cards-pile-label cards-pile-label-right">Discard {count}</p>
    </div>
  );
}
