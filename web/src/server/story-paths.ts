import fs from "fs";
import path from "path";
import { isHostedEnvironment } from "./hosted-flag";

function storyRoot(): string {
  const mirror = path.resolve(process.cwd(), "story-mirror");
  if (isHostedEnvironment() && fs.existsSync(mirror)) return mirror;
  const local = path.resolve(process.cwd(), "..", "Story");
  if (fs.existsSync(local)) return local;
  return mirror;
}

const root = storyRoot();

function inside(abs: string): boolean {
  const base = root.endsWith(path.sep) ? root : root + path.sep;
  return abs === root || abs.startsWith(base);
}

export function resolveStoryPath(rel: string): string | null {
  if (!rel || rel.includes("\0") || path.isAbsolute(rel)) return null;
  const normalized = path.normalize(rel).replace(/^([/\\])+/, "");
  if (normalized.startsWith("..") || path.isAbsolute(normalized)) return null;
  const abs = path.resolve(root, normalized);
  if (!inside(abs)) return null;
  const ext = path.extname(abs).toLowerCase();
  if (ext !== ".md" && ext !== ".json") return null;
  return abs;
}

export function readStoryFile(rel: string, limit = 400_000): string {
  const abs = resolveStoryPath(rel);
  if (!abs || !fs.existsSync(abs)) throw new Error("This story page is not in the book.");
  const stat = fs.statSync(abs);
  if (!stat.isFile()) throw new Error("Not a file.");
  if (stat.size > limit) throw new Error("This story page is too large to open here.");
  return fs.readFileSync(abs, "utf8").replace(/^\uFEFF/, "");
}

export function storyFileExists(rel: string): boolean {
  const abs = resolveStoryPath(rel);
  return Boolean(abs && fs.existsSync(abs) && fs.statSync(abs).isFile());
}

export function listStoryDir(rel: string): string[] {
  if (!rel || rel.includes("\0") || path.isAbsolute(rel)) return [];
  const normalized = path.normalize(rel).replace(/^([/\\])+/, "");
  if (normalized.startsWith("..")) return [];
  const abs = path.resolve(root, normalized);
  if (!inside(abs) || !fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) return [];
  return fs.readdirSync(abs);
}

export function storyHeading(text: string, fallback: string): string {
  const match = text.replace(/^\uFEFF/, "").match(/^#\s+(.+)$/m);
  return match?.[1]?.trim() || fallback;
}

export function storyBody(text: string): string {
  return text.replace(/^\uFEFF/, "").replace(/^#\s+.+\n+/, "");
}
