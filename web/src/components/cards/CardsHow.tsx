import { PageIntro } from "@/components/read/PageIntro";
import { CardsFrame } from "./CardsFrame";
import { StartSitting } from "./StartSitting";

const steps = [
  ["Open today’s hand.", "The table deals the cards that are due, plus a few new cards if the pile is small."],
  ["Sit one card at a time.", "Read the prompt. Retrieve the decision. Then reveal the standard in place."],
  ["Grade honestly.", "Good is the usual grade. A miss is Again. Hard is a pass with struggle."],
  ["Come back when the card is due.", "The schedule is the memory engine. Combo and score stay on the game layer."],
  ["Read the teaching block.", "After you reveal, read what to do, what to refuse, and what evidence would change the call."],
  ["Read the map.", "Mastery is a distribution. Unseen is not a score of zero."],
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
