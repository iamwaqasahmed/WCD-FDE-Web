export function SequenceView({
  prompt,
  items,
  order,
  onMove,
  disabled,
  section = "all",
}: {
  prompt: string;
  items: { id: string; text: string }[];
  order: string[];
  onMove: (id: string, dir: -1 | 1) => void;
  disabled?: boolean;
  section?: "all" | "brief" | "choices";
}) {
  const byId = new Map(items.map((item) => [item.id, item]));
  return (
    <div>
      {section !== "choices" ? <p className="text-lg leading-relaxed text-ink">{prompt}</p> : null}
      {section !== "brief" ? (
        <ol className={section === "choices" ? "grid gap-2" : "mt-5 grid gap-2"}>
          {order.map((id, index) => (
            <li key={id} className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-paper-raised px-3 py-2">
              <span className="w-6 text-sm font-semibold text-ink-soft">{index + 1}</span>
              <span className="min-w-0 flex-1">{byId.get(id)?.text}</span>
              <button type="button" className="focus-ring min-h-11 min-w-11 rounded-lg border border-line" disabled={disabled || index === 0} onClick={() => onMove(id, -1)}>
                Up
              </button>
              <button
                type="button"
                className="focus-ring min-h-11 min-w-11 rounded-lg border border-line"
                disabled={disabled || index === order.length - 1}
                onClick={() => onMove(id, 1)}
              >
                Down
              </button>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
