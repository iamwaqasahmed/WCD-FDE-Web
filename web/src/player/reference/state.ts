import { fileName } from "./kinds";
import { readingList, type ReadingItem } from "./reading-list";

export type PaneFrame = {
  file: ReadingItem;
  list: ReadingItem[];
  listLabel: string;
  expandIndex: boolean;
};

export type ReferenceModel = {
  open: boolean;
  stack: PaneFrame[];
  citation: string | null;
  chapterPath: string | null;
  chapterTitle: string;
  chapterText: string;
  seenIndexes: string[];
};

export const emptyReference: ReferenceModel = {
  open: false,
  stack: [],
  citation: null,
  chapterPath: null,
  chapterTitle: "",
  chapterText: "",
  seenIndexes: [],
};

export type ChapterSource = {
  path: string;
  title: string;
  text: string;
};

export function withChapter(state: ReferenceModel, chapter: ChapterSource | null): ReferenceModel {
  if (!chapter) return { ...state, chapterPath: null, chapterTitle: "", chapterText: "" };
  return { ...state, chapterPath: chapter.path, chapterTitle: chapter.title, chapterText: chapter.text };
}

export function closeReference(state: ReferenceModel): ReferenceModel {
  return { ...state, open: false, stack: [], citation: state.citation };
}

function frame(file: ReadingItem, list: ReadingItem[], listLabel: string): PaneFrame {
  return { file, list, listLabel, expandIndex: file.kind === "index" };
}

export function openRoot(state: ReferenceModel, item: ReadingItem, markdown: string, from: string): ReferenceModel {
  const chapterPath = state.chapterPath ?? from;
  if (item.path === state.chapterPath) return { ...closeReference(state), citation: item.path };
  const listed = markdown ? readingList(markdown, from, chapterPath) : [];
  const list = listed.some((entry) => entry.path === item.path) ? listed : [item, ...listed];
  return {
    ...state,
    open: true,
    citation: item.path,
    seenIndexes: [],
    stack: [frame(item, list, state.chapterTitle || "In this chapter")],
  };
}

export function openHop(state: ReferenceModel, item: ReadingItem): ReferenceModel {
  if (!state.stack.length) return { ...state, open: true, citation: item.path, stack: [frame(item, [item], "Opened")] };
  if (item.path === state.chapterPath) return { ...closeReference(state), citation: item.path };
  const top = state.stack[state.stack.length - 1];
  const next = frame(item, top.list, top.listLabel);
  const stack = state.stack.length >= 2 ? [state.stack[0], next] : [...state.stack, next];
  return { ...state, open: true, stack };
}

export function selectListed(state: ReferenceModel, path: string): ReferenceModel {
  if (path === state.chapterPath) return { ...closeReference(state), citation: path };
  const top = state.stack[state.stack.length - 1];
  if (!top) return state;
  const item = top.list.find((entry) => entry.path === path);
  if (!item) return state;
  return {
    ...state,
    open: true,
    citation: path,
    seenIndexes: [],
    stack: [frame(item, top.list, top.listLabel)],
  };
}

export function adoptIndex(state: ReferenceModel, indexPath: string, items: ReadingItem[]): ReferenceModel {
  const top = state.stack[state.stack.length - 1];
  if (!top || top.file.path !== indexPath || !top.expandIndex) return state;
  const seen = state.seenIndexes.includes(indexPath) ? state.seenIndexes : [...state.seenIndexes, indexPath];
  const children = items.filter((item) => item.path !== indexPath);
  const first = children.find((item) => item.kind === "source" || item.kind === "worksheet" || item.kind === "lookup") ?? children[0];
  if (!first || seen.includes(first.path)) {
    const stack = state.stack.slice();
    stack[stack.length - 1] = { ...top, expandIndex: false };
    return { ...state, seenIndexes: seen, stack };
  }
  const stack = state.stack.slice(0, -1);
  stack.push(frame(first, children, top.file.label || fileName(indexPath)));
  return { ...state, seenIndexes: seen, stack };
}
