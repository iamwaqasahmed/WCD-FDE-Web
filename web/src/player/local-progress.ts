const KEY = "fde-course-local";

type Store = {
  done: Record<string, string[]>;
  current: Record<string, string>;
};

function read(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { done: {}, current: {} };
    const parsed = JSON.parse(raw) as Store;
    return { done: parsed.done ?? {}, current: parsed.current ?? {} };
  } catch {
    return { done: {}, current: {} };
  }
}

function write(store: Store) {
  localStorage.setItem(KEY, JSON.stringify(store));
}

export function completedSteps(lessonId: string): string[] {
  return read().done[lessonId] ?? [];
}

export function currentStep(lessonId: string): string | null {
  return read().current[lessonId] ?? null;
}

export function markStep(lessonId: string, stepId: string, nextId: string | null) {
  const store = read();
  const done = new Set(store.done[lessonId] ?? []);
  done.add(stepId);
  store.done[lessonId] = [...done];
  if (nextId) store.current[lessonId] = nextId;
  else store.current[lessonId] = stepId;
  write(store);
}

export function focusStep(lessonId: string, stepId: string) {
  const store = read();
  store.current[lessonId] = stepId;
  write(store);
}

export function lastTouchedLesson(): string | null {
  const ids = Object.keys(read().current);
  return ids.length ? ids[ids.length - 1] : null;
}

export function startedLessons(): string[] {
  return Object.keys(read().current);
}
