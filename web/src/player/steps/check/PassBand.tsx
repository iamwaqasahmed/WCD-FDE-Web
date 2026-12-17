function nextPlace(id: string | null): string | null {
  const match = id?.match(/w(\d+)-d(\d+)/);
  if (!match) return null;
  return `Week ${Number(match[1])}, Day ${Number(match[2])}`;
}

export function PassBand({ day, nextId }: { day: number; nextId: string | null }) {
  const next = nextPlace(nextId);
  return (
    <div className="mt-6 rounded-2xl border border-pine/30 bg-pine-mist px-5 py-5">
      <p className="text-sm font-semibold text-pine">Passed</p>
      <h3 className="serif mt-1 text-2xl text-ink">Day {day} is complete</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink">The solution is open on this day. It stays closed until you choose it.</p>
      <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
        {next ? `Tomorrow is ${next}. Start with the reading. Tonight is done.` : "Tonight is done. This rehearsal ends here."}
      </p>
    </div>
  );
}
