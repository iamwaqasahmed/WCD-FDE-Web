"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Step } from "@/content/types";
import { LockMark } from "@/components/ui/marks";
import { kindLabel } from "./step-meta";

export function StepMenu({
  steps,
  activeId,
  canOpen,
  onChoose,
}: {
  steps: Step[];
  activeId: string | null;
  canOpen: (step: Step, index: number) => boolean;
  onChoose: (step: Step) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const active = steps.find((step) => step.id === activeId) ?? steps[0];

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

  if (!active) return null;

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        className="focus-ring-light inline-flex min-h-9 items-center rounded-full bg-white/10 px-3 text-sm font-semibold text-on-pine"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        {kindLabel(active.kind)}
      </button>
      {open ? (
        <ul
          id={listId}
          className="absolute right-0 z-40 mt-2 max-h-[min(24rem,70dvh)] w-64 overflow-y-auto rounded-2xl border border-line bg-paper-raised p-1.5 text-ink shadow-quiet"
        >
          {steps.map((step, index) => {
            const allowed = canOpen(step, index);
            const current = step.id === active.id;
            return (
              <li key={step.id}>
                <button
                  type="button"
                  disabled={!allowed}
                  aria-current={current ? "step" : undefined}
                  className={`focus-ring flex min-h-9 w-full items-center gap-2 rounded-xl px-2.5 text-left text-sm ${
                    current ? "bg-pine text-on-pine" : allowed ? "hover:bg-paper-2" : "text-lock"
                  }`}
                  onClick={() => {
                    if (!allowed) return;
                    onChoose(step);
                    setOpen(false);
                  }}
                >
                  <span className="w-5 shrink-0 text-xs font-bold tabular-nums">{index + 1}</span>
                  <span className="min-w-0 flex-1 truncate">{step.title || kindLabel(step.kind)}</span>
                  {allowed ? null : <LockMark className="size-3.5 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
