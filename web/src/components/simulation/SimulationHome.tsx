"use client";

import { useEffect, useState } from "react";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { PageIntro } from "@/components/read/PageIntro";
import { rehearsalChapterMoves } from "@/components/nav/rehearsal-nav";
import { ChapterFooter } from "./ChapterFooter";
import { isChapter, visibleChapters, type ChapterId } from "./chapters";
import { ExplainPane } from "./ExplainPane";
import { HowSimulationWorks } from "./HowSimulationWorks";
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
  const moves = rehearsalChapterMoves({
    chapters,
    active: current.id,
    continueHref,
    begun,
    onSelect: select,
  });

  return (
    <RehearsalFrame
      place="explain"
      pane={<ExplainPane chapters={chapters} active={current.id} onSelect={select} />}
      paneLabel="Contents"
      paneRailLabel="Manual"
      back={moves.back}
      forward={moves.forward}
    >
      <main className="min-w-0 pb-16">
        <div className="read-page">
          <PageIntro
            kicker={`Simulation manual · Chapter ${String(index + 1).padStart(2, "0")} of ${chapters.length}`}
            title={current.label}
            dek={current.line}
          />
        </div>
        {current.id === "overview" ? (
          <div className="read-page">
            <HowSimulationWorks showManualLink={false} />
          </div>
        ) : null}
        <SimulationRecord chapter={current.id} />
        <div className="read-page">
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
