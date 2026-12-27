"use client";

import { type ChapterId, type SimulationChapter } from "./chapters";

export function ChapterRail({
  chapters,
  active,
  onSelect,
}: {
  chapters: SimulationChapter[];
  active: ChapterId;
  onSelect: (id: ChapterId) => void;
}) {
  return (
    <nav className="sticky top-[var(--course-bar)] hidden h-[calc(100dvh-var(--course-bar))] overflow-y-auto border-r border-line px-3 py-6 lg:block" aria-label="Simulation chapters">
      <p className="px-2 text-xs font-semibold tracking-[0.16em] text-gold uppercase">The simulation</p>
      <ol className="mt-4 grid gap-1">
        {chapters.map((chapter, index) => {
          const current = chapter.id === active;
          return (
            <li key={chapter.id}>
              <button
                type="button"
                aria-current={current ? "page" : undefined}
                onClick={() => onSelect(chapter.id)}
                className={`focus-ring flex min-h-11 w-full items-start gap-2 rounded-xl px-2 py-2 text-left ${
                  current ? "bg-pine-fill text-on-pine" : "text-ink hover:bg-paper-2"
                }`}
              >
                <span className={`mt-0.5 w-6 shrink-0 text-xs font-bold tabular-nums ${current ? "text-on-pine" : "text-ink-soft"}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{chapter.label}</span>
                  {current ? <span className="mt-0.5 block text-xs leading-snug text-on-pine-soft">{chapter.line}</span> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
