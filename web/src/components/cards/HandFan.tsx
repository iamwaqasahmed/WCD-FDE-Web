export function HandFan({ count }: { count: number }) {
  const shown = Math.max(0, Math.min(3, count));
  if (!shown) return null;
  return (
    <div className="cards-fan" aria-hidden="true">
      {Array.from({ length: shown }).map((_, index) => (
        <div key={index} className="cards-fan-card" data-slot={index} />
      ))}
    </div>
  );
}
