import fs from "fs";
import path from "path";
import { repoRoot } from "@/server/paths";
import type { LessonManifest, Step, StepOutline } from "./types";

const MECHANISM = "## How the replacement works";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function studentRelative(manifest: LessonManifest): string {
  return `Week ${pad(manifest.module)}/Day ${pad(manifest.lesson)}/Student_Copy`;
}

export function releaseId(manifest: LessonManifest): string {
  return `rel-w${manifest.module}d${manifest.lesson}`;
}

function titleFrom(file: string): string {
  const raw = file.replace(/^\d+-/, "").replace(/\.md$/, "").replace(/-/g, " ");
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function chapterFiles(dir: string): string[] {
  return fs
    .readdirSync(dir)
    .filter((file) => /^\d\d-.*\.md$/.test(file))
    .sort();
}

function hasMechanism(filePath: string): boolean {
  return fs.readFileSync(filePath, "utf8").includes(MECHANISM);
}

export function assembleSteps(manifest: LessonManifest, passed: boolean): Step[] {
  const studentRel = studentRelative(manifest);
  const dir = path.join(repoRoot, studentRel);
  const files = chapterFiles(dir);
  const wordsAt = files.findIndex((file) => file.includes("-words.md"));
  const predictAt = wordsAt >= 0 ? wordsAt : Math.min(3, files.length - 1);
  const steps: Step[] = [];
  let placedTail = false;

  const tail = (): Step[] => [
    {
      id: "work",
      kind: "work",
      title: "Edit the work folder",
      prepare: (manifest.prepare ?? [{ label: "Prepare the work folder", args: [] }]).map(
        (action, index) => ({ label: action.label, index }),
      ),
    },
    {
      id: "knowledge",
      kind: "knowledge",
      title: "Knowledge",
      questions: manifest.knowledge.questions,
      zones: Boolean(manifest.knowledge.zones),
    },
    {
      id: "hints",
      kind: "hints",
      title: "If you are stuck",
      rungs: manifest.hints,
    },
  ];

  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    const rel = `${studentRel}/${file}`;
    const title = titleFrom(file);
    const finish = /finish\.md$/.test(file);

    if (finish && !placedTail) {
      steps.push(...tail());
      placedTail = true;
    }

    if (!finish && index > predictAt && hasMechanism(path.join(dir, file))) {
      steps.push({ id: `${file}-before`, kind: "read", title, path: rel, part: "before" });
      steps.push({
        id: `${file}-how`,
        kind: "read",
        title: `How the replacement works — ${title}`,
        path: rel,
        part: "from",
      });
    } else {
      steps.push({ id: file, kind: "read", title, path: rel });
    }

    if (index === predictAt) {
      steps.push({
        id: "predict",
        kind: "predict",
        title: "Write a prediction",
        prompt: manifest.predict,
        file: "prediction.md",
      });
    }

    if (manifest.steering?.after === file) {
      steps.push({
        id: "steering",
        kind: "steering",
        title: "Steering",
        blurb: manifest.steering.blurb,
      });
    }
    if (manifest.interview?.after === file) {
      steps.push({
        id: "interview",
        kind: "interview",
        title: "Interview",
        personas: manifest.interview.personas,
      });
    }
    if (manifest.form?.after === file) {
      steps.push({
        id: "form",
        kind: "form",
        title: "Access request",
        file: manifest.form.file,
        heading: manifest.form.heading,
        fields: manifest.form.fields,
      });
    }
  }

  if (!placedTail) {
    steps.push(...tail());
  }

  if (manifest.steering && !steps.some((step) => step.kind === "steering")) {
    steps.push({
      id: "steering",
      kind: "steering",
      title: "Steering",
      blurb: manifest.steering.blurb,
    });
  }
  if (manifest.interview && !steps.some((step) => step.kind === "interview")) {
    steps.push({
      id: "interview",
      kind: "interview",
      title: "Interview",
      personas: manifest.interview.personas,
    });
  }

  steps.push({
    id: "check",
    kind: "check",
    title: "Run the checks",
    checks: manifest.checks,
  });

  if (passed) {
    steps.push({
      id: "solution",
      kind: "solution",
      title: "Compare with the solution",
    });
  }

  return steps;
}

export function stepOutline(manifest: LessonManifest, passed: boolean): StepOutline[] {
  return assembleSteps(manifest, passed).map((step) => ({
    id: step.id,
    kind: step.kind,
    title: step.title,
  }));
}
