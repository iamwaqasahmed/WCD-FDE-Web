"use client";

import { useEffect, useState } from "react";
import { ProgramTopBar } from "@/components/course/ProgramTopBar";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { ChapterFooter } from "./ChapterFooter";
import { ChapterMenu } from "./ChapterMenu";
import { ChapterRail } from "./ChapterRail";
import { chapters, isChapter, type ChapterId } from "./chapters";
import { SimulationRecord } from "./SimulationRecord";

export function SimulationHome() {
  const { begun, continueId } = useCourseCatalog();
  const continueHref = continueId ? `/lessons/${continueId}` : "/course";
  const [chapter, setChapter] = useState<ChapterId>("overview");

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (isChapter(id)) setChapter(id);
  }, []);

  function select(id: ChapterId) {
    setChapter(id);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0 });
  }

  const index = chapters.findIndex((item) => item.id === chapter);
  const current = chapters[index] ?? chapters[0];

  return (
    <>
      <ProgramTopBar begun={begun} href={continueHref} current="simulation" />
      <div className="lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
        <ChapterRail active={chapter} onSelect={select} />
        <main className="min-w-0">
          <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                Chapter {String(index + 1).padStart(2, "0")} of {chapters.length}
              </p>
              <ChapterMenu active={chapter} onSelect={select} />
            </div>
            <h1 className="serif mt-2 text-4xl leading-tight text-ink">{current.label}</h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{current.line}</p>
          </header>
          <SimulationRecord chapter={chapter} onOpen={select} />
          <div className="mx-auto max-w-5xl px-6 pb-16 lg:px-10">
            <ChapterFooter active={chapter} begun={begun} onSelect={select} />
          </div>
        </main>
      </div>
    </>
  );
}
