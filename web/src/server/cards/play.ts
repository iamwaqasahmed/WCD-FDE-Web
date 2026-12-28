import { randomUUID } from "node:crypto";
import { findCard, publicCard, revealedCard } from "@/content/cards/catalog";
import type { CardResponse } from "@/content/cards/types";
import { query } from "@/lib/db";
import { applyCombo, comboMultiplier, comboName } from "./combo";
import { bumpDay, readDay } from "./day-store";
import { emptyCard, fromFsrsCard, previewCard, retrievability, reviewCard, toFsrsCard } from "./fsrs";
import { gradeResponse } from "./grade";
import { ensureLearner, learnerDay, updateLearner } from "./learner-store";
import { computeMastery, readEvidence, writeMastery } from "./mastery";
import { buildQueue, whyCopy } from "./queue";
import { bumpQuest } from "./quests";
import { appendRetry, markCardDone, openSession, readOpenSession, readSession, readSessionCards, updateSession, type SessionRow } from "./session-store";
import { readState, readStates, writeState } from "./state-store";
import { daysBetween } from "./time";
import { bumpWeek, writeBest } from "./week-store";

export async function startPlay(userId: string, body: Record<string, unknown>) {
  const learner = await ensureLearner(userId, typeof body.timezone === "string" ? body.timezone : undefined);
  const day = learnerDay(learner);
  const states = await readStates(userId);
  const today = await readDay(userId, day.localDate);
  const mode = String(body.mode ?? "sitting");
  const topicSit = body.queueKind === "topic";
  const limit = topicSit ? 4 : mode === "mission" ? 8 : mode === "match" ? 6 : mode === "field_call" || mode === "hunt" ? 8 : 12;
  const items = buildQueue({
    mode,
    queueKind: typeof body.queueKind === "string" ? body.queueKind : null,
    topicSlug: typeof body.topicSlug === "string" ? body.topicSlug : null,
    clusterId: typeof body.clusterId === "string" ? body.clusterId : null,
    states,
    now: new Date(),
    newRemaining: Math.max(0, learner.newCardsPerDay - today.new_introduced),
    limit,
  });
  if (items.length === 0) {
    return { error: "This hand has no cards.", session: null, current: null };
  }
  const session = await openSession({
    userId,
    mode,
    queueKind: typeof body.queueKind === "string" ? body.queueKind : null,
    topicSlug: typeof body.topicSlug === "string" ? body.topicSlug : null,
    clusterId: typeof body.clusterId === "string" ? body.clusterId : null,
    timezone: learner.timezone,
    localDate: day.localDate,
    weekStart: day.weekStart,
    affectsFsrs: mode !== "match",
    items,
  });
  await bumpDay(userId, day.localDate, learner.timezone, { session: true });
  await updateLearner(userId, {
    lastMode: mode,
    lastSessionId: session.id,
    lastTopicSlug: session.topicSlug,
    lastClusterId: session.clusterId,
  });
  return sessionPayload(userId, session);
}

export async function currentPlay(userId: string, sessionId?: string) {
  const session = sessionId ? await readSession(userId, sessionId) : await readOpenSession(userId);
  if (!session) return null;
  await skipMissingCards(session.id);
  return sessionPayload(userId, session);
}

export async function revealPlay(userId: string, sessionId: string, cardId: string) {
  const session = await readSession(userId, sessionId);
  if (!session || session.status !== "open") return { error: "No open sitting" };
  const card = findCard(cardId);
  if (!card) return { error: "Unknown card" };
  const state = await readState(userId, cardId);
  const now = new Date();
  const fsrsCard = state ? toFsrsCard(state, now) : await emptyCard(now);
  return {
    card: revealedCard(card),
    preview: card.type === "recall" ? await previewCard(fsrsCard, now) : null,
  };
}

export async function reviewPlay(userId: string, body: Record<string, unknown>) {
  const session = await readSession(userId, String(body.sessionId ?? ""));
  if (!session || session.status !== "open") return { error: "No open sitting" };
  const cards = await readSessionCards(session.id);
  const current = cards.find((item) => item.status === "shown");
  if (!current || current.cardId !== body.cardId) return { error: "That card is not the current card" };
  const card = findCard(current.cardId);
  if (!card) return { error: "Unknown card" };
  const response = (body.response ?? {}) as CardResponse;
  const graded = gradeResponse(card, response, typeof body.rating === "number" ? body.rating : undefined);
  const now = new Date();
  const learner = await ensureLearner(userId);
  const day = learnerDay(learner, now);
  const existing = await readState(userId, card.cardId);
  const pre = existing ? toFsrsCard(existing, now) : await emptyCard(now);
  const dueNow = !existing || existing.dueAt.getTime() <= now.getTime();
  const affects = current.affectsFsrs && session.mode !== "match" && dueNow;
  let post = fromFsrsCard(pre);
  if (affects) {
    const result = await reviewCard(pre, graded.rating, now);
    post = fromFsrsCard(result.card);
    await writeState(userId, {
      cardId: card.cardId,
      topicSlug: card.topicSlug,
      clusterId: card.clusterId,
      cardType: card.type,
      introducedAt: existing?.introducedAt ?? now,
      lastRating: graded.rating,
      lastCorrect: graded.correct,
      ...post,
    });
    await query(
      `INSERT INTO card_review (
         id, user_id, session_id, card_id, topic_slug, cluster_id, card_type, mode, reviewed_at, local_date,
         rating, correct, critical_miss, response, duration_ms, is_new,
         pre_stability, pre_difficulty, pre_due_at, pre_last_review_at, pre_state, pre_schedule_status, pre_reps, pre_lapses, pre_scheduled_days, pre_learning_step,
         post_stability, post_difficulty, post_due_at, post_last_review_at, post_state, post_schedule_status, post_reps, post_lapses, post_scheduled_days, post_learning_step,
         desired_retention
       ) VALUES (
         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14::jsonb,$15,$16,
         $17,$18,$19,$20,$21,$22,$23,$24,$25,$26,
         $27,$28,$29,$30,$31,$32,$33,$34,$35,$36,0.9
       )`,
      [
        randomUUID(),
        userId,
        session.id,
        card.cardId,
        card.topicSlug,
        card.clusterId,
        card.type,
        session.mode,
        now,
        day.localDate,
        graded.rating,
        graded.correct,
        graded.criticalMiss,
        JSON.stringify(response),
        typeof body.durationMs === "number" ? body.durationMs : null,
        !existing,
        pre.stability,
        pre.difficulty,
        pre.dueAt,
        pre.lastReviewAt,
        Number(pre.state),
        String(pre.scheduleStatus),
        pre.reps,
        pre.lapses,
        pre.scheduledDays,
        pre.learningStep,
        post.stability,
        post.difficulty,
        post.dueAt,
        post.lastReviewAt,
        post.state,
        post.scheduleStatus,
        post.reps,
        post.lapses,
        post.scheduledDays,
        post.learningStep,
      ],
    );
    await bumpDay(userId, day.localDate, learner.timezone, { review: true, isNew: !existing, again: graded.rating === 1 });
  }
  const combo = applyCombo(
    {
      comboCount: session.comboCount,
      comboTier: session.comboTier,
      comboBest: session.comboBest,
      holdReady: session.holdReady,
      missStreak: session.missStreak,
    },
    graded.correct && !graded.criticalMiss,
  );
  const points = Math.round((graded.correct ? 10 : 0) * comboMultiplier(combo.comboTier));
  await query(
    `INSERT INTO card_attempt (id, user_id, session_id, card_id, topic_slug, cluster_id, card_type, mode, attempted_at, local_date, correct, critical_miss, response, duration_ms, combo_after, points)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::jsonb,$14,$15,$16)`,
    [
      randomUUID(),
      userId,
      session.id,
      card.cardId,
      card.topicSlug,
      card.clusterId,
      card.type,
      session.mode,
      now,
      day.localDate,
      graded.correct,
      graded.criticalMiss,
      JSON.stringify(response),
      typeof body.durationMs === "number" ? body.durationMs : null,
      combo.comboCount,
      points,
    ],
  );
  if (!graded.correct && current.reason !== "retry") await appendRetry(session.id, card.cardId);
  await markCardDone(session.id, current.position);
  if (affects) await bumpQuest(userId, day.localDate, "retrieve_due");
  if (session.mode === "field_call" || card.type === "go_pause_refuse") await bumpQuest(userId, day.localDate, "field_call");
  if (session.mode === "hunt" || card.type === "spot_weak_work") await bumpQuest(userId, day.localDate, "hunt");
  if (current.reason === "still-learning" || current.reason === "retry") await bumpQuest(userId, day.localDate, "still_learning");
  if (current.reason === "weak") await bumpQuest(userId, day.localDate, "weak_cluster");
  if (current.kind === "new") await bumpQuest(userId, day.localDate, "new_cards");
  const nextSession: SessionRow = {
    ...session,
    ...combo,
    newIntroduced: session.newIntroduced + (!existing && affects ? 1 : 0),
    reviewsDone: session.reviewsDone + (affects ? 1 : 0),
    attemptsDone: session.attemptsDone + 1,
    correctCount: session.correctCount + (graded.correct ? 1 : 0),
    againCount: session.againCount + (graded.rating === 1 ? 1 : 0),
    criticalMissCount: session.criticalMissCount + (graded.criticalMiss ? 1 : 0),
    score: session.score + points,
  };
  const remaining = (await readSessionCards(session.id)).filter((item) => item.status !== "done");
  if (remaining.length === 0) {
    const closed = await closePlay(userId, nextSession);
    return { graded, combo: comboView(combo), closed, card: revealedCard(card) };
  }
  await updateSession(session, nextSession);
  return { graded, combo: comboView(combo), card: revealedCard(card), session: await sessionPayload(userId, { ...nextSession, status: "open" }) };
}

export async function closePlay(userId: string, session: SessionRow) {
  const learner = await ensureLearner(userId);
  const day = learnerDay(learner);
  const states = await readStates(userId);
  const evidence = await readEvidence(userId);
  const mastery = computeMastery(states, new Date(), evidence);
  await writeMastery(userId, day.localDate, "session_end", session.id, [mastery.overall, ...mastery.clusters, ...mastery.topics]);
  await updateLearner(userId, { standing: mastery.overall.standing, diagnosticDone: true });
  if (session.mode !== "match") {
    await bumpDay(userId, day.localDate, learner.timezone, { sitting: true });
    await bumpWeek(userId, day.weekStart, learner.timezone, learner.weeklyGoalTarget);
  }
  await writeBest(userId, "combo_best", "", session.comboBest, session.id);
  await writeBest(userId, "sitting_score", "", session.score, session.id);
  const misses = await readMisses(session.id);
  const recap = {
    score: session.score,
    comboBest: session.comboBest,
    correct: session.correctCount,
    attempts: session.attemptsDone,
    criticalMisses: session.criticalMissCount,
    standing: mastery.overall.standing,
    clusters: mastery.clusters.map((item) => ({ id: item.scopeId, standing: item.standing, mean: item.meanRetrievability })),
    misses,
    moved: mastery.topics.filter((topic) => topic.level !== "unseen").slice(0, 8).map((topic) => topic.scopeId.toUpperCase()),
  };
  await updateSession(session, { ...session, status: "closed", won: session.criticalMissCount === 0, recap });
  return { recap, mastery };
}

async function skipMissingCards(sessionId: string) {
  const cards = await readSessionCards(sessionId);
  for (const item of cards) {
    if (item.status === "done" || findCard(item.cardId)) continue;
    await markCardDone(sessionId, item.position);
  }
}

async function sessionPayload(userId: string, session: SessionRow) {
  await skipMissingCards(session.id);
  const cards = await readSessionCards(session.id);
  const current = cards.find((item) => item.status === "shown") ?? cards.find((item) => item.status === "pending") ?? null;
  const card = current ? findCard(current.cardId) : null;
  const state = current ? await readState(userId, current.cardId) : null;
  const lastSeenDays = state?.lastReviewAt ? Math.floor(daysBetween(state.lastReviewAt, new Date())) : null;
  return {
    session: {
      id: session.id,
      status: session.status,
      mode: session.mode,
      score: session.score,
      combo: comboView(session),
      attemptsDone: session.attemptsDone,
      remaining: cards.filter((item) => item.status !== "done").length,
      total: cards.length,
      recap: session.recap,
    },
    current: current && card
      ? {
          position: current.position,
          reason: current.reason,
          why: whyCopy(current.reason, card, lastSeenDays),
          affectsFsrs: current.affectsFsrs,
          card: publicCard(card),
        }
      : null,
  };
}

async function readMisses(sessionId: string) {
  const result = await query<{ card_id: string }>(
    "SELECT card_id FROM card_attempt WHERE session_id = $1 AND correct = FALSE ORDER BY attempted_at ASC",
    [sessionId],
  );
  const seen = new Set<string>();
  const misses = [];
  for (const row of result.rows) {
    if (!row.card_id || seen.has(row.card_id)) continue;
    seen.add(row.card_id);
    const card = findCard(row.card_id);
    if (!card) continue;
    misses.push({
      cardId: card.cardId,
      topicSlug: card.topicSlug,
      title: card.title,
      prompt: card.prompt,
      explanation: card.explanation,
    });
  }
  return misses;
}

function comboView(session: { comboCount: number; comboTier: number; comboBest: number; holdReady: boolean }) {
  return {
    count: session.comboCount,
    tier: session.comboTier,
    name: comboName(session.comboTier),
    best: session.comboBest,
    holdReady: session.holdReady,
  };
}
