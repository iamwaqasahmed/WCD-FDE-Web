export function stepReachable(input: {
  stepId: string;
  previousId: string | null;
  done: ReadonlySet<string>;
  currentId: string | null;
  passed: boolean;
}): boolean {
  if (input.passed) return true;
  if (input.done.has(input.stepId)) return true;
  if (input.stepId === input.currentId) return true;
  return !input.previousId || input.done.has(input.previousId);
}

export function stepIsOpen(
  steps: { id: string }[],
  stepId: string,
  done: ReadonlySet<string>,
  currentId: string | null,
  passed: boolean,
): boolean {
  const index = steps.findIndex((step) => step.id === stepId);
  if (index < 0) return false;
  return stepReachable({
    stepId,
    previousId: steps[index - 1]?.id ?? null,
    done,
    currentId,
    passed,
  });
}
