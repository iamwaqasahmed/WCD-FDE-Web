import fs from "fs";
import path from "path";
import { isWorkPath, safeUserKey } from "./ids";
import { listWorkFiles, readWorkFile, replaceWorkFiles, writeWorkFile } from "./work-store";
import { isHostedEnvironment } from "./hosted-flag";
import { studentDir } from "./paths";

const dataRoot = path.join(process.cwd(), ".data", "users");

export function userLessonRoot(userId: string, module: number, lesson: number): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return path.join(dataRoot, safeUserKey(userId), `w${pad(module)}-d${pad(lesson)}`);
}

export function userWorkDir(userId: string, module: number, lesson: number): string {
  return path.join(userLessonRoot(userId, module, lesson), "work");
}

export function userStudentDir(userId: string, module: number, lesson: number): string {
  return userLessonRoot(userId, module, lesson);
}

function copyIfPresent(from: string, to: string) {
  if (!fs.existsSync(from)) return;
  fs.cpSync(from, to, { recursive: true });
}

export function ensureSandbox(userId: string, module: number, lesson: number): string {
  const root = userLessonRoot(userId, module, lesson);
  const source = studentDir(module, lesson);
  fs.mkdirSync(path.join(root, "work"), { recursive: true });
  const prepare = path.join(source, "prepare_work.py");
  if (fs.existsSync(prepare)) fs.copyFileSync(prepare, path.join(root, "prepare_work.py"));
  copyIfPresent(path.join(source, "packet"), path.join(root, "packet"));
  return root;
}

export async function materializeWork(userId: string, lessonId: string, module: number, lesson: number): Promise<string> {
  ensureSandbox(userId, module, lesson);
  const work = userWorkDir(userId, module, lesson);
  fs.rmSync(work, { recursive: true, force: true });
  fs.mkdirSync(work, { recursive: true });
  const files = await listWorkFiles(userId, lessonId);
  for (const file of files) {
    const content = await readWorkFile(userId, lessonId, file);
    if (content === null) continue;
    const abs = path.join(work, file);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, "utf8");
  }
  return work;
}

function walkFiles(root: string): string[] {
  if (!fs.existsSync(root)) return [];
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "__pycache__" || entry.name.startsWith(".")) continue;
      const abs = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(abs);
      else if (entry.isFile()) found.push(path.relative(root, abs).split(path.sep).join("/"));
    }
  };
  walk(root);
  return found;
}

export async function syncWorkFromDisk(userId: string, lessonId: string, module: number, lesson: number): Promise<void> {
  const work = userWorkDir(userId, module, lesson);
  const files = [];
  for (const rel of walkFiles(work)) {
    if (!isWorkPath(rel)) continue;
    const abs = path.join(work, rel);
    const stat = fs.statSync(abs);
    if (stat.size > 500_000) continue;
    files.push({ path: rel, content: fs.readFileSync(abs, "utf8") });
  }
  await replaceWorkFiles(userId, lessonId, files);
}

export async function saveWorkFile(
  userId: string,
  lessonId: string,
  module: number,
  lesson: number,
  file: string,
  content: string,
): Promise<void> {
  await writeWorkFile(userId, lessonId, file, content);
  if (isHostedEnvironment()) return;
  ensureSandbox(userId, module, lesson);
  const abs = path.join(userWorkDir(userId, module, lesson), file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf8");
}
