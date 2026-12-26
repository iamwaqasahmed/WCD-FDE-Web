import fs from "fs";
import path from "path";

function lectureRoot(): string {
  const mirror = path.resolve(process.cwd(), "lecture-mirror");
  if (process.env.VERCEL && fs.existsSync(mirror)) return mirror;
  const local = path.resolve(process.cwd(), "..", "Lecture Notes");
  if (fs.existsSync(local)) return local;
  return mirror;
}

const lectureNotesRoot = lectureRoot();

function inside(root: string, abs: string): boolean {
  const base = root.endsWith(path.sep) ? root : root + path.sep;
  return abs === root || abs.startsWith(base);
}

function resolveLecturePath(rel: string): string | null {
  if (!rel || rel.includes("\0") || path.isAbsolute(rel)) return null;
  const normalized = path.normalize(rel).replace(/^([/\\])+/, "");
  if (normalized.startsWith("..") || path.isAbsolute(normalized)) return null;
  const abs = path.resolve(lectureNotesRoot, normalized);
  if (!inside(lectureNotesRoot, abs)) return null;
  const parts = path.relative(lectureNotesRoot, abs).split(path.sep);
  if (parts[0] === "depth-plans") return null;
  if (path.extname(abs).toLowerCase() !== ".md") return null;
  return abs;
}

export function readLecture(rel: string, limit = 400_000): string {
  const abs = resolveLecturePath(rel);
  if (!abs || !fs.existsSync(abs)) throw new Error("This lecture page is not in the book.");
  const stat = fs.statSync(abs);
  if (!stat.isFile()) throw new Error("Not a file.");
  if (stat.size > limit) throw new Error("This lecture page is too large to open here.");
  return fs.readFileSync(abs, "utf8");
}

export function lectureHeading(text: string, fallback: string): string {
  const match = text.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim() || fallback;
}

export function lectureBody(text: string): string {
  return text.replace(/^#\s+.+\n+/, "");
}
