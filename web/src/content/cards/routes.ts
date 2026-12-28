export const cardsPath = "/cards";
export const cardsHowPath = "/cards/how-it-works";
export const cardsBinderPath = "/cards/binder";
export const cardsSessionPath = "/cards/session";
export const cardsCompletePath = "/cards/session/complete";
export const cardsStillPath = "/cards/still-learning";
export const cardsMatchPath = "/cards/match";
export const cardsMapPath = "/cards/map";

export function cardsDeckPath(deckId: string) {
  return `/cards/binder/${deckId}`;
}

export function cardsChallengePath(clusterId: string) {
  return `/cards/challenge/${clusterId}`;
}

export function cardsTopicPath(topicSlug: string) {
  return `/cards/map/${topicSlug}`;
}
