export function ChoiceView({
  prompt,
  extra,
  packet,
  artifact,
  choices,
  selected,
  correctId,
  onSelect,
  disabled,
  section = "all",
}: {
  prompt: string;
  extra?: string;
  packet?: { setting: string; facts: string[]; ask: string };
  artifact?: { kind: string; title: string; body: string };
  choices: { id: string; text: string }[];
  selected?: string | null;
  correctId?: string | null;
  onSelect: (id: string) => void;
  disabled?: boolean;
  section?: "all" | "brief" | "choices";
}) {
  return (
    <div>
      {section !== "choices" ? (
        <>
          <p className="text-lg leading-relaxed text-ink">{prompt}</p>
          {packet ? (
            <section className="mt-4 rounded-2xl border border-line bg-paper-2/70 p-3">
              <p className="text-sm text-ink-soft">{packet.setting}</p>
              <ul className="mt-2 grid gap-1.5 text-sm text-ink">
                {packet.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p className="mt-3 font-semibold text-ink">{packet.ask}</p>
            </section>
          ) : null}
          {artifact ? (
            <section className="mt-4 rounded-2xl border border-line bg-paper-2/70 p-3">
              <p className="text-xs font-semibold tracking-[0.12em] text-gold uppercase">{artifact.kind}</p>
              <p className="mt-1 font-semibold text-ink">{artifact.title}</p>
              <pre className="mt-2 whitespace-pre-wrap font-sans text-sm text-ink-soft">{artifact.body}</pre>
            </section>
          ) : null}
          {extra ? <p className="mt-3 text-ink-soft">{extra}</p> : null}
        </>
      ) : null}
      {section !== "brief" ? (
        <div className={section === "choices" ? "grid gap-2" : "mt-5 grid gap-2"}>
          {choices.map((choice, index) => {
            const chosen = selected === choice.id;
            const right = Boolean(correctId && choice.id === correctId);
            return (
              <button
                key={choice.id}
                type="button"
                disabled={disabled}
                data-chosen={chosen ? "true" : "false"}
                data-standard={right ? "true" : "false"}
                onClick={() => onSelect(choice.id)}
                className="cards-choice focus-ring"
              >
                <span className="mr-2 text-xs font-semibold text-gold">{index + 1}</span>
                {choice.text}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
