"use client";

import type { KeyboardEvent } from "react";
import { chapters, type ChapterId } from "./chapters";

export function SimulationTabs({
  active,
  onSelect,
}: {
  active: ChapterId;
  onSelect: (id: ChapterId) => void;
}) {
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = chapters.findIndex((chapter) => chapter.id === active);
    const next =
      event.key === "ArrowRight" ? chapters[(index + 1) % chapters.length] :
      event.key === "ArrowLeft" ? chapters[(index - 1 + chapters.length) % chapters.length] :
      null;
    if (!next) return;
    event.preventDefault();
    onSelect(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label="Chapters"
      onKeyDown={onKeyDown}
      className="flex min-w-0 overflow-x-auto"
    >
      {chapters.map((chapter, index) => {
        const selected = chapter.id === active;
        return (
          <button
            key={chapter.id}
            id={`tab-${chapter.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`panel-${chapter.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelect(chapter.id)}
            className={`focus-ring min-w-36 flex-1 border-b-[3px] px-3 py-3 text-center transition-colors ${
              selected
                ? "border-gold bg-paper-raised text-ink"
                : "border-transparent text-ink-soft hover:bg-paper hover:text-ink"
            }`}
          >
            <span className={`block text-[0.65rem] font-semibold tracking-[0.16em] ${selected ? "text-gold" : "text-ink-soft/70"}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mt-1 block text-sm font-semibold whitespace-nowrap">{chapter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
