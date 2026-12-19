import fs from "fs";
import path from "path";
import { assembleSteps, releaseId, stepOutline } from "@/content/assemble";
import { modules } from "@/content/course";
import { findLesson, isUnlocked, lessons, nextLessonId } from "@/content/lessons";
import type { CatalogLesson, LessonManifest, LessonPayload, StepOutline } from "@/content/types";
import { hostedReadOnly } from "./hosted";
import { clearPass, hasPassed, passedIds, writePass } from "./progress";
import { runCheck, runInterview, runPrepare, runSteering } from "./python";
import {
  isStudentReadable,
  listFiles,
  readText,
  resolveRepoPath,
  solutionFile,
  studentDir,
  workDir,
  workFile,
} from "./paths";

function dayOutline(lesson: LessonManifest, passed: boolean): StepOutline[] {
  try {
    return stepOutline(lesson, passed);
  } catch {
    return [];
  }
}

export function catalog(): { modules: typeof modules; lessons: CatalogLesson[] } {
  const passed = passedIds();
  return {
    modules,
    lessons: lessons.map((lesson) => ({
      id: lesson.id,
      module: lesson.module,
      lesson: lesson.lesson,
      title: lesson.title,
      summary: lesson.summary,
      release: releaseId(lesson),
      passed: passed.has(lesson.id),
      locked: !isUnlocked(lesson.id, passed),
      steps: dayOutline(lesson, passed.has(lesson.id)),
    })),
  };
}

export function lessonPayload(id: string): LessonPayload | { error: string; status: number } {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  const passed = passedIds();
  const unlocked = isUnlocked(id, passed);
  return {
    id: lesson.id,
    module: lesson.module,
    lesson: lesson.lesson,
    title: lesson.title,
    summary: lesson.summary,
    release: releaseId(lesson),
    passed: passed.has(id),
    locked: !unlocked,
    steps: unlocked ? assembleSteps(lesson, passed.has(id)) : [],
    nextId: nextLessonId(id),
  };
}

export async function gradeLesson(id: string) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!isUnlocked(id, passedIds())) return { error: "Finish the previous day first.", status: 403 };
  const work = workDir(lesson.module, lesson.lesson);
  const results = [];
  for (const check of lesson.checks) {
    const result = await runCheck(check.which, work, check.release);
    results.push({
      which: check.which,
      release: check.release ?? "",
      code: result.code,
      output: result.output.trim(),
    });
  }
  const ok = results.every((result) => result.code === 0 && /passed/i.test(result.output));
  if (ok) writePass(id, results.map((result) => result.output));
  else clearPass(id);
  return { ok, results };
}

export async function askPersona(id: string, persona: string, question: string) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = findLesson(id);
  if (!lesson?.interview) return { error: "This day has no interview.", status: 400 };
  if (!isUnlocked(id, passedIds())) return { error: "Finish the previous day first.", status: 403 };
  const card = lesson.interview.personas.find((item) => item.id === persona);
  if (!card || !/^[a-z0-9-]+$/.test(persona)) return { error: "Unknown persona.", status: 400 };
  const asked = question.trim();
  if (!asked) return { error: "Write a question first.", status: 400 };
  const folder = path.join(workDir(lesson.module, lesson.lesson), "interviews");
  fs.mkdirSync(folder, { recursive: true });
  const script = path.join(folder, `${persona}.questions.txt`);
  const prior = fs.existsSync(script)
    ? fs.readFileSync(script, "utf8").split(/\r?\n/).filter((line) => line.trim())
    : [];
  if (prior.length >= 12) return { error: "Twelve questions is the budget for this person.", status: 400 };
  fs.writeFileSync(script, [...prior, asked].join("\n") + "\n", "utf8");
  const result = await runInterview(persona, script);
  return {
    ok: result.code === 0,
    output: result.output.trim(),
    asked: prior.length + 1,
    remaining: 12 - (prior.length + 1),
  };
}

export async function prepareLesson(id: string, index: number) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!isUnlocked(id, passedIds())) return { error: "Finish the previous day first.", status: 403 };
  const actions = lesson.prepare ?? [{ label: "Prepare the work folder", args: [] }];
  const action = actions[index];
  if (!action) return { error: "Unknown prepare action.", status: 400 };
  if (action.args.some((arg) => !/^[a-z0-9-]+$/.test(arg))) {
    return { error: "Unknown prepare action.", status: 400 };
  }
  const result = await runPrepare(studentDir(lesson.module, lesson.lesson), action.args);
  return { ok: result.code === 0, output: result.output.trim() };
}

export async function showSteering(id: string) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = findLesson(id);
  if (!lesson?.steering) return { error: "This day has no steering page.", status: 400 };
  if (!isUnlocked(id, passedIds())) return { error: "Finish the previous day first.", status: 403 };
  const result = await runSteering(lesson.steering.module);
  return { ok: result.code === 0, output: result.output.trim() };
}

export function readAllowed(rel: string): { text: string } | { error: string; status: number } {
  const abs = resolveRepoPath(rel);
  if (!abs || !isStudentReadable(abs)) return { error: "That file stays closed.", status: 403 };
  if (!fs.existsSync(abs)) return { error: "That file is not on disk yet.", status: 404 };
  try {
    return { text: readText(abs) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not read that file.", status: 400 };
  }
}

export function packetList(id: string): { files: string[] } | { error: string; status: number } {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  const packet = path.join(studentDir(lesson.module, lesson.lesson), "packet");
  return { files: listFiles(packet) };
}

export function workList(id: string): { files: string[] } | { error: string; status: number } {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!isUnlocked(id, passedIds())) return { error: "Finish the previous day first.", status: 403 };
  return { files: listFiles(workDir(lesson.module, lesson.lesson)) };
}

export function readWork(id: string, file: string): { text: string } | { error: string; status: number } {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!isUnlocked(id, passedIds())) return { error: "Finish the previous day first.", status: 403 };
  const abs = workFile(lesson.module, lesson.lesson, file);
  if (!abs) return { error: "That file stays closed.", status: 403 };
  if (!fs.existsSync(abs)) return { text: "" };
  try {
    return { text: readText(abs) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not read that file.", status: 400 };
  }
}

export function writeWork(id: string, file: string, content: string) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!isUnlocked(id, passedIds())) return { error: "Finish the previous day first.", status: 403 };
  if (typeof content !== "string" || content.length > 500_000) {
    return { error: "That file is too large to save here.", status: 400 };
  }
  const abs = workFile(lesson.module, lesson.lesson, file);
  if (!abs) return { error: "That file stays closed.", status: 403 };
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content, "utf8");
  return { ok: true };
}

export function solutionList(id: string): { files: string[] } | { error: string; status: number } {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!hasPassed(id)) return { error: "The solution opens after the checks pass.", status: 403 };
  const root = path.join(studentDir(lesson.module, lesson.lesson), "..", "Solution_Copy");
  return {
    files: listFiles(path.resolve(root)).filter((file) => file.endsWith(".md") && !file.startsWith("work/")),
  };
}

export function readSolution(
  id: string,
  file: string,
): { text: string } | { error: string; status: number } {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!hasPassed(id)) return { error: "The solution opens after the checks pass.", status: 403 };
  const abs = solutionFile(lesson.module, lesson.lesson, file);
  if (!abs || !fs.existsSync(abs)) return { error: "That file stays closed.", status: 403 };
  try {
    return { text: readText(abs) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not read that file.", status: 400 };
  }
}
