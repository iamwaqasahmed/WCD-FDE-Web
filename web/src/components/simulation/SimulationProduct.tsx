"use client";

import Link from "next/link";
import { CourseHome } from "@/components/course/CourseHome";
import { PageIntro } from "@/components/read/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { products } from "@/content/products";
import { HowSimulationWorks } from "./HowSimulationWorks";
import { RehearsalFrame } from "./RehearsalFrame";
import { RuntimeNotice } from "./RuntimeNotice";
import { useCourseCatalog } from "@/components/course/use-catalog";

export function SimulationProduct({ instructor }: { instructor: boolean }) {
  const { begun, continueId, passed, catalog } = useCourseCatalog();
  const total = catalog?.lessons.length ?? 20;
  const continueHref = continueId ? `/lessons/${continueId}` : "/lessons/w01-d01";

  return (
    <RehearsalFrame place="home">
      <main className="read-page pb-8">
        <PageIntro
          kicker={products.rehearsal.name}
          title="Twenty mornings, one engagement"
          dek={products.rehearsal.job}
          meta={products.rehearsal.time}
        />
        <p className="mt-3 text-ink-soft">{products.rehearsal.limit}</p>
        <div className="mt-5">
          <RuntimeNotice />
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
            <Link href="/simulation/complete" className="font-semibold text-pine hover:underline">
              Open the completion page
            </Link>
          </p>
        ) : null}
        <HowSimulationWorks />
      </main>
      <CourseHome embedded />
      {instructor ? (
        <p className="read-page pb-8 text-sm text-ink-soft">
          Instructor notes on how the world is built.{" "}
          <Link href="/simulation/explain#build" className="font-semibold text-pine hover:underline">
            How this world is built
          </Link>
        </p>
      ) : null}
    </RehearsalFrame>
  );
}
