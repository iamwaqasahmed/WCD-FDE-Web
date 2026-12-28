export function ChoiceView({
  prompt,
  extra,
  choices,
  selected,
  correctId,
  onSelect,
  disabled,
}: {
  prompt: string;
  extra?: string;
  choices: { id: string; text: string }[];
  selected?: string | null;
  correctId?: string | null;
  onSelect: (id: string) => void;
  disabled?: boolean;
}) {
  return (
    <div>
      <p className="text-lg leading-relaxed text-ink">{prompt}</p>
      {extra ? <p className="mt-3 text-ink-soft">{extra}</p> : null}
      <div className="mt-5 grid gap-2">
        {choices.map((choice) => {
          const chosen = selected === choice.id;
          const right = correctId && choice.id === correctId;
          return (
            <button
              key={choice.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(choice.id)}
              className={`focus-ring min-h-11 rounded-xl border px-4 py-3 text-left ${
                right ? "border-pine bg-pine-mist" : chosen ? "border-pine bg-paper-2" : "border-line bg-paper-raised hover:bg-paper-2"
              }`}
            >
              {choice.text}
              {right ? <span className="ml-2 text-sm font-semibold text-pine">Standard</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
