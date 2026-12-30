import fs from "fs";
import path from "path";
import { assembleSteps, releaseId, stepOutline } from "@/content/assemble";
import { modules } from "@/content/course";
import { findLesson, isUnlocked, lessons, nextLessonId } from "@/content/lessons";
import type { CatalogLesson, LessonManifest, LessonPayload, StepOutline } from "@/content/types";
import { assessmentCheckEnv, ensureAssessmentRelease } from "./assessment";
import { checkPassed } from "./check-pass";
import { isHeldOutCheck } from "./held-out";
import { hostedReadOnly } from "./hosted";
import { lessonIdFromAbs } from "./lesson-path";
import { studentCourseText } from "./instructor-copy";
import { isWorkPath } from "./ids";
import { clearPass, hasPassed, passedIds, writePass } from "./pass-store";
import { runCheck, runInterview, runPrepare, runSteering } from "./python";
import {
  isStudentReadable,
  listFiles,
  readText,
  resolveRepoPath,
  solutionFile,
  studentDir,
} from "./paths";
import { materializeWork, saveWorkFile, syncWorkFromDisk, userStudentDir, userWorkDir } from "./sandbox";
import { listWorkFiles, readWorkFile } from "./work-store";

function dayOutline(lesson: LessonManifest, passed: boolean): StepOutline[] {
  try {
    return stepOutline(lesson, passed);
  } catch {
    return [];
  }
}

export async function catalog(userId: string | null): Promise<{ modules: typeof modules; lessons: CatalogLesson[] }> {
  const passed = userId ? await passedIds(userId) : new Set<string>();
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

export async function lessonPayload(
  id: string,
  userId: string,
): Promise<LessonPayload | { error: string; status: number }> {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  const passed = await passedIds(userId);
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

async function unlockedLesson(userId: string, id: string) {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 } as const;
  if (!isUnlocked(id, await passedIds(userId))) return { error: "Finish the previous day first.", status: 403 } as const;
  return lesson;
}

export async function gradeLesson(userId: string, id: string) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = await unlockedLesson(userId, id);
  if ("status" in lesson) return lesson;
  const work = await materializeWork(userId, id, lesson.module, lesson.lesson);
  const release = releaseId(lesson);
  const results = [];
  for (const check of lesson.checks) {
    const result = await runCheck(check.which, work, check.release ?? release, "practice");
    results.push({
      which: check.which,
      release: check.release ?? "",
      code: result.code,
      output: result.output.trim(),
    });
  }
  const heldOut = lesson.checks.filter((check) => isHeldOutCheck(check.which));
  if (heldOut.length && results.every((result) => checkPassed(result.code, result.output))) {
    const prepared = await ensureAssessmentRelease(release);
    if (!prepared.ok) {
      results.push({ which: "assessment", release, code: 1, output: prepared.output.trim() });
    } else {
      for (const check of heldOut) {
        const result = await runCheck(
          check.which,
          work,
          check.release ?? release,
          "assessment",
          assessmentCheckEnv(),
        );
        results.push({
          which: `${check.which}-assessment`,
          release: check.release ?? "",
          code: result.code,
          output: result.output.trim(),
        });
      }
    }
  }
  const ok = results.every((result) => checkPassed(result.code, result.output));
  if (ok) await writePass(userId, id, results.map((result) => result.output));
  else await clearPass(userId, id);
  return { ok, results };
}

export async function askPersona(userId: string, id: string, persona: string, question: string) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = findLesson(id);
  if (!lesson?.interview) return { error: "This day has no interview.", status: 400 };
  if (!isUnlocked(id, await passedIds(userId))) return { error: "Finish the previous day first.", status: 403 };
  const card = lesson.interview.personas.find((item) => item.id === persona);
  if (!card || !/^[a-z0-9-]+$/.test(persona)) return { error: "Unknown persona.", status: 400 };
  const asked = question.trim();
  if (!asked) return { error: "Write a question first.", status: 400 };
  await materializeWork(userId, id, lesson.module, lesson.lesson);
  const folder = path.join(userWorkDir(userId, lesson.module, lesson.lesson), "interviews");
  fs.mkdirSync(folder, { recursive: true });
  const script = path.join(folder, `${persona}.questions.txt`);
  const prior = fs.existsSync(script)
    ? fs.readFileSync(script, "utf8").split(/\r?\n/).filter((line) => line.trim())
    : [];
  if (prior.length >= 12) return { error: "Twelve questions is the budget for this person.", status: 400 };
  fs.writeFileSync(script, [...prior, asked].join("\n") + "\n", "utf8");
  await syncWorkFromDisk(userId, id, lesson.module, lesson.lesson);
  const result = await runInterview(persona, script);
  return {
    ok: result.code === 0,
    output: result.output.trim(),
    asked: prior.length + 1,
    remaining: 12 - (prior.length + 1),
  };
}

export async function prepareLesson(userId: string, id: string, index: number) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = await unlockedLesson(userId, id);
  if ("status" in lesson) return lesson;
  const actions = lesson.prepare ?? [{ label: "Prepare the work folder", args: [] }];
  const action = actions[index];
  if (!action) return { error: "Unknown prepare action.", status: 400 };
  if (action.args.some((arg) => !/^[a-z0-9-]+$/.test(arg))) {
    return { error: "Unknown prepare action.", status: 400 };
  }
  await materializeWork(userId, id, lesson.module, lesson.lesson);
  const result = await runPrepare(userStudentDir(userId, lesson.module, lesson.lesson), action.args);
  await syncWorkFromDisk(userId, id, lesson.module, lesson.lesson);
  return { ok: result.code === 0, output: result.output.trim() };
}

export async function showSteering(userId: string, id: string) {
  const hosted = hostedReadOnly();
  if (hosted) return hosted;
  const lesson = findLesson(id);
  if (!lesson?.steering) return { error: "This day has no steering page.", status: 400 };
  if (!isUnlocked(id, await passedIds(userId))) return { error: "Finish the previous day first.", status: 403 };
  const result = await runSteering(lesson.steering.module);
  return { ok: result.code === 0, output: result.output.trim() };
}

export async function readAllowed(
  userId: string,
  rel: string,
  instructor = false,
): Promise<{ text: string } | { error: string; status: number }> {
  const abs = resolveRepoPath(rel);
  if (!abs || !isStudentReadable(abs)) return { error: "That file stays closed.", status: 403 };
  const lessonId = lessonIdFromAbs(abs);
  if (lessonId && !isUnlocked(lessonId, await passedIds(userId))) {
    return { error: "That day stays closed until the previous day's checks pass.", status: 403 };
  }
  if (!fs.existsSync(abs)) return { error: "That file is not on disk yet.", status: 404 };
  try {
    const text = readText(abs);
    return { text: instructor || !rel.endsWith(".md") ? text : studentCourseText(text) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not read that file.", status: 400 };
  }
}

export async function packetList(
  userId: string,
  id: string,
): Promise<{ files: string[] } | { error: string; status: number }> {
  const lesson = await unlockedLesson(userId, id);
  if ("status" in lesson) return lesson;
  const packet = path.join(studentDir(lesson.module, lesson.lesson), "packet");
  return { files: listFiles(packet) };
}

export async function workList(userId: string, id: string): Promise<{ files: string[] } | { error: string; status: number }> {
  const lesson = await unlockedLesson(userId, id);
  if ("status" in lesson) return lesson;
  return { files: await listWorkFiles(userId, id) };
}

export async function readWork(
  userId: string,
  id: string,
  file: string,
): Promise<{ text: string } | { error: string; status: number }> {
  const lesson = await unlockedLesson(userId, id);
  if ("status" in lesson) return lesson;
  if (!isWorkPath(file)) return { error: "That file stays closed.", status: 403 };
  return { text: (await readWorkFile(userId, id, file)) ?? "" };
}

export async function writeWork(userId: string, id: string, file: string, content: string) {
  const lesson = await unlockedLesson(userId, id);
  if ("status" in lesson) return lesson;
  if (typeof content !== "string" || content.length > 500_000) {
    return { error: "That file is too large to save here.", status: 400 };
  }
  if (!isWorkPath(file)) return { error: "That file stays closed.", status: 403 };
  await saveWorkFile(userId, id, lesson.module, lesson.lesson, file, content);
  return { ok: true };
}

export async function solutionList(userId: string, id: string, instructor = false) {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!isUnlocked(id, await passedIds(userId))) return { error: "Finish the previous day first.", status: 403 };
  if (!(await hasPassed(userId, id))) return { error: "The solution opens after the checks pass.", status: 403 };
  const root = path.join(studentDir(lesson.module, lesson.lesson), "..", "Solution_Copy");
  return {
    files: listFiles(path.resolve(root)).filter(
      (file) => file.endsWith(".md") && !file.startsWith("work/") && (instructor || !/trainer\.md$/i.test(file)),
    ),
  };
}

export async function readSolution(userId: string, id: string, file: string, instructor = false) {
  const lesson = findLesson(id);
  if (!lesson) return { error: "Unknown day.", status: 404 };
  if (!isUnlocked(id, await passedIds(userId))) return { error: "Finish the previous day first.", status: 403 };
  if (!(await hasPassed(userId, id))) return { error: "The solution opens after the checks pass.", status: 403 };
  if (!instructor && /trainer\.md$/i.test(file)) return { error: "That file stays closed.", status: 403 };
  const abs = solutionFile(lesson.module, lesson.lesson, file);
  if (!abs || !fs.existsSync(abs)) return { error: "That file stays closed.", status: 403 };
  try {
    const text = readText(abs);
    return { text: instructor ? text : studentCourseText(text) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not read that file.", status: 400 };
  }
}
