export function MatchView({
  prompt,
  left,
  right,
  pairs,
  activeLeft,
  onLeft,
  onRight,
  disabled,
  section = "all",
}: {
  prompt: string;
  left: { id: string; text: string }[];
  right: { id: string; text: string }[];
  pairs: { leftId: string; rightId: string }[];
  activeLeft: string | null;
  onLeft: (id: string) => void;
  onRight: (id: string) => void;
  disabled?: boolean;
  section?: "all" | "brief" | "choices";
}) {
  const takenRight = new Set(pairs.map((pair) => pair.rightId));
  return (
    <div>
      {section !== "choices" ? <p className="text-lg leading-relaxed text-ink">{prompt}</p> : null}
      {section !== "brief" ? (
        <div className={section === "choices" ? "grid gap-4 sm:grid-cols-2" : "mt-5 grid gap-4 sm:grid-cols-2"}>
          <div className="grid gap-2">
            {left.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={disabled}
                onClick={() => onLeft(item.id)}
                className={`focus-ring min-h-11 rounded-xl border px-3 py-2 text-left ${activeLeft === item.id ? "border-pine bg-pine-mist" : "border-line"}`}
              >
                {item.text}
              </button>
            ))}
          </div>
          <div className="grid gap-2">
            {right.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={disabled || takenRight.has(item.id)}
                onClick={() => onRight(item.id)}
                className="focus-ring min-h-11 rounded-xl border border-line px-3 py-2 text-left disabled:opacity-50"
              >
                {item.text}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
