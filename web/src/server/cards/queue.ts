import { allCards, cardsForCluster, cardsForTopic, findCard } from "@/content/cards/catalog";
import type { CardFile, ClusterId, PlayMode } from "@/content/cards/types";
import { retrievability } from "./fsrs";
import type { CardStateRow } from "./state-store";

export type QueueItem = {
  cardId: string;
  kind: "new" | "review" | "practice";
  reason: string;
  affectsFsrs: boolean;
};

const diagnosticSlugs = ["t01", "t05", "t13", "t26", "t45", "t53", "t17", "t35"];

export function buildQueue(input: {
  mode: string;
  queueKind?: string | null;
  topicSlug?: string | null;
  clusterId?: string | null;
  states: CardStateRow[];
  now: Date;
  newRemaining: number;
  limit: number;
}): QueueItem[] {
  const pool = poolFor(input);
  const byId = new Map(input.states.map((row) => [row.cardId, row]));
  const due = pool
    .filter((card) => {
      const state = byId.get(card.cardId);
      return state && state.dueAt.getTime() <= input.now.getTime();
    })
    .sort((a, b) => rankDue(byId.get(a.cardId)!, input.now) - rankDue(byId.get(b.cardId)!, input.now));
  const learning = due.filter((card) => (byId.get(card.cardId)?.state ?? 0) !== 2);
  const reviews = due.filter((card) => (byId.get(card.cardId)?.state ?? 0) === 2);
  const unseen = breadthFirst(pool.filter((card) => !byId.has(card.cardId)), input.states);
  const weak = pool.filter((card) => {
    const state = byId.get(card.cardId);
    return state && (state.lastCorrect === false || state.state !== 2);
  });

  if (input.queueKind === "diagnostic") {
    const picked = diagnosticSlugs
      .map((slug) => pool.find((card) => card.topicSlug === slug) ?? allCards().find((card) => card.topicSlug === slug))
      .filter((card): card is CardFile => Boolean(card));
    return take(picked, Math.max(8, Math.min(input.limit, 12)), "new", "new", true);
  }
  if (input.mode === "still_learning") {
    return take(weak, input.limit, "review", "still-learning", true);
  }
  if (input.mode === "field_call") {
    return take(
      shuffle(pool.filter((card) => card.type === "go_pause_refuse")),
      input.limit,
      "review",
      "field-call",
      true,
    );
  }
  if (input.mode === "hunt") {
    const seenTopics = new Set(input.states.map((row) => row.topicSlug));
    const hunts = pool.filter((card) => card.type === "spot_weak_work" && (seenTopics.has(card.topicSlug) || !byId.has(card.cardId)));
    return take(shuffle(hunts), input.limit, "review", "hunt", true);
  }
  if (input.mode === "match") {
    return take(shuffle(pool.filter((card) => card.type === "match")), 6, "practice", "match", false);
  }
  if (input.mode === "cluster_challenge") {
    const mixed = interleave([...learning, ...reviews, ...unseen.slice(0, input.newRemaining), ...pool], input.limit);
    return mixed.map((card) => {
      const state = byId.get(card.cardId);
      const dueNow = Boolean(state && state.dueAt.getTime() <= input.now.getTime());
      const isNew = !state;
      return {
        cardId: card.cardId,
        kind: isNew ? "new" : dueNow ? "review" : "practice",
        reason: "challenge",
        affectsFsrs: isNew || dueNow,
      };
    });
  }
  if (input.mode === "free" || input.queueKind === "deck" || input.queueKind === "topic") {
    return shuffle(pool)
      .slice(0, input.limit)
      .map((card) => {
        const state = byId.get(card.cardId);
        const dueNow = Boolean(state && state.dueAt.getTime() <= input.now.getTime());
        return {
          cardId: card.cardId,
          kind: !state ? "new" : dueNow ? "review" : "practice",
          reason: "free",
          affectsFsrs: Boolean(!state || dueNow),
        };
      });
  }

  const items: QueueItem[] = [];
  push(items, learning, "review", "due", true);
  push(items, reviews, "review", "due", true);
  const weakExtra = weak.filter((card) => !items.some((item) => item.cardId === card.cardId)).slice(0, 3);
  push(items, weakExtra, "review", "weak", true);
  const room = Math.max(0, input.limit - items.length);
  const newCap = due.length >= 10 ? Math.min(2, input.newRemaining) : input.newRemaining;
  push(items, unseen.slice(0, Math.min(newCap, room)), "new", "new", true);
  return interleaveItems(items).slice(0, input.limit);
}

function poolFor(input: { topicSlug?: string | null; clusterId?: string | null }): CardFile[] {
  if (input.topicSlug) return cardsForTopic(input.topicSlug);
  if (input.clusterId) return cardsForCluster(input.clusterId as ClusterId);
  return allCards();
}

function breadthFirst(unseen: CardFile[], states: CardStateRow[]): CardFile[] {
  const seenTopics = new Set(states.map((row) => row.topicSlug));
  const firstPass: CardFile[] = [];
  const deepen: CardFile[] = [];
  const usedTopics = new Set<string>();
  for (const card of unseen) {
    if (!seenTopics.has(card.topicSlug) && !usedTopics.has(card.topicSlug)) {
      firstPass.push(card);
      usedTopics.add(card.topicSlug);
    } else {
      deepen.push(card);
    }
  }
  return [...spreadClusters(firstPass), ...deepen];
}

function spreadClusters(cards: CardFile[]): CardFile[] {
  const buckets = new Map<string, CardFile[]>();
  for (const card of cards) {
    const list = buckets.get(card.clusterId) ?? [];
    list.push(card);
    buckets.set(card.clusterId, list);
  }
  const out: CardFile[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const list of buckets.values()) {
      const next = list.shift();
      if (!next) continue;
      out.push(next);
      added = true;
    }
  }
  return out;
}

function rankDue(state: CardStateRow, now: Date) {
  return retrievability(state.stability, state.lastReviewAt, now);
}

function take(cards: CardFile[], limit: number, kind: QueueItem["kind"], reason: string, affectsFsrs: boolean): QueueItem[] {
  return cards.slice(0, limit).map((card) => {
    const dueKind = kind === "review" ? "review" : kind;
    return { cardId: card.cardId, kind: dueKind, reason, affectsFsrs };
  });
}

function push(items: QueueItem[], cards: CardFile[], kind: QueueItem["kind"], reason: string, affectsFsrs: boolean) {
  for (const card of cards) {
    if (items.some((item) => item.cardId === card.cardId)) continue;
    items.push({ cardId: card.cardId, kind, reason, affectsFsrs });
  }
}

function interleave(cards: CardFile[], limit: number): CardFile[] {
  const seen = new Set<string>();
  const unique = cards.filter((card) => {
    if (seen.has(card.cardId)) return false;
    seen.add(card.cardId);
    return true;
  });
  return unique.slice(0, limit);
}

function interleaveItems(items: QueueItem[]): QueueItem[] {
  const buckets = new Map<string, QueueItem[]>();
  for (const item of items) {
    const cluster = findCard(item.cardId)?.clusterId ?? "profession";
    const list = buckets.get(cluster) ?? [];
    list.push(item);
    buckets.set(cluster, list);
  }
  const out: QueueItem[] = [];
  let added = true;
  while (added) {
    added = false;
    for (const list of buckets.values()) {
      const next = list.shift();
      if (!next) continue;
      out.push(next);
      added = true;
    }
  }
  return out;
}

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function whyCopy(reason: string, card: CardFile, lastSeenDays?: number | null): string {
  if (reason === "due") {
    return lastSeenDays != null
      ? `This card is due. You last saw it ${lastSeenDays} day${lastSeenDays === 1 ? "" : "s"} ago.`
      : "This card is due.";
  }
  if (reason === "weak") return `${card.clusterId} is one of your weaker clusters right now.`;
  if (reason === "new") return `New card from ${card.topicSlug.toUpperCase()}.`;
  if (reason === "retry") return "You missed this earlier in the sitting. Trying it again now is the useful retry.";
  if (reason === "challenge") return `Cluster challenge card from ${card.topicSlug.toUpperCase()}.`;
  if (reason === "match") return "Match warm-up. This round does not change the review schedule.";
  if (reason === "free") return `You chose ${card.topicSlug.toUpperCase()}.`;
  if (reason === "still-learning") return "This card is still learning. A clean retrieval now is the useful repair.";
  if (reason === "field-call") {
    const gates = card.type === "go_pause_refuse" ? card.gates.join(", ") : "go, pause, or refuse";
    return `Field call. Choose ${gates}.`;
  }
  if (reason === "hunt") return "Inspect the artifact and name the weak move.";
  return `Card from ${card.topicSlug.toUpperCase()}.`;
}

export type { PlayMode };
