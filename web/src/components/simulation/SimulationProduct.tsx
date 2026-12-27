"use client";

import Link from "next/link";
import { CourseHome } from "@/components/course/CourseHome";
import { ButtonLink } from "@/components/ui/Button";
import { products, simulationRuntime } from "@/content/products";
import { RehearsalFrame } from "./RehearsalFrame";
import { useCourseCatalog } from "@/components/course/use-catalog";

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
    <RehearsalFrame place="home">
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
          <ButtonLink href="/simulation/explain" variant="quiet">
            How it works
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
        <section className="mt-10 rounded-2xl border border-line bg-paper-raised px-5 py-5">
          <h2 className="serif text-2xl text-ink">How the simulation works</h2>
          <p className="mt-2 max-w-3xl text-ink-soft">
            The client is invented. The files, interviews, and checks behave like that client for twenty mornings. Open
            How it works in the bar above if you want the world before Day 1. The twenty mornings themselves start below.
          </p>
        </section>
      </main>
      <CourseHome embedded />
      {instructor ? (
        <p className="mx-auto max-w-7xl px-6 pb-8 text-sm text-ink-soft lg:px-8">
          Instructor notes on how the world is built.{" "}
          <Link href="/simulation/explain#build" className="font-semibold text-pine">
            How this world is built
          </Link>
        </p>
      ) : null}
    </RehearsalFrame>
  );
}
