"use client";

import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { CourseHome } from "@/components/course/CourseHome";
import { SiteMenu } from "@/components/course/SiteMenu";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { ButtonLink } from "@/components/ui/Button";
import { products, simulationRuntime } from "@/content/products";
import { simulationParts } from "@/content/simulation";
import { SimulationPart } from "./SimulationPart";

export function SimulationProduct({
  checksAvailable,
}: {
  checksAvailable: boolean;
}) {
  const { begun, continueId, passed, catalog } = useCourseCatalog();
  const total = catalog?.lessons.length ?? 20;
  const continueHref = continueId ? `/lessons/${continueId}` : "/lessons/w01-d01";

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="simulation" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{products.simulation.name}</p>
        <h1 className="serif mt-2 max-w-3xl text-4xl text-ink">{products.simulation.job}</h1>
        <p className="mt-3 max-w-3xl text-lg text-ink-soft">{products.simulation.promise}</p>
        <p className="mt-2 max-w-3xl text-ink-soft">{products.simulation.limit}</p>
        <div
          className={`mt-5 rounded-2xl border px-4 py-3 ${checksAvailable ? "border-line bg-paper-raised" : "border-line bg-gold-soft"}`}
        >
          <p className="font-semibold text-ink">Runtime: {simulationRuntime.named}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {checksAvailable ? simulationRuntime.localReady : simulationRuntime.hostedBlocked}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {checksAvailable ? (
            <ButtonLink href={continueHref}>{begun ? "Continue the rehearsal" : "Start Day 1"}</ButtonLink>
          ) : (
            <ButtonLink href="#client" variant="quiet">
              Read the free client briefing
            </ButtonLink>
          )}
          <ButtonLink href="/book" variant="quiet">
            Optional book
          </ButtonLink>
        </div>
        {passed >= total && total > 0 ? (
          <p className="mt-4">
            <Link href="/simulation/complete" className="font-semibold text-pine">
              Open the completion page
            </Link>
          </p>
        ) : null}
        <section id="client" className="mt-12 max-w-3xl">
          <h2 className="serif text-3xl text-ink">The client</h2>
          {simulationParts.map((part) => (
            <SimulationPart key={part.id} part={part} />
          ))}
        </section>
      </main>
      <CourseHome embedded />
      <p className="mx-auto max-w-7xl px-6 pb-8 text-sm text-ink-soft lg:px-8">
        Facilitator notes on how the world is built are not part of the learner path.{" "}
        <Link href="/simulation/build" className="font-semibold text-pine">
          How this world is built
        </Link>
      </p>
      <CourseFooter href="/simulation" label="Simulation home" />
    </div>
  );
}
