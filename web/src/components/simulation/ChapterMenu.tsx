"use client";

import { useEffect, useId, useRef, useState } from "react";
import { type ChapterId, type SimulationChapter } from "./chapters";

export function ChapterMenu({
  chapters,
  active,
  onSelect,
}: {
  chapters: SimulationChapter[];
  active: ChapterId;
  onSelect: (id: ChapterId) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const current = chapters.find((chapter) => chapter.id === active) ?? chapters[0];
  const index = chapters.findIndex((chapter) => chapter.id === active);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative lg:hidden">
      <button
        type="button"
        className="focus-ring flex min-h-9 max-w-full items-center gap-2 rounded-full bg-pine-mist py-1.5 pr-3 pl-3 text-left text-sm text-pine"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="font-semibold tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <span className="truncate font-semibold">{current.label}</span>
      </button>
      {open ? (
        <ul id={panelId} className="absolute top-[calc(100%+0.5rem)] left-0 z-30 w-[min(22rem,calc(100vw-3rem))] rounded-2xl border border-line bg-paper-raised p-2 shadow-quiet">
          {chapters.map((chapter, itemIndex) => {
            const selected = chapter.id === active;
            return (
              <li key={chapter.id}>
                <button
                  type="button"
                  aria-current={selected ? "page" : undefined}
                  className={`focus-ring flex min-h-11 w-full items-start gap-2 rounded-xl px-2 py-2 text-left ${selected ? "bg-pine-mist text-pine" : "hover:bg-paper-2"}`}
                  onClick={() => {
                    onSelect(chapter.id);
                    setOpen(false);
                  }}
                >
                  <span className="w-6 shrink-0 text-xs font-bold text-gold tabular-nums">{String(itemIndex + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{chapter.label}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-ink-soft">{chapter.line}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
