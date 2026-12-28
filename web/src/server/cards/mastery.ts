import { randomUUID } from "node:crypto";
import { allCards, catalogHash, catalogTopics, clusterForTopic } from "@/content/cards/catalog";
import { clusterIds, type ClusterId } from "@/content/cards/types";
import { query } from "@/lib/db";
import { retrievability } from "./fsrs";
import type { CardStateRow } from "./state-store";

export type TopicLevel = "unseen" | "attempted" | "familiar" | "reliable" | "durable";
export type Standing = "unseen" | "still-learning" | "holding";

export type ScopeMastery = {
  scopeKind: "topic" | "cluster" | "overall";
  scopeId: string;
  totalCards: number;
  unseenCount: number;
  attemptedCount: number;
  familiarCount: number;
  reliableCount: number;
  durableCount: number;
  dueCount: number;
  meanRetrievability: number | null;
  standing: Standing;
  level: TopicLevel;
};

export function topicLevel(input: {
  total: number;
  states: CardStateRow[];
  now: Date;
  reviewDays: number;
  cardCount: number;
}): { level: TopicLevel; standing: Standing; mean: number | null; due: number; unseen: number } {
  const seen = input.states;
  const unseen = Math.max(0, input.total - seen.length);
  if (seen.length === 0) return { level: "unseen", standing: "unseen", mean: null, due: 0, unseen };
  const means = seen.map((row) => retrievability(row.stability, row.lastReviewAt, input.now));
  const mean = means.reduce((sum, value) => sum + value, 0) / means.length;
  const due = seen.filter((row) => row.dueAt.getTime() <= input.now.getTime()).length;
  const coverage = seen.length / Math.max(1, input.total);
  const recentFail = seen.some((row) => row.lastCorrect === false && row.lastReviewAt && input.now.getTime() - row.lastReviewAt.getTime() < 7 * 86400000);
  const reviews = seen.reduce((sum, row) => sum + row.reps, 0);
  let level: TopicLevel = "attempted";
  if (reviews >= 2 && coverage >= 0.3 && mean >= 0.7 && !recentFail) level = "familiar";
  if (reviews >= 3 && coverage >= 0.6 && mean >= 0.85 && seen.every((row) => row.state === 2 || row.reps >= 2)) level = "reliable";
  if (level === "reliable" && input.reviewDays >= 2 && input.cardCount >= 2) level = "durable";
  const standing: Standing = level === "reliable" || level === "durable" ? "holding" : "still-learning";
  return { level, standing, mean, due, unseen };
}

export function computeMastery(states: CardStateRow[], now: Date, evidence: Map<string, { days: number; cards: number }>) {
  const cards = allCards();
  const topics = catalogTopics();
  const topicScopes: ScopeMastery[] = topics.map((topic) => {
    const topicCards = cards.filter((card) => card.topicSlug === topic.slug);
    const topicStates = states.filter((row) => row.topicSlug === topic.slug);
    const ev = evidence.get(topic.slug) ?? { days: 0, cards: 0 };
    const computed = topicLevel({
      total: Math.max(topicCards.length, topicStates.length),
      states: topicStates,
      now,
      reviewDays: ev.days,
      cardCount: ev.cards,
    });
    return {
      scopeKind: "topic",
      scopeId: topic.slug,
      totalCards: topicCards.length,
      unseenCount: computed.unseen,
      attemptedCount: computed.level === "attempted" ? 1 : 0,
      familiarCount: computed.level === "familiar" ? 1 : 0,
      reliableCount: computed.level === "reliable" ? 1 : 0,
      durableCount: computed.level === "durable" ? 1 : 0,
      dueCount: computed.due,
      meanRetrievability: computed.mean,
      standing: computed.standing,
      level: computed.level,
    };
  });

  const clusterScopes: ScopeMastery[] = clusterIds.map((clusterId) => {
    const clusterTopics = topicScopes.filter((topic) => clusterForTopic(topic.scopeId) === clusterId);
    const clusterCards = cards.filter((card) => card.clusterId === clusterId);
    const clusterStates = states.filter((row) => row.clusterId === clusterId);
    const seenTopics = clusterTopics.filter((topic) => topic.level !== "unseen");
    const holding = seenTopics.length > 0 && seenTopics.every((topic) => topic.standing === "holding");
    const means = clusterTopics.map((topic) => topic.meanRetrievability).filter((value): value is number => value != null);
    return {
      scopeKind: "cluster" as const,
      scopeId: clusterId,
      totalCards: clusterCards.length,
      unseenCount: clusterTopics.filter((topic) => topic.level === "unseen").length,
      attemptedCount: clusterTopics.filter((topic) => topic.level === "attempted").length,
      familiarCount: clusterTopics.filter((topic) => topic.level === "familiar").length,
      reliableCount: clusterTopics.filter((topic) => topic.level === "reliable").length,
      durableCount: clusterTopics.filter((topic) => topic.level === "durable").length,
      dueCount: clusterTopics.reduce((sum, topic) => sum + topic.dueCount, 0),
      meanRetrievability: means.length ? means.reduce((sum, value) => sum + value, 0) / means.length : null,
      standing: clusterStates.length === 0 ? "unseen" : holding ? "holding" : "still-learning",
      level: clusterStates.length === 0 ? "unseen" : holding ? "reliable" : "attempted",
    };
  });

  const overallMean = clusterScopes.map((item) => item.meanRetrievability).filter((value): value is number => value != null);
  const overall: ScopeMastery = {
    scopeKind: "overall",
    scopeId: "overall",
    totalCards: cards.length,
    unseenCount: topicScopes.filter((topic) => topic.level === "unseen").length,
    attemptedCount: topicScopes.filter((topic) => topic.level === "attempted").length,
    familiarCount: topicScopes.filter((topic) => topic.level === "familiar").length,
    reliableCount: topicScopes.filter((topic) => topic.level === "reliable").length,
    durableCount: topicScopes.filter((topic) => topic.level === "durable").length,
    dueCount: topicScopes.reduce((sum, topic) => sum + topic.dueCount, 0),
    meanRetrievability: overallMean.length ? overallMean.reduce((sum, value) => sum + value, 0) / overallMean.length : null,
    standing: states.length === 0 ? "unseen" : clusterScopes.some((item) => item.standing === "holding") ? "holding" : "still-learning",
    level: states.length === 0 ? "unseen" : "attempted",
  };

  return { topics: topicScopes, clusters: clusterScopes, overall };
}

export async function readEvidence(userId: string) {
  const result = await query<{ topic_slug: string; days: string; cards: string }>(
    `SELECT topic_slug, COUNT(DISTINCT local_date)::text AS days, COUNT(DISTINCT card_id)::text AS cards
     FROM card_review WHERE user_id = $1 GROUP BY topic_slug`,
    [userId],
  );
  return new Map(result.rows.map((row) => [row.topic_slug, { days: Number(row.days), cards: Number(row.cards) }]));
}

export async function writeMastery(userId: string, localDate: string, trigger: string, sessionId: string | null, scopes: ScopeMastery[]) {
  const hash = catalogHash();
  for (const scope of scopes) {
    const id = randomUUID();
    await query(
      `INSERT INTO card_mastery_snapshot (
         id, user_id, scope_kind, scope_id, local_date, trigger, session_id, catalog_hash, total_cards,
         unseen_count, attempted_count, familiar_count, reliable_count, durable_count, due_count,
         mean_retrievability, standing, desired_retention
       ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,0.9)`,
      [
        id,
        userId,
        scope.scopeKind,
        scope.scopeId,
        localDate,
        trigger,
        sessionId,
        hash,
        scope.totalCards,
        scope.unseenCount,
        scope.attemptedCount,
        scope.familiarCount,
        scope.reliableCount,
        scope.durableCount,
        scope.dueCount,
        scope.meanRetrievability,
        scope.standing,
      ],
    );
    await query(
      `INSERT INTO card_mastery_current (
         user_id, scope_kind, scope_id, snapshot_id, captured_at, catalog_hash, total_cards,
         unseen_count, attempted_count, familiar_count, reliable_count, durable_count, due_count,
         mean_retrievability, standing, desired_retention, updated_at
       ) VALUES ($1,$2,$3,$4,NOW(),$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,0.9,NOW())
       ON CONFLICT (user_id, scope_kind, scope_id) DO UPDATE SET
         snapshot_id = EXCLUDED.snapshot_id,
         captured_at = EXCLUDED.captured_at,
         catalog_hash = EXCLUDED.catalog_hash,
         total_cards = EXCLUDED.total_cards,
         unseen_count = EXCLUDED.unseen_count,
         attempted_count = EXCLUDED.attempted_count,
         familiar_count = EXCLUDED.familiar_count,
         reliable_count = EXCLUDED.reliable_count,
         durable_count = EXCLUDED.durable_count,
         due_count = EXCLUDED.due_count,
         mean_retrievability = EXCLUDED.mean_retrievability,
         standing = EXCLUDED.standing,
         updated_at = NOW()`,
      [
        userId,
        scope.scopeKind,
        scope.scopeId,
        id,
        hash,
        scope.totalCards,
        scope.unseenCount,
        scope.attemptedCount,
        scope.familiarCount,
        scope.reliableCount,
        scope.durableCount,
        scope.dueCount,
        scope.meanRetrievability,
        scope.standing,
      ],
    );
  }
}

export async function readHistory(userId: string, scopeKind: string, scopeId: string) {
  const result = await query<{
    captured_at: Date | string;
    local_date: string;
    mean_retrievability: number | null;
    standing: string;
    unseen_count: number;
    attempted_count: number;
    familiar_count: number;
    reliable_count: number;
    durable_count: number;
  }>(
    `SELECT captured_at, local_date, mean_retrievability, standing, unseen_count, attempted_count, familiar_count, reliable_count, durable_count
     FROM card_mastery_snapshot
     WHERE user_id = $1 AND scope_kind = $2 AND scope_id = $3
     ORDER BY captured_at ASC
     LIMIT 60`,
    [userId, scopeKind, scopeId],
  );
  return result.rows.map((row) => ({
    capturedAt: String(row.captured_at),
    localDate: String(row.local_date).slice(0, 10),
    meanRetrievability: row.mean_retrievability,
    standing: row.standing,
    unseenCount: row.unseen_count,
    attemptedCount: row.attempted_count,
    familiarCount: row.familiar_count,
    reliableCount: row.reliable_count,
    durableCount: row.durable_count,
  }));
}

export type { ClusterId };
