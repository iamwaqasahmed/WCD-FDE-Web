export type LessonProgress = {
  current: string | null;
  done: string[];
};

export type CourseProgress = {
  lastLessonId: string | null;
  lessons: Record<string, LessonProgress>;
};

const LOCAL_KEY = "fde-course-local";

let cache: CourseProgress = { lastLessonId: null, lessons: {} };
let loaded = false;
let generation = 0;
let inflight: Promise<CourseProgress> | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeProgress(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function progressSnapshot(): CourseProgress {
  return cache;
}

export function progressReady(): boolean {
  return loaded;
}

function setCache(next: CourseProgress, gen: number) {
  if (gen !== generation) return;
  cache = next;
  loaded = true;
  emit();
}

export function completedSteps(lessonId: string): string[] {
  return cache.lessons[lessonId]?.done ?? [];
}

export function currentStep(lessonId: string): string | null {
  return cache.lessons[lessonId]?.current ?? null;
}

export function lastTouchedLesson(): string | null {
  return cache.lastLessonId;
}

export function startedLessons(): string[] {
  return Object.keys(cache.lessons);
}

function readLocal(): CourseProgress | null {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { done?: Record<string, string[]>; current?: Record<string, string> };
    const lessons: Record<string, LessonProgress> = {};
    for (const lessonId of new Set([...Object.keys(parsed.done ?? {}), ...Object.keys(parsed.current ?? {})])) {
      lessons[lessonId] = {
        current: parsed.current?.[lessonId] ?? null,
        done: parsed.done?.[lessonId] ?? [],
      };
    }
    const ids = Object.keys(parsed.current ?? {});
    return { lastLessonId: ids.length ? ids[ids.length - 1] : null, lessons };
  } catch {
    return null;
  }
}

export async function loadProgress(): Promise<CourseProgress> {
  if (loaded) return cache;
  if (inflight) return inflight;
  const gen = generation;
  inflight = fetchProgress(gen).finally(() => {
    if (gen === generation) inflight = null;
  });
  return inflight;
}

async function fetchProgress(gen: number): Promise<CourseProgress> {
  const response = await fetch("/api/progress");
  if (gen !== generation) return cache;
  if (response.status === 401) {
    setCache({ lastLessonId: null, lessons: {} }, gen);
    return cache;
  }
  if (!response.ok) throw new Error("Could not load your place in the course.");
  let progress = (await response.json()) as CourseProgress;
  if (gen !== generation) return cache;
  const empty = !progress.lastLessonId && Object.keys(progress.lessons).length === 0;
  const local = empty ? readLocal() : null;
  if (local && Object.keys(local.lessons).length > 0) {
    const imported = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "import", progress: local }),
    });
    if (gen !== generation) return cache;
    if (imported.ok) progress = (await imported.json()) as CourseProgress;
  }
  localStorage.removeItem(LOCAL_KEY);
  setCache(progress, gen);
  return gen === generation ? progress : cache;
}

async function send(body: Record<string, unknown>, gen: number) {
  const response = await fetch("/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok || gen !== generation) return;
  setCache((await response.json()) as CourseProgress, gen);
}

export function resetProgressCache() {
  generation += 1;
  loaded = false;
  inflight = null;
  cache = { lastLessonId: null, lessons: {} };
  emit();
}

export async function markStep(lessonId: string, stepId: string, nextId: string | null) {
  const gen = generation;
  const done = new Set(completedSteps(lessonId));
  done.add(stepId);
  cache = {
    lastLessonId: lessonId,
    lessons: {
      ...cache.lessons,
      [lessonId]: { current: nextId ?? stepId, done: [...done] },
    },
  };
  emit();
  await send({ action: "complete", lessonId, stepId, nextId }, gen);
}

export async function focusStep(lessonId: string, stepId: string) {
  const gen = generation;
  cache = {
    lastLessonId: lessonId,
    lessons: {
      ...cache.lessons,
      [lessonId]: { current: stepId, done: completedSteps(lessonId) },
    },
  };
  emit();
  await send({ action: "focus", lessonId, stepId }, gen);
}
