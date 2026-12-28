import { PageIntro } from "@/components/read/PageIntro";
import { CardsFrame } from "./CardsFrame";
import { StartSitting } from "./StartSitting";

const steps = [
  ["Pick up the card.", "The table deals today’s hand. Click the card to start or resume."],
  ["Make the call.", "Read the face. Choose an answer, or hold a recall decision in mind."],
  ["Turn the card.", "The back shows the standard. Recall cards then ask Again, Hard, Good, or Easy."],
  ["Take the next card.", "The played card goes to the discard. The stack deals the next one."],
  ["Open the menu for progress.", "The map, binders, and repair sitting stay off the table until you ask for them."],
];

export function CardsHow() {
  return (
    <CardsFrame place="How it works">
      <main className="read-page pb-16">
        <PageIntro kicker="Cards" title="How Cards works" dek="A sitting is a short game of judgment. The map keeps the record." />
        <ol className="mt-8 grid gap-6">
          {steps.map(([title, body], index) => (
            <li key={title}>
              <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Step {index + 1}</p>
              <h2 className="serif mt-1 text-2xl text-ink">{title}</h2>
              <p className="mt-2 text-ink-soft">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <StartSitting label="Sit a practice hand" body={{ mode: "sitting" }} />
        </div>
      </main>
    </CardsFrame>
  );
}
