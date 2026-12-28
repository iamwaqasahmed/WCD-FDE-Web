import fs from "fs";
import path from "path";
import { isHostedEnvironment } from "./hosted-flag";

function topicRoot(): string {
  const mirror = path.resolve(process.cwd(), "topic-mirror");
  if (isHostedEnvironment() && fs.existsSync(mirror)) return mirror;
  const local = path.resolve(process.cwd(), "..", "Topics");
  if (fs.existsSync(local)) return local;
  return mirror;
}

const topicsRoot = topicRoot();

function inside(root: string, abs: string): boolean {
  const base = root.endsWith(path.sep) ? root : root + path.sep;
  return abs === root || abs.startsWith(base);
}

function resolveTopicPath(rel: string): string | null {
  if (!rel || rel.includes("\0") || path.isAbsolute(rel)) return null;
  const normalized = path.normalize(rel).replace(/^([/\\])+/, "");
  if (normalized.startsWith("..") || path.isAbsolute(normalized)) return null;
  const abs = path.resolve(topicsRoot, normalized);
  if (!inside(topicsRoot, abs)) return null;
  if (path.extname(abs).toLowerCase() !== ".md") return null;
  return abs;
}

export function readTopic(rel: string, limit = 400_000): string {
  const abs = resolveTopicPath(rel);
  if (!abs || !fs.existsSync(abs)) throw new Error("This topic page is not in the library.");
  const stat = fs.statSync(abs);
  if (!stat.isFile()) throw new Error("Not a file.");
  if (stat.size > limit) throw new Error("This topic page is too large to open here.");
  return fs.readFileSync(abs, "utf8");
}

export function topicHeading(text: string, fallback: string): string {
  const match = text.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim() || fallback;
}

export function topicBody(text: string): string {
  return text.replace(/^#\s+.+\n+/, "");
}
