import { DefaultScheduler, Rating, type DefaultSchedulerCard } from "ts-fsrs";
import { asDate, daysBetween } from "./time";

export type FsrsCard = DefaultSchedulerCard<"FSRS-6">;

export type StoredCard = {
  stability: number;
  difficulty: number;
  dueAt: Date;
  lastReviewAt: Date | null;
  reps: number;
  lapses: number;
  scheduledDays: number;
  learningStep: number;
  state: number;
  scheduleStatus: string;
};

let schedulerPromise: Promise<Awaited<ReturnType<typeof DefaultScheduler<"FSRS-6">>>> | null = null;

export async function cardScheduler() {
  if (!schedulerPromise) {
    schedulerPromise = DefaultScheduler({
      version: "FSRS-6",
      desiredRetention: 0.9,
      enableShortTerm: true,
      learningSteps: ["1m", "10m"],
      relearningSteps: ["10m"],
      enableFuzz: true,
      maximumInterval: 365,
    });
  }
  return schedulerPromise;
}

export async function emptyCard(now: Date): Promise<FsrsCard> {
  const scheduler = await cardScheduler();
  return scheduler.newCard({ now });
}

export function toFsrsCard(row: StoredCard, now: Date): FsrsCard {
  return {
    dueAt: row.dueAt,
    lastReviewAt: row.lastReviewAt,
    stability: row.stability,
    difficulty: row.difficulty,
    reps: row.reps,
    lapses: row.lapses,
    scheduledDays: row.scheduledDays,
    learningStep: row.learningStep,
    state: row.state,
    scheduleStatus: row.scheduleStatus,
  } as FsrsCard;
}

export function fromFsrsCard(card: FsrsCard): StoredCard {
  return {
    stability: card.stability,
    difficulty: card.difficulty,
    dueAt: asDate(card.dueAt) ?? new Date(),
    lastReviewAt: asDate(card.lastReviewAt),
    reps: card.reps,
    lapses: card.lapses,
    scheduledDays: card.scheduledDays,
    learningStep: card.learningStep,
    state: Number(card.state),
    scheduleStatus: String(card.scheduleStatus),
  };
}

export async function previewCard(card: FsrsCard, now: Date) {
  const scheduler = await cardScheduler();
  const preview = scheduler.preview({ card, now });
  const out: Record<string, { dueAt: string; scheduledDays: number }> = {};
  for (const item of preview) {
    const grade = Number(item.grade);
    const key = grade === 1 ? "again" : grade === 2 ? "hard" : grade === 3 ? "good" : "easy";
    out[key] = {
      dueAt: (asDate(item.card.dueAt) ?? now).toISOString(),
      scheduledDays: item.card.scheduledDays,
    };
  }
  return out;
}

export async function reviewCard(card: FsrsCard, rating: 1 | 2 | 3 | 4, now: Date) {
  const scheduler = await cardScheduler();
  return scheduler.review({ card, grade: rating as typeof Rating.Good, now });
}

export function retrievability(stability: number, lastReviewAt: Date | null, now: Date): number {
  if (!lastReviewAt || stability <= 0) return 0;
  const decay = 0.1542;
  const factor = 0.9 ** (-1 / decay) - 1;
  const elapsed = daysBetween(lastReviewAt, now);
  return (1 + (factor * elapsed) / stability) ** -decay;
}

export { Rating };
