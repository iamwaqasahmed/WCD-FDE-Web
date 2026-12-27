import Link from "next/link";

const steps = [
  {
    title: "A generated client, not a real hospital",
    text: "The rehearsal invents Al-Waha Health Cluster in Saudi Arabia. The people, files, faults, and answers come from a seed. No page is a real patient record.",
  },
  {
    title: "Each morning is a new pack",
    text: "You open the day, read what arrived, and do that morning's work. Day 1 is the kickoff. Later days add files. Yesterday's graded files stay as they were.",
  },
  {
    title: "You hold the whole job",
    text: "Discovery, measurement, build, evaluation, hardening, and handover all happen against those files. A design that was sound on Monday can fail when Thursday's pack arrives.",
  },
  {
    title: "Checks decide whether the day passed",
    text: "Local Python 3.12 runs the interviews and checks. Days unlock in order. This hosted site can show the mornings; the checks themselves need Python on the machine that runs them.",
  },
];

export function HowSimulationWorks({
  moreHref = "/simulation/explain",
  showManualLink = true,
}: {
  moreHref?: string;
  showManualLink?: boolean;
}) {
  return (
    <section className="mt-8" aria-labelledby="how-simulation-works">
      <h2 id="how-simulation-works" className="serif text-2xl text-ink">
        How this simulation works
      </h2>
      <p className="mt-2 text-ink-soft">
        Read this once before Day 1. The longer manual covers the client, the world, and every morning.
      </p>
      <ol className="mt-5 divide-y divide-line border-y border-line">
        {steps.map((step, index) => (
          <li key={step.title} className="py-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 font-semibold text-ink">{step.title}</p>
            <p className="mt-1 leading-relaxed text-ink-soft">{step.text}</p>
          </li>
        ))}
      </ol>
      {showManualLink ? (
        <p className="mt-4">
          <Link href={moreHref} className="font-semibold text-pine hover:underline">
            Open the full simulation manual
          </Link>
        </p>
      ) : null}
    </section>
  );
}
