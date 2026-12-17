import Link from "next/link";
import { coursePath, simulationPath } from "@/content/routes";
import { StatusPill } from "@/components/ui/StatusPill";

const places = [
  {
    href: "/#overview",
    kicker: "01",
    title: "Overview",
    text: "The four weeks, and where a day stands. This is the page you are on.",
    here: true,
  },
  {
    href: simulationPath,
    kicker: "02",
    title: "The simulation",
    text: "The client, the world, and the twenty mornings. Read it before the days, or beside them.",
    here: false,
  },
  {
    href: coursePath,
    kicker: "03",
    title: "The course",
    text: "Twenty days. One opens when the previous day's checks pass.",
    here: false,
  },
] as const;

export function SitePlaces() {
  return (
    <section className="border-t border-line bg-paper py-14 lg:py-16" aria-labelledby="places-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">How the site is organized</p>
        <h2 id="places-heading" className="serif mt-2 max-w-xl text-3xl leading-tight text-ink">
          Three places
        </h2>
        <p className="mt-2 max-w-2xl text-ink-soft">The same course, read in the order a person actually needs it.</p>
        <ol className="mt-8 grid gap-4 lg:grid-cols-3">
          {places.map((place) => (
            <li key={place.title}>
              <Link
                href={place.href}
                className={`focus-ring flex h-full flex-col rounded-2xl border bg-paper-raised p-5 shadow-quiet ${
                  place.here ? "border-pine/35" : "border-line hover:border-pine/30"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold tracking-[0.16em] text-gold">{place.kicker}</span>
                  {place.here ? <StatusPill tone="pine">You are here</StatusPill> : null}
                </span>
                <span className="serif mt-3 text-2xl text-ink">{place.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-ink-soft">{place.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
