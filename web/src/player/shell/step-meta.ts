import type { Step } from "@/content/types";

const labels: Record<Step["kind"], string> = {
  read: "Read",
  predict: "Predict",
  interview: "Interview",
  form: "Form",
  work: "Work",
  knowledge: "Knowledge",
  hints: "Hints",
  steering: "Steering",
  check: "Check",
  solution: "Solution",
};

const wide = new Set<Step["kind"]>(["work", "interview", "check", "solution"]);

export function kindLabel(kind: Step["kind"]): string {
  return labels[kind];
}

export function isWideStep(kind: Step["kind"]): boolean {
  return wide.has(kind);
}
