import fs from "fs";
import path from "path";
import { isHostedEnvironment } from "./hosted-flag";

function courseRoot(): string {
  const mirror = path.resolve(process.cwd(), "course-mirror");
  if (isHostedEnvironment() && fs.existsSync(mirror)) return mirror;
  const local = path.resolve(process.cwd(), "..", "Version 02");
  if (fs.existsSync(local)) return local;
  return mirror;
}

export const repoRoot = courseRoot();

export function lessonFolder(module: number, lesson: number): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return path.join(repoRoot, `Week ${pad(module)}`, `Day ${pad(lesson)}`);
}

export function studentDir(module: number, lesson: number): string {
  return path.join(lessonFolder(module, lesson), "Student_Copy");
}

export function workDir(module: number, lesson: number): string {
  return path.join(studentDir(module, lesson), "work");
}

function inside(root: string, abs: string): boolean {
  const base = root.endsWith(path.sep) ? root : root + path.sep;
  return abs === root || abs.startsWith(base);
}

export function resolveRepoPath(rel: string): string | null {
  if (!rel || rel.includes("\0")) return null;
  if (path.isAbsolute(rel)) return null;
  const normalized = path.normalize(rel).replace(/^([/\\])+/, "");
  if (normalized.startsWith("..") || path.isAbsolute(normalized)) return null;
  const abs = path.resolve(repoRoot, normalized);
  if (!inside(repoRoot, abs)) return null;
  return abs;
}

function partsOf(abs: string): string[] {
  return path.relative(repoRoot, abs).split(path.sep);
}

export function isClosedPath(abs: string): boolean {
  const parts = partsOf(abs);
  const lowered = parts.map((part) => part.toLowerCase());
  if (lowered.some((part) => part === "course_design" || part === "instructional")) return true;
  if (lowered[0] === "problem_simulation") return true;
  if (lowered[0] === "web" || lowered[0] === "idea" || lowered[0] === "enterprise_simulation") return true;
  if (lowered.some((part) => part === "solution_copy")) return true;
  return false;
}

export function isStudentReadable(abs: string): boolean {
  if (isClosedPath(abs)) return false;
  const parts = partsOf(abs);
  const lowered = parts.map((part) => part.toLowerCase());
  if (lowered[0] === "case" || lowered[0] === "learning") return true;
  if (lowered[0] === "data" && /^rel-w\d+d\d+$/.test(lowered[1] ?? "")) return true;
  if (/^week \d\d$/.test(lowered[0] ?? "") && /^day \d\d$/.test(lowered[1] ?? "")) {
    return lowered[2] === "student_copy" || lowered[2] === "readme.md" || parts.length === 2;
  }
  return false;
}

export function solutionFile(module: number, lesson: number, relFile: string): string | null {
  if (!relFile || relFile.includes("\0") || path.isAbsolute(relFile)) return null;
  const normalized = path.normalize(relFile).replace(/^([/\\])+/, "");
  if (normalized.startsWith("..")) return null;
  const root = path.join(lessonFolder(module, lesson), "Solution_Copy");
  const abs = path.resolve(root, normalized);
  if (!inside(root, abs)) return null;
  if (partsOf(abs).includes("work")) return null;
  if (path.extname(abs).toLowerCase() !== ".md") return null;
  return abs;
}

export function workFile(module: number, lesson: number, relFile: string): string | null {
  if (!relFile || relFile.includes("\0") || path.isAbsolute(relFile)) return null;
  const normalized = path.normalize(relFile).replace(/^([/\\])+/, "");
  if (normalized.startsWith("..") || normalized.split(/[/\\]/).includes("..")) return null;
  const root = workDir(module, lesson);
  const abs = path.resolve(root, normalized);
  if (!inside(root, abs)) return null;
  return abs;
}

export function readText(abs: string, limit = 400_000): string {
  const stat = fs.statSync(abs);
  if (!stat.isFile()) throw new Error("Not a file.");
  if (stat.size > limit) throw new Error("This file is too large to open here.");
  return fs.readFileSync(abs, "utf8");
}

export function listFiles(root: string, limit = 200): string[] {
  if (!fs.existsSync(root)) return [];
  const found: string[] = [];
  const walk = (dir: string) => {
    if (found.length >= limit) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "__pycache__" || entry.name.startsWith(".")) continue;
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (entry.isFile()) found.push(path.relative(root, abs).split(path.sep).join("/"));
    }
  };
  walk(root);
  return found.sort();
}
