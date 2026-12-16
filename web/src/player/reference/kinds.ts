export type FileKind = "source" | "worksheet" | "lookup" | "chapter" | "index";

const NUMBERED = /^(Week \d\d)\/(Day \d\d)\/Student_Copy\/\d\d-[^/]+\.md$/;

export function fileName(path: string): string {
  const name = path.split("/").pop() || path;
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
}

export function isMarkdown(path: string): boolean {
  return /\.(md|mdx)$/i.test(path);
}

export function lessonIdFromPath(path: string): string | null {
  const match = /^Week (\d+)\/Day (\d+)\//.exec(path);
  if (!match) return null;
  return `w${match[1].padStart(2, "0")}-d${match[2].padStart(2, "0")}`;
}

export function dayKey(path: string): string {
  return path.split("/").slice(0, 2).join("/");
}

export function sameDay(path: string, chapterPath: string | null): boolean {
  if (!chapterPath) return false;
  const day = dayKey(path);
  return day === dayKey(chapterPath) && /^Week \d\d\/Day \d\d$/.test(day);
}

export function classifyFile(path: string, chapterPath: string | null): FileKind {
  if (path.includes("/packet/") && fileName(path) === "README.md") return "index";
  if (path.includes("/notes/") && isMarkdown(path)) return "worksheet";
  if (path.startsWith("learning/") || path.startsWith("case/")) return "lookup";
  if (NUMBERED.test(path) && sameDay(path, chapterPath)) return "chapter";
  return "source";
}

export function kindLabel(kind: FileKind, path: string, chapterPath: string | null): string {
  if (kind === "worksheet") return "Worksheet";
  if (kind === "lookup") return "Lookup";
  if (kind === "index") return "File list";
  if (kind !== "chapter") return "Source";
  const here = chapterPath?.match(/\/(\d\d)-[^/]+\.md$/)?.[1];
  const there = path.match(/\/(\d\d)-[^/]+\.md$/)?.[1];
  if (here && there && there < here) return "Earlier today";
  if (here && there && there > here) return "Later today";
  return "This day";
}
