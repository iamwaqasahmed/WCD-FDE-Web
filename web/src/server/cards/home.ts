import { cardCatalog, cardsForTopic, catalogTopics } from "@/content/cards/catalog";
import { products } from "@/content/products";
import { readDay } from "./day-store";
import { ensureLearner, learnerDay } from "./learner-store";
import { computeMastery, readEvidence, readHistory } from "./mastery";
import { currentPlay } from "./play";
import { ensureQuests, weakestCluster } from "./quests";
import { readOpenSession } from "./session-store";
import { readStates } from "./state-store";
import { readBests, readWeek } from "./week-store";

export async function cardsHome(userId: string, timezone?: string) {
  const learner = await ensureLearner(userId, timezone);
  const day = learnerDay(learner);
  const states = await readStates(userId);
  const evidence = await readEvidence(userId);
  const mastery = computeMastery(states, new Date(), evidence);
  const today = await readDay(userId, day.localDate);
  const week = await readWeek(userId, day.weekStart);
  const quests = await ensureQuests(userId, day.localDate, weakestCluster(mastery.clusters));
  const open = await readOpenSession(userId);
  const due = states.filter((row) => row.dueAt.getTime() <= Date.now()).length;
  const stillLearning = states.filter((row) => row.lastCorrect === false || row.state !== 2).length;
  return {
    product: products.cards,
    learner,
    day: { ...day, ...today },
    week,
    quests,
    due,
    stillLearning,
    newRemaining: Math.max(0, learner.newCardsPerDay - today.new_introduced),
    openSession: open ? await currentPlay(userId, open.id) : null,
    mastery,
    decks: cardCatalog.map((deck) => ({
      deckId: deck.deckId,
      title: deck.title,
      cardCount: deck.cards.length,
      topicHref: deck.topicHref,
      written: deck.cards.length > 0,
    })),
    topics: catalogTopics().map((topic) => ({
      ...topic,
      cardCount: states.filter((row) => row.topicSlug === topic.slug).length,
      hasCards: cardsForTopic(topic.slug).length > 0,
    })),
    bests: await readBests(userId),
    firstRun: states.length === 0 && !learner.diagnosticDone,
  };
}

export async function cardsMap(userId: string) {
  const home = await cardsHome(userId);
  return { mastery: home.mastery, firstRun: home.firstRun, decks: home.decks };
}

export async function cardsHistory(userId: string, scopeKind: string, scopeId: string) {
  return { history: await readHistory(userId, scopeKind, scopeId) };
}
