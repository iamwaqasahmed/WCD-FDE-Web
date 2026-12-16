function nextDay(id: string | null): number | null {
  const match = id?.match(/-d(\d+)$/);
  return match ? Number(match[1]) : null;
}

export function PassBand({ day, nextId }: { day: number; nextId: string | null }) {
  const next = nextDay(nextId);
  const body =
    next == null
      ? "This rehearsal ends here."
      : `The solution is open on this day. The next morning is Day ${next}.`;
  return (
    <div className="day-passed mt-6 w-full overflow-hidden rounded-2xl border-b-[3px] border-gold-bright bg-pine px-5 py-5 text-on-pine">
      <h3 className="serif text-3xl">Day {day} passed</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-on-pine-body">{body}</p>
    </div>
  );
}
