"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { fileName, kindLabel } from "./kinds";
import { searchTerm, type ReadingItem } from "./reading-list";
import { useReference } from "./context";
import { FileView } from "./FileView";
import { FindBox } from "./FindBox";
import { ReadingSwitcher } from "./ReadingSwitcher";
import { PaneSplit } from "./PaneSplit";
import { useCover } from "./use-cover";
import { usePaneSplit } from "./use-split";

function focusable(node: HTMLElement | null): HTMLElement[] {
  if (!node) return [];
  return [...node.querySelectorAll<HTMLElement>("button, input, textarea, select, [href], [tabindex]:not([tabindex='-1'])")].filter(
    (item) => !item.hasAttribute("disabled"),
  );
}

function runningHead(file: ReadingItem): string {
  const name = fileName(file.path).replace(/\.mdx?$/i, "");
  if (!file.label || file.label.includes("/") || file.label.length > 42) return name;
  return file.label;
}

export function ReferencePane({ docked, width }: { docked: boolean; width: number | null }) {
  const { model, close, back, select, adoptIndex } = useReference();
  const frame = model.stack[model.stack.length - 1];
  const previous = model.stack.length > 1 ? model.stack[model.stack.length - 2] : null;
  const panelRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [fileReady, setFileReady] = useState(false);
  const cover = useCover();
  const markReady = useCallback((ready: boolean) => setFileReady(ready), []);
  const hops = model.stack.length;

  useEffect(() => {
    if (!model.open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      if (hops > 1) back();
      else close();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [model.open, hops, back, close]);

  useEffect(() => {
    if (!model.open || !cover) return;
    const panel = panelRef.current;
    focusable(panel)[0]?.focus();
    function onTab(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const items = focusable(panel);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onTab);
    return () => document.removeEventListener("keydown", onTab);
  }, [model.open, cover]);

  if (!model.open || !frame) return null;
  const file = frame.file;
  const chapter = model.chapterTitle || "the chapter";
  const head = runningHead(file);

  return (
    <aside
      ref={panelRef}
      id="reference-pane"
      style={docked && width ? { width } : undefined}
      className={
        docked
          ? `reference-pane flex min-h-0 shrink-0 flex-col overflow-hidden border-l border-line bg-paper-raised ${width ? "" : "w-[min(40rem,42vw)]"}`
          : "reference-pane fixed inset-0 z-50 flex min-h-0 flex-col overflow-hidden bg-paper-raised"
      }
      role={cover ? "dialog" : "complementary"}
      aria-modal={cover ? true : undefined}
      aria-label={head}
    >
      <header className="shrink-0 border-b border-line bg-paper-raised/95">
        <div className="flex items-center gap-2 px-3 py-2 lg:hidden">
          <button type="button" className="focus-ring min-h-11 rounded-md px-1 text-sm font-semibold text-pine" onClick={previous ? back : close}>
            ← {previous ? runningHead(previous.file) : chapter}
          </button>
        </div>
        <div className="flex min-w-0 items-center gap-1 px-2 py-1.5 sm:px-3">
          {previous ? (
            <button type="button" className="focus-ring hidden min-h-11 shrink-0 rounded-full px-3 text-sm font-semibold text-pine lg:inline" onClick={back}>
              Back
            </button>
          ) : null}
          <ReadingSwitcher label={frame.listLabel} items={frame.list} current={file.path} onSelect={select} />
          <p className="min-w-0 flex-1 truncate text-sm">
            <span className="font-medium text-ink">{head}</span>
            <span className="ml-2 hidden text-ink-soft sm:inline">· {kindLabel(file.kind, file.path, model.chapterPath)}</span>
          </p>
          <FindBox rootRef={bodyRef} seed={searchTerm(file.cue)} filePath={file.path} ready={fileReady} />
          <button type="button" className="focus-ring hidden min-h-11 shrink-0 rounded-full px-3 text-sm font-semibold text-ink-soft hover:text-ink lg:inline" onClick={close}>
            Close
          </button>
        </div>
      </header>
      <FileView
        file={file}
        chapterPath={model.chapterPath}
        expandIndex={frame.expandIndex}
        onIndex={adoptIndex}
        onReady={markReady}
        bodyRef={bodyRef}
      />
    </aside>
  );
}

export function ReferenceSlot({
  children,
  outlined,
  wide,
}: {
  children: ReactNode;
  outlined: boolean;
  wide: boolean;
}) {
  const { model } = useReference();
  const cover = useCover();
  const docked = model.open && !cover;
  const split = usePaneSplit(docked, outlined, wide);
  const columns = outlined ? "lg:grid-cols-[16rem_minmax(0,1fr)]" : "";
  return (
    <div ref={split.ref} className="flex min-h-0 flex-1 overflow-hidden">
      <div className={`grid min-h-0 min-w-0 flex-1 overflow-hidden ${columns}`}>{children}</div>
      {docked ? (
        <PaneSplit
          width={split.width}
          min={split.min}
          max={split.max}
          total={split.total}
          onMove={split.move}
          onCommit={split.commit}
          onReset={split.reset}
          onNudge={split.nudge}
        />
      ) : null}
      {model.open ? <ReferencePane docked={docked} width={split.width} /> : null}
    </div>
  );
}
