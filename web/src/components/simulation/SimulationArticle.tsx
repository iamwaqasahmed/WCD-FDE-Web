import { ButtonLink } from "@/components/ui/Button";
import { coursePath } from "@/content/routes";
import { simulationParts } from "@/content/simulation";
import { SimulationPart } from "./SimulationPart";

export function SimulationArticle({ begun }: { begun: boolean }) {
  return (
    <article className="mx-auto max-w-2xl px-6 py-12 lg:px-8 lg:py-16">
      <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">The simulation</p>
      <h1 className="serif mt-2 text-4xl leading-tight text-ink">The problem you are inside</h1>
      <p className="mt-3 text-lg leading-relaxed text-ink-soft">
        What the client asked for, how that world is built, and what a morning is allowed to show you.
      </p>
      <div className="mt-10 grid gap-10">
        {simulationParts.map((part) => (
          <SimulationPart key={part.id} part={part} />
        ))}
      </div>
      <ButtonLink href={coursePath} className="mt-10">
        {begun ? "Continue the course" : "Start the course"}
      </ButtonLink>
    </article>
  );
}
