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
  instructor,
}: {
  checksAvailable: boolean;
  instructor: boolean;
}) {
  const { begun, continueId, passed, catalog } = useCourseCatalog();
  const total = catalog?.lessons.length ?? 20;
  const continueHref = continueId ? `/lessons/${continueId}` : "/lessons/w01-d01";

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="rehearsal" />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{products.rehearsal.name}</p>
        <h1 className="serif mt-2 max-w-3xl text-4xl text-ink">{products.rehearsal.job}</h1>
        <p className="mt-3 max-w-3xl text-lg text-ink-soft">{products.rehearsal.promise}</p>
        <p className="mt-2 max-w-3xl text-ink-soft">{products.rehearsal.limit}</p>
        <div
          className={`mt-5 rounded-2xl border px-4 py-3 ${checksAvailable ? "border-line bg-paper-raised" : "border-line bg-gold-soft"}`}
        >
          <p className="font-semibold text-ink">Runtime: {simulationRuntime.named}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {checksAvailable ? simulationRuntime.localReady : simulationRuntime.hostedBlocked}
          </p>
        </div>
        <p className="mt-5 text-sm font-semibold text-pine tabular-nums">
          {passed} of {total} rehearsal days complete
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <ButtonLink href={continueHref}>{begun ? "Continue the rehearsal" : "Start Day 1"}</ButtonLink>
          <ButtonLink href="#explain" variant="quiet">
            Read the explanation
          </ButtonLink>
          <ButtonLink href="/story" variant="quiet">
            Optional story
          </ButtonLink>
        </div>
        {passed >= total && total > 0 ? (
          <p className="mt-4">
            <Link href="/simulation/complete" className="font-semibold text-pine">
              Open the completion page
            </Link>
          </p>
        ) : null}
        <section id="explain" className="mt-12 max-w-3xl">
          <h2 className="serif text-3xl text-ink">How this rehearsal works</h2>
          <p className="mt-3 text-ink-soft">
            The client is invented. The files, interviews, and checks behave like that client for twenty mornings. Read
            the explanation, then continue the rehearsal below. Later days open after the previous day's checks pass.
          </p>
          {simulationParts.map((part) => (
            <SimulationPart key={part.id} part={part} />
          ))}
        </section>
      </main>
      <CourseHome embedded />
      {instructor ? (
        <p className="mx-auto max-w-7xl px-6 pb-8 text-sm text-ink-soft lg:px-8">
          Instructor notes on how the world is built.{" "}
          <Link href="/simulation/build" className="font-semibold text-pine">
            How this world is built
          </Link>
        </p>
      ) : null}
      <CourseFooter href="/simulation" label="Rehearsal home" />
    </div>
  );
}
