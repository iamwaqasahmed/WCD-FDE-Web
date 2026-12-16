"use client";

import { ProgramTopBar } from "@/components/course/ProgramTopBar";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { SimulationArticle } from "./SimulationArticle";

export function SimulationHome() {
  const { begun } = useCourseCatalog();
  return (
    <>
      <ProgramTopBar begun={begun} current="simulation" />
      <main>
        <SimulationArticle begun={begun} />
      </main>
    </>
  );
}
