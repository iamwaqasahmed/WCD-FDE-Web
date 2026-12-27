"use client";

import { useEffect, type ReactNode } from "react";

export function NavPane({
  label,
  railLabel,
  open,
  fill,
  onClose,
  onExpand,
  children,
}: {
  label: string;
  railLabel?: string;
  open: boolean;
  fill?: boolean;
  onClose: () => void;
  onExpand: () => void;
  children: ReactNode;
}) {
  const height = fill ? "h-full" : "sticky top-[var(--chrome)] h-[calc(100dvh-var(--chrome))]";

  return (
    <>
      <aside
        className={`nav-pane-rail hidden ${open ? "" : "lg:flex"} ${height} w-12 flex-col items-center py-3`}
        aria-label={label}
        aria-hidden={open}
      >
        <button
          type="button"
          className="focus-ring flex min-h-11 w-10 flex-col items-center justify-center rounded-lg px-0.5 text-xs font-semibold text-ink hover:bg-paper-raised"
          aria-label={`Open ${label}`}
          onClick={onExpand}
        >
          Open
        </button>
        <p className="mt-3 origin-center rotate-180 text-[0.68rem] font-semibold tracking-[0.16em] text-ink-soft uppercase [writing-mode:vertical-rl]">
          {railLabel ?? label}
        </p>
      </aside>
      <aside
        className={`nav-pane nav-pane-dock hidden min-h-0 lg:flex ${height} w-[18rem] flex-col`}
        aria-label={label}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
          <p className="truncate text-xs font-semibold tracking-[0.14em] text-gold uppercase">{label}</p>
          <button
            type="button"
            className="focus-ring flex size-11 items-center justify-center rounded-lg text-ink-soft hover:bg-paper-2 hover:text-ink"
            aria-label={`Close ${label}`}
            onClick={onClose}
          >
            <Chevron dir="left" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2 py-3">{children}</div>
      </aside>
    </>
  );
}

export function NavSheet({
  label,
  onClose,
  children,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <button type="button" className="fade-in absolute inset-0 bg-ink/45" aria-label={`Close ${label}`} onClick={onClose} />
      <aside
        className="nav-pane sheet-in absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-2xl shadow-quiet"
        role="dialog"
        aria-modal="true"
        aria-label={label}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <p className="font-semibold text-ink">{label}</p>
          <button type="button" className="focus-ring min-h-11 rounded-full px-3 text-sm font-semibold text-pine" onClick={onClose}>
            Close
          </button>
        </div>
        <div
          className="min-h-0 flex-1 overflow-y-auto px-2 py-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
          onClick={(event) => {
            const target = event.target as HTMLElement;
            if (target.closest("a, button")) onClose();
          }}
        >
          {children}
        </div>
      </aside>
    </div>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
      <path
        d={dir === "left" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
