import { topicClusterNav } from "@/content/product-nav";
import { findTopic, topicPages } from "@/content/topics";
import { authoredCards } from "./topics";
import { clusterIds, type CardDeck, type CardFile, type ClusterId } from "./types";

export const cardCatalog: CardDeck[] = topicClusterNav.map((item) => {
  const cards = authoredCards.filter((card) => card.clusterId === item.id);
  const first =
    topicPages.find((page) => page.slug === cards[0]?.topicSlug) ??
    topicPages.find((page) => page.cluster === item.cluster || page.kind === item.id);
  return {
    deckId: item.id as ClusterId,
    clusterId: item.id as ClusterId,
    title: item.label,
    topicHref: first ? `/topics/${first.slug}` : "/topics",
    cards,
  };
});

export function allCards(): CardFile[] {
  return authoredCards;
}

export function findCard(cardId: string): CardFile | undefined {
  return authoredCards.find((card) => card.cardId === cardId);
}

export function findDeck(deckId: string): CardDeck | undefined {
  return cardCatalog.find((deck) => deck.deckId === deckId);
}

export function isClusterId(value: string | null | undefined): value is ClusterId {
  return Boolean(value && clusterIds.includes(value as ClusterId));
}

export function cardsForTopic(topicSlug: string): CardFile[] {
  return authoredCards.filter((card) => card.topicSlug === topicSlug);
}

export function cardsForCluster(clusterId: ClusterId): CardFile[] {
  return authoredCards.filter((card) => card.clusterId === clusterId);
}

export function catalogTopics() {
  const slugs = new Set<string>();
  for (const page of topicPages) {
    if (page.kind === "core" || page.kind === "prep" || page.kind === "context") slugs.add(page.slug);
  }
  return [...slugs].map((slug) => {
    const page = findTopic(slug);
    return {
      slug,
      id: page?.id ?? slug.toUpperCase(),
      title: page?.title ?? slug,
      clusterId: clusterForTopic(slug),
    };
  });
}

export function clusterForTopic(slug: string): ClusterId {
  const page = findTopic(slug);
  if (!page) return "profession";
  if (page.kind === "prep") return "prep";
  if (page.kind === "context") return "context";
  const nav = topicClusterNav.find((item) => item.cluster === page.cluster);
  return (nav?.id as ClusterId) ?? "profession";
}

export function catalogHash(cards: CardFile[] = authoredCards): string {
  return cards
    .map((card) => card.cardId)
    .sort()
    .join("|");
}

export function publicCard(card: CardFile) {
  const shared = {
    cardId: card.cardId,
    type: card.type,
    topicSlug: card.topicSlug,
    clusterId: card.clusterId,
    fixture: card.fixture,
    title: card.title,
    prompt: card.prompt,
    topicHref: card.topicHref,
    difficulty: card.difficulty,
  };
  if (card.type === "recall") return shared;
  if (card.type === "vignette") {
    return { ...shared, packet: card.packet, choices: card.choices };
  }
  if (card.type === "go_pause_refuse") {
    return { ...shared, situation: card.situation, gates: card.gates };
  }
  if (card.type === "spot_weak_work") {
    return { ...shared, artifact: card.artifact, choices: card.choices };
  }
  if (card.type === "sequence") {
    return { ...shared, items: shuffle(card.items, card.cardId) };
  }
  return {
    ...shared,
    left: card.pairs.map((pair) => ({ id: pair.id, text: pair.left })),
    right: shuffle(
      card.pairs.map((pair) => ({ id: pair.id, text: pair.right })),
      `${card.cardId}-right`,
    ),
  };
}

export function revealedCard(card: CardFile) {
  return {
    ...publicCard(card),
    explanation: card.explanation,
    nearMiss: card.nearMiss,
    teach: card.teach,
    answer: card.type === "recall" ? card.answer : null,
    correctChoiceId: card.type === "vignette" || card.type === "spot_weak_work" ? card.correctChoiceId : null,
    distractorNotes: card.type === "vignette" ? card.distractorNotes : null,
    correct: card.type === "go_pause_refuse" ? card.correct : null,
    why: card.type === "go_pause_refuse" ? card.why : null,
    strongerMove: card.type === "spot_weak_work" ? card.strongerMove : null,
    correctOrder: card.type === "sequence" ? card.correctOrder : null,
    pairs: card.type === "match" ? card.pairs : null,
  };
}

function shuffle<T>(items: T[], seed: string): T[] {
  const next = [...items];
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  for (let i = next.length - 1; i > 0; i -= 1) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
