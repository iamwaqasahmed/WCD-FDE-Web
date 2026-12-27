"use client";

import { useEffect, useState } from "react";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { ChapterFooter } from "./ChapterFooter";
import { ExplainPane } from "./ExplainPane";
import { isChapter, visibleChapters, type ChapterId } from "./chapters";
import { RehearsalFrame } from "./RehearsalFrame";
import { SimulationRecord } from "./SimulationRecord";

export function SimulationHome({ instructor }: { instructor: boolean }) {
  const { begun, continueId } = useCourseCatalog();
  const chapters = visibleChapters(instructor);
  const [chapter, setChapter] = useState<ChapterId>("overview");
  const continueHref = continueId ? `/lessons/${continueId}` : "/lessons/w01-d01";

  useEffect(() => {
    function readHash() {
      const id = window.location.hash.replace("#", "");
      const open = visibleChapters(instructor);
      if (isChapter(id) && open.some((item) => item.id === id)) {
        setChapter(id);
        return;
      }
      setChapter("overview");
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, [instructor]);

  function select(id: ChapterId) {
    setChapter(id);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0 });
  }

  const current = chapters.find((item) => item.id === chapter) ?? chapters[0];
  const index = chapters.findIndex((item) => item.id === current.id);

  return (
    <RehearsalFrame
      place="explain"
      pane={<ExplainPane chapters={chapters} active={current.id} onSelect={select} />}
      paneLabel="How it works"
      paneRailLabel="Guide"
    >
      <main className="min-w-0">
        <header className="mx-auto max-w-5xl px-6 pt-10 lg:px-10">
          <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">
            Chapter {String(index + 1).padStart(2, "0")} of {chapters.length}
          </p>
          <h1 className="serif mt-2 text-4xl leading-tight text-ink">{current.label}</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{current.line}</p>
        </header>
        <SimulationRecord chapter={current.id} onOpen={select} />
        <div className="mx-auto max-w-5xl px-6 pb-16 lg:px-10">
          <ChapterFooter
            chapters={chapters}
            active={current.id}
            begun={begun}
            continueHref={continueHref}
            onSelect={select}
          />
        </div>
      </main>
    </RehearsalFrame>
  );
}
