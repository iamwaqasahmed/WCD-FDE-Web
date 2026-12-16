"use client";

import { useEffect, useRef, useState } from "react";
import type { ReadingItem } from "./reading-list";

export function ReadingSwitcher({
  label,
  items,
  current,
  onSelect,
}: {
  label: string;
  items: ReadingItem[];
  current: string;
  onSelect: (path: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [anchor, setAnchor] = useState({ top: 0, left: 0 });
  const boxRef = useRef<HTMLDivElement>(null);
  const at = items.findIndex((item) => item.path === current);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (items.length < 2) return null;
  const known = at >= 0;

  function placeMenu() {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    setAnchor({ top: rect.bottom + 6, left: Math.min(rect.left, window.innerWidth - 300) });
  }

  function go(path: string) {
    setOpen(false);
    onSelect(path);
  }

  return (
    <div ref={boxRef} className="relative flex items-center">
      <button
        type="button"
        className="focus-ring rounded-md px-1.5 py-1 text-lg leading-none text-ink disabled:opacity-30"
        aria-label="Previous file"
        disabled={!known || at === 0}
        onClick={() => go(items[at - 1].path)}
      >
        ‹
      </button>
      <button
        type="button"
        className="focus-ring rounded-md px-1.5 py-1 text-sm tabular-nums text-ink"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          placeMenu();
          setOpen((value) => !value);
        }}
      >
        {known ? `${at + 1} of ${items.length}` : "Files"}
      </button>
      <button
        type="button"
        className="focus-ring rounded-md px-1.5 py-1 text-lg leading-none text-ink disabled:opacity-30"
        aria-label="Next file"
        disabled={!known || at === items.length - 1}
        onClick={() => go(items[at + 1].path)}
      >
        ›
      </button>
      {open ? (
        <ol
          style={{ top: anchor.top, left: anchor.left }}
          className="fixed z-[60] max-h-80 w-72 overflow-y-auto rounded-xl border border-line bg-paper-raised p-1.5 shadow-quiet"
          aria-label={label}
          role="listbox"
        >
          <li className="px-2 py-1 text-xs text-ink-soft">{label}</li>
          {items.map((item, index) => {
            const selected = item.path === current;
            return (
              <li key={item.path}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => go(item.path)}
                  className={`focus-ring flex w-full min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm ${
                    selected ? "bg-pine-mist font-semibold text-pine" : "text-ink hover:bg-paper-2"
                  }`}
                >
                  <span className="w-5 shrink-0 tabular-nums text-ink-soft">{index + 1}</span>
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      ) : null}
    </div>
  );
}
