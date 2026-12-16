import type { SimulationPart as SimulationPartData } from "@/content/simulation";
import { SimulationPlaces } from "./SimulationPlaces";

export function SimulationPart({ part }: { part: SimulationPartData }) {
  return (
    <section aria-labelledby={part.id}>
      <h2 id={part.id} className="serif text-2xl leading-tight text-ink">
        {part.title}
      </h2>
      {part.quote ? (
        <blockquote className="mt-4 border-l-2 border-gold bg-gold-soft px-4 py-3 text-ink">
          <p>{part.quote.text}</p>
          <p className="mt-2 text-sm text-gold">{part.quote.source}</p>
        </blockquote>
      ) : null}
      {part.places ? <SimulationPlaces places={part.places} /> : null}
      <div className="mt-3 grid gap-3">
        {part.paragraphs.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
