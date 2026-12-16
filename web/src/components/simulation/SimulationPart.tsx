import type { SimulationPart as SimulationPartData } from "@/content/simulation";
import { SimulationPlaces } from "./SimulationPlaces";

export function SimulationPart({ part }: { part: SimulationPartData }) {
  return (
    <section aria-labelledby={part.id} className="min-w-0 border-t border-line pt-12">
      <h2 id={part.id} className="serif scroll-mt-32 max-w-3xl text-3xl leading-tight text-ink">
        {part.title}
      </h2>
      {part.quote ? (
        <blockquote className="mt-5 max-w-3xl border-l-4 border-gold bg-gold-soft px-5 py-4 text-ink">
          <p className="serif text-xl leading-snug">{part.quote.text}</p>
          <p className="mt-2 text-sm font-semibold text-gold">{part.quote.source}</p>
        </blockquote>
      ) : null}
      {part.places ? <SimulationPlaces places={part.places} /> : null}
      <div className="mt-3 grid gap-3">
        {part.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3 max-w-3xl leading-relaxed text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
