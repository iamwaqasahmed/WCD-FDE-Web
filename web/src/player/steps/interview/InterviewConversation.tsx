import type { PersonaCard } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextInput } from "@/components/ui/Field";
import { Panel } from "@/components/ui/Panel";

export function InterviewConversation({
  personas,
  persona,
  card,
  question,
  transcript,
  remaining,
  busy,
  onPersona,
  onQuestion,
  onAsk,
}: {
  personas: PersonaCard[];
  persona: string;
  card?: PersonaCard;
  question: string;
  transcript: string;
  remaining: number;
  busy: boolean;
  onPersona: (id: string) => void;
  onQuestion: (value: string) => void;
  onAsk: () => void;
}) {
  const used = Math.min(12, Math.max(0, 12 - remaining));
  const canAsk = !busy && question.trim().length > 0 && remaining > 0;

  return (
    <Panel className="p-5">
      <div className="grid gap-2 sm:grid-cols-2">
        {personas.map((item) => {
          const selected = item.id === persona;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onPersona(item.id)}
              className={`focus-ring rounded-xl border px-3 py-3 text-left ${selected ? "border-pine/40 bg-white shadow-quiet" : "border-line hover:border-pine/30"}`}
            >
              <span className="block font-semibold">{item.name}</span>
              <span className="mt-0.5 block text-sm text-ink-soft">{item.role}</span>
            </button>
          );
        })}
      </div>
      {card ? (
        <p className="mt-4 leading-relaxed text-ink-soft">
          <span className="font-semibold text-ink">{card.role}.</span> Says first: “{card.opening}” That sentence is a claim.
        </p>
      ) : null}
      <div className="mt-4 flex gap-2">
        <TextInput
          value={question}
          placeholder="Ask one question"
          onChange={(event) => onQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && canAsk) onAsk();
          }}
        />
        <Button className="shrink-0" type="button" disabled={!canAsk} onClick={onAsk}>
          Ask
        </Button>
      </div>
      <div className="mt-3">
        <div className="flex gap-1" aria-hidden>
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} className={`h-1.5 flex-1 rounded-full ${index < used ? "bg-gold" : "bg-paper-2"}`} />
          ))}
        </div>
        <p className="mt-2 text-sm text-ink-soft">{remaining} of 12 left</p>
      </div>
      {transcript ? (
        <div className="mt-4 w-full bg-paper-2 px-4 py-3">
          {card ? (
            <>
              <Eyebrow>{card.role}</Eyebrow>
              <p className="serif mt-1 text-xl leading-tight text-ink">{card.name}</p>
            </>
          ) : null}
          <p className="mt-2 font-sans leading-relaxed whitespace-pre-wrap text-ink">{transcript}</p>
        </div>
      ) : null}
    </Panel>
  );
}
