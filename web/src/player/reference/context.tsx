"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { classifyFile, fileName, lessonIdFromPath } from "./kinds";
import { cueFor, linkMotion, type ReadingItem } from "./reading-list";
import {
  adoptIndex,
  closeReference,
  emptyReference,
  openHop,
  openRoot,
  selectListed,
  withChapter,
  type ChapterSource,
  type ReferenceModel,
} from "./state";

export type OpenSource = {
  href: string;
  markdown: string;
  from: string;
  origin: "chapter" | "pane";
  label: string;
};

type ReferenceApi = {
  model: ReferenceModel;
  openPath: (path: string, source?: OpenSource) => void;
  close: () => void;
  back: () => void;
  select: (path: string) => void;
  adoptIndex: (indexPath: string, items: ReadingItem[]) => void;
  setChapter: (chapter: ChapterSource | null) => void;
};

const ReferenceContext = createContext<ReferenceApi | null>(null);

function itemFrom(path: string, source: OpenSource | undefined, chapterPath: string | null): ReadingItem {
  return {
    path,
    label: source?.label.trim() || fileName(path),
    kind: classifyFile(path, chapterPath),
    cue: source ? cueFor(source.markdown, source.href) : "",
  };
}

export function ReferenceProvider({
  lessonId,
  stepId,
  onContinue,
  children,
}: {
  lessonId: string;
  stepId: string | null;
  onContinue: () => void;
  children: ReactNode;
}) {
  const router = useRouter();
  const continueRef = useRef(onContinue);
  continueRef.current = onContinue;
  const [model, setModel] = useState<ReferenceModel>(emptyReference);

  useEffect(() => {
    setModel(emptyReference);
  }, [lessonId, stepId]);

  const openPath = useCallback((path: string, source?: OpenSource) => {
    if (!path) return;
    const motion = source && source.origin !== "pane" ? linkMotion(source.markdown, source.href, source.label) : null;
    if (motion === "next") {
      setModel((current) => closeReference(current));
      continueRef.current();
      return;
    }
    if (motion === "next-day") {
      const id = lessonIdFromPath(path);
      if (id) router.push(`/lessons/${id}`);
      return;
    }
    setModel((current) => {
      const known = current.chapterPath || source?.origin === "pane" || !source
        ? current
        : { ...current, chapterPath: source.from, chapterText: source.markdown };
      const item = itemFrom(path, source, known.chapterPath);
      if (source?.origin === "pane" && known.open) return openHop(known, item);
      const markdown = source?.markdown ?? known.chapterText;
      const from = source?.from ?? known.chapterPath ?? path;
      return openRoot(known, item, markdown, from);
    });
  }, [router]);

  const close = useCallback(() => setModel((current) => closeReference(current)), []);
  const back = useCallback(() => setModel((current) => (
    current.stack.length > 1 ? { ...current, stack: current.stack.slice(0, -1) } : closeReference(current)
  )), []);
  const select = useCallback((path: string) => setModel((current) => selectListed(current, path)), []);
  const takeIndex = useCallback((indexPath: string, items: ReadingItem[]) => {
    setModel((current) => adoptIndex(current, indexPath, items));
  }, []);
  const setChapter = useCallback((chapter: ChapterSource | null) => {
    setModel((current) => withChapter(current, chapter));
  }, []);

  const api = useMemo<ReferenceApi>(() => ({
    model,
    openPath,
    close,
    back,
    select,
    adoptIndex: takeIndex,
    setChapter,
  }), [model, openPath, close, back, select, takeIndex, setChapter]);

  return <ReferenceContext.Provider value={api}>{children}</ReferenceContext.Provider>;
}

export function useReference(): ReferenceApi {
  const api = useContext(ReferenceContext);
  if (!api) throw new Error("Reference pane is only available inside a lesson.");
  return api;
}

export function useOpenFile() {
  const api = useContext(ReferenceContext);
  return (path: string, source?: OpenSource) => api?.openPath(path, source);
}

const noopChapter = (_chapter: ChapterSource | null) => {};

export function useCitation(): string | null {
  return useContext(ReferenceContext)?.model.citation ?? null;
}

export function useSetChapter() {
  return useContext(ReferenceContext)?.setChapter ?? noopChapter;
}
