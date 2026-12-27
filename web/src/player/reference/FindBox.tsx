"use client";

import { useEffect, useState, type KeyboardEvent, type RefObject } from "react";

type HighlightRegistry = {
  set: (name: string, highlight: Highlight) => void;
  delete: (name: string) => void;
};

function registry(): HighlightRegistry | null {
  const css = CSS as unknown as { highlights?: HighlightRegistry };
  return css.highlights ?? null;
}

function matches(root: HTMLElement, query: string): Range[] {
  const ranges: Range[] = [];
  const needle = query.toLowerCase();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    const text = node.textContent ?? "";
    const lower = text.toLowerCase();
    let from = 0;
    while (from < lower.length) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      const range = document.createRange();
      range.setStart(node, at);
      range.setEnd(node, Math.min(at + query.length, text.length));
      ranges.push(range);
      from = at + query.length;
    }
    node = walker.nextNode();
  }
  return ranges;
}

function reveal(root: HTMLElement, range: Range) {
  const box = root.getBoundingClientRect();
  const mark = range.getBoundingClientRect();
  root.scrollBy({ top: mark.top - box.top - 72 });
}

export function FindBox({
  rootRef,
  seed,
  filePath,
  ready,
}: {
  rootRef: RefObject<HTMLElement | null>;
  seed: string;
  filePath: string;
  ready: boolean;
}) {
  const [query, setQuery] = useState(seed);
  const [count, setCount] = useState(0);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(Boolean(seed));

  useEffect(() => {
    setQuery(seed);
    setIndex(0);
    setOpen(Boolean(seed));
  }, [seed, filePath]);

  useEffect(() => () => registry()?.delete("ref-find"), []);

  useEffect(() => {
    const root = rootRef.current;
    const marks = registry();
    marks?.delete("ref-find");
    if (!root || !ready || !query.trim()) {
      setCount(0);
      return;
    }
    const found = matches(root, query.trim());
    setCount(found.length);
    if (!found.length) return;
    const current = found[index % found.length];
    if (marks && typeof Highlight !== "undefined") marks.set("ref-find", new Highlight(...found));
    reveal(root, current);
  }, [query, index, ready, filePath, rootRef]);

  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (query) setQuery("");
      else setOpen(false);
      return;
    }
    if (event.key !== "Enter" || !count) return;
    event.preventDefault();
    setIndex((value) => value + 1);
  }

  const place = count ? `${(index % count) + 1} of ${count}` : query.trim() && ready ? "None" : "";

  return (
    <div className="flex min-w-0 items-center gap-1">
      {open ? (
        <input
          aria-label="Find in this file"
          value={query}
          spellCheck={false}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onKey}
          className="focus-ring min-h-11 w-28 rounded-md border border-line bg-paper-raised px-2 py-1 text-sm text-ink sm:w-36"
        />
      ) : (
        <button type="button" className="focus-ring min-h-11 rounded-md px-2 py-1 text-sm text-ink-soft hover:text-ink" onClick={() => setOpen(true)}>
          Find
        </button>
      )}
      {place ? <span className="shrink-0 text-xs tabular-nums text-ink-soft">{place}</span> : null}
    </div>
  );
}
