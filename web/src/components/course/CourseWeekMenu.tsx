"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { StatusPill } from "@/components/ui/StatusPill";
import { coursePath } from "@/content/routes";
import { weekStandingLabel, type WeekPlace } from "./course-place";

export function CourseWeekMenu({ weeks, current }: { weeks: WeekPlace[]; current: WeekPlace }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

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
    <nav ref={rootRef} aria-label="Weeks" className="relative min-w-0">
      <button
        type="button"
        className="focus-ring flex max-w-full items-center gap-2 rounded-full bg-pine-mist py-1.5 pr-2.5 pl-3 text-left text-sm text-pine"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="shrink-0 font-semibold">Week {current.module.number}</span>
        <span className="hidden truncate sm:inline">{current.module.title}</span>
        <Chevron open={open} />
      </button>
      {open ? (
        <ul
          id={panelId}
          className="fixed inset-x-4 top-[calc(var(--course-bar)+0.5rem)] z-30 max-h-[calc(100dvh-var(--course-bar)-1.5rem)] overflow-y-auto rounded-2xl border border-line bg-paper-raised p-2 shadow-quiet sm:absolute sm:inset-x-auto sm:top-[calc(100%+0.5rem)] sm:left-0 sm:w-96"
        >
          {weeks.map((week) => (
            <li key={week.module.number}>
              <WeekLink week={week} current={week.module.number === current.module.number} onPick={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      ) : null}
    </nav>
  );
}

function WeekLink({ week, current, onPick }: { week: WeekPlace; current: boolean; onPick: () => void }) {
  return (
    <Link
      href={`${coursePath}#week-${week.module.number}`}
      aria-current={current ? "true" : undefined}
      onClick={onPick}
      className={`focus-ring block rounded-xl px-3 py-3 ${current ? "bg-pine-mist" : "hover:bg-paper-2"}`}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Week {week.module.number}</span>
        <StatusPill tone={pillTone(week.standing)}>{weekStandingLabel(week.standing)}</StatusPill>
      </span>
      <span className="serif mt-1 block text-lg leading-tight text-ink">{week.module.title}</span>
      <span className="mt-1 block text-sm leading-snug text-ink-soft">{week.module.arc}</span>
    </Link>
  );
}

function pillTone(standing: WeekPlace["standing"]): "gold" | "pine" | "lock" | "quiet" {
  if (standing === "here" || standing === "done") return "pine";
  if (standing === "ahead") return "lock";
  return "quiet";
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 shrink-0 ${open ? "rotate-180" : ""}`} aria-hidden>
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
