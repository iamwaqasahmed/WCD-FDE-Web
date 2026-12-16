import { resolveHref } from "../chapter";
import { classifyFile, fileName, type FileKind } from "./kinds";

export type ReadingItem = {
  path: string;
  label: string;
  kind: FileKind;
  cue: string;
};

const LINK = /\[([^\]]+)\]\((<[^>]+>|[^)\s]+)\)/g;
const LISTED = new Set<FileKind>(["source", "worksheet", "lookup", "index"]);

function unwrap(raw: string): string {
  const body = raw.startsWith("<") && raw.endsWith(">") ? raw.slice(1, -1) : raw;
  try {
    return decodeURI(body);
  } catch {
    return body;
  }
}

function mentions(line: string, href: string): boolean {
  if (!href) return false;
  if (line.includes(href)) return true;
  try {
    const encoded = encodeURI(href);
    if (encoded !== href && line.includes(encoded)) return true;
    const decoded = decodeURI(href);
    if (decoded !== href && line.includes(decoded)) return true;
  } catch {
    return false;
  }
  return false;
}

export function linkMotion(markdown: string, href: string, label: string): "next" | "next-day" | null {
  const marker = `[${label.trim()}]`;
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.includes(marker) || !mentions(line, href)) continue;
    const trimmed = line.trim();
    if (/^Open \[Week /i.test(trimmed) && /README\.md/i.test(trimmed)) return "next-day";
    if (/^Next:/i.test(trimmed)) return "next";
  }
  return null;
}

function stripLine(line: string): string {
  return line
    .replace(/\[([^\]]+)\]\((?:<[^>]+>|[^)]+)\)/g, "$1")
    .replace(/^\d+\.\s*/, "")
    .replace(/^[-*]\s*/, "")
    .trim();
}

function clip(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= 220) return clean;
  return `${clean.slice(0, 217).trimEnd()}…`;
}

export function cueFor(markdown: string, href: string): string {
  const lines = markdown.split(/\r?\n/);
  let index = lines.findIndex((line) => mentions(line, `](${href})`) || mentions(line, `](<${href}>)`));
  if (index < 0) {
    const name = href.split("/").pop() ?? href;
    index = lines.findIndex((line) => mentions(line, name));
  }
  if (index < 0) return "";
  const same = stripLine(lines[index]);
  if (lines[index].trim().startsWith("|")) return clip(same);
  if (/search|you are done|write /i.test(same) && same.length > 24) return clip(same);
  const bits: string[] = [];
  for (let i = index + 1; i < lines.length; i += 1) {
    const line = lines[i].trim();
    if (!line) {
      if (bits.length) break;
      continue;
    }
    if (line.startsWith("#") || line.startsWith("|") || /^[-*]\s/.test(line) || /^\d+\.\s/.test(line) || /^Next:/i.test(line)) break;
    bits.push(stripLine(line));
    if (bits.join(" ").length > 220) break;
  }
  if (bits.length) return clip(bits.join(" "));
  return same.length > 24 ? clip(same) : "";
}

export function searchTerm(cue: string): string {
  return /`([^`]+)`/.exec(cue)?.[1]?.trim() ?? "";
}

export function readingList(
  markdown: string,
  from: string,
  chapterPath: string | null,
  includeChapters = false,
): ReadingItem[] {
  const items: ReadingItem[] = [];
  const seen = new Set<string>();
  for (const match of markdown.matchAll(LINK)) {
    const raw = match[2];
    const label = match[1].trim();
    const href = unwrap(raw);
    if (linkMotion(markdown, href, label) || linkMotion(markdown, raw, label)) continue;
    const path = resolveHref(from, href);
    if (!path || seen.has(path) || path.includes("/credentials/")) continue;
    const kind = classifyFile(path, chapterPath);
    if (!includeChapters && !LISTED.has(kind)) continue;
    if (includeChapters && kind === "chapter" && path === chapterPath) continue;
    seen.add(path);
    items.push({
      path,
      label: label || fileName(path),
      kind,
      cue: cueFor(markdown, href),
    });
  }
  return items;
}
