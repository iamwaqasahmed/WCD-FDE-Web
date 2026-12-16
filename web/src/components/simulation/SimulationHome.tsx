"use client";

import { useEffect, useState } from "react";
import { ProgramTopBar } from "@/components/course/ProgramTopBar";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { isChapter, type ChapterId } from "./chapters";
import { SimulationRecord } from "./SimulationRecord";
import { SimulationTabs } from "./SimulationTabs";

export function SimulationHome() {
  const { begun } = useCourseCatalog();
  const [chapter, setChapter] = useState<ChapterId>("overview");

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (isChapter(id)) setChapter(id);
  }, []);

  function select(id: ChapterId) {
    setChapter(id);
    window.history.replaceState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      const panel = document.getElementById(`panel-${id}`);
      const tabs = document.getElementById("simulation-chapters");
      if (!panel || !tabs) return;
      const courseBar = document.querySelector("header.course-nav")?.getBoundingClientRect().height ?? 52;
      const top = panel.getBoundingClientRect().top + window.scrollY - courseBar - tabs.offsetHeight;
      window.scrollTo({ top: Math.max(0, top) });
    });
  }

  return (
    <>
      <ProgramTopBar begun={begun} current="simulation" />
      <main className="min-w-0 overflow-x-clip">
        <header className="mx-auto max-w-6xl px-6 pt-10 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">The simulation</p>
          <h1 className="serif mt-2 max-w-3xl text-4xl leading-tight text-ink">A client, written one morning at a time</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Four weeks with one generated client, then a real one. The chapters below follow that story, from the morning you arrive to the morning a designer would add next.
          </p>
        </header>
        <div id="simulation-chapters" className="sticky top-[var(--course-bar)] z-10 mt-8 border-y border-line bg-paper-2/95 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <SimulationTabs active={chapter} onSelect={select} />
          </div>
        </div>
        <SimulationRecord begun={begun} chapter={chapter} onOpen={select} />
      </main>
    </>
  );
}
