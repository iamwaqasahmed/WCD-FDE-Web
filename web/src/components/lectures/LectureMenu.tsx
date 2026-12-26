"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { lecturePath } from "@/content/lectures";
import type { LectureCard } from "@/server/lectures";

export function LectureMenu({ pages, active }: { pages: LectureCard[]; active: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const current = pages.find((page) => page.slug === active) ?? pages[0];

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

  if (!current) return null;

  return (
    <div ref={rootRef} className="relative lg:hidden">
      <button
        type="button"
        className="focus-ring flex min-h-9 max-w-full items-center gap-2 rounded-full bg-pine-mist py-1.5 pr-3 pl-3 text-left text-sm text-pine"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="truncate font-semibold">{current.kind === "day" ? current.line : current.title}</span>
      </button>
      {open ? (
        <ul
          id={panelId}
          className="absolute top-[calc(100%+0.5rem)] left-0 z-30 max-h-[70dvh] w-[min(22rem,calc(100vw-3rem))] overflow-y-auto rounded-2xl border border-line bg-paper-raised p-2 shadow-quiet"
        >
          {pages.map((page) => {
            const selected = page.slug === active;
            return (
              <li key={page.slug}>
                <Link
                  href={lecturePath(page.slug)}
                  aria-current={selected ? "page" : undefined}
                  className={`focus-ring flex min-h-11 w-full items-start gap-2 rounded-xl px-2 py-2 ${selected ? "bg-pine-mist text-pine" : "hover:bg-paper-2"}`}
                  onClick={() => setOpen(false)}
                >
                  <span>
                    <span className="block text-sm font-semibold text-ink">{page.kind === "day" ? page.line : page.title}</span>
                    {page.locked ? <span className="mt-0.5 block text-xs text-lock">Locked</span> : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
