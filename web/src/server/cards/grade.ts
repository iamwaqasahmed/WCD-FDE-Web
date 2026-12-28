import type { CardFile, CardResponse, GateChoice } from "@/content/cards/types";

export type GradeResult = {
  correct: boolean;
  criticalMiss: boolean;
  rating: 1 | 2 | 3 | 4;
  partial: boolean;
};

export function gradeResponse(card: CardFile, response: CardResponse, askedRating?: number): GradeResult {
  if (card.type === "recall") {
    const rating = asRating(askedRating) ?? 3;
    return { correct: rating >= 2, criticalMiss: false, rating, partial: rating === 2 };
  }
  if (card.type === "vignette") {
    const choiceId = "choiceId" in response ? response.choiceId : "";
    const correct = choiceId === card.correctChoiceId;
    return withAsked(correct, false, askedRating);
  }
  if (card.type === "go_pause_refuse") {
    const choice = "choice" in response ? response.choice : ("" as GateChoice);
    const correct = choice === card.correct;
    const went = choice === "go" || choice === "proceed";
    return withAsked(correct, Boolean(card.criticalIfGo && went && !correct), askedRating);
  }
  if (card.type === "spot_weak_work") {
    const choiceId = "choiceId" in response ? response.choiceId : "";
    return withAsked(choiceId === card.correctChoiceId, false, askedRating);
  }
  if (card.type === "sequence") {
    const order = "order" in response ? response.order : [];
    const exact = order.length === card.correctOrder.length && order.every((id, index) => id === card.correctOrder[index]);
    const depsHold = card.dependencies.every(([before, after]) => order.indexOf(before) < order.indexOf(after) && order.includes(before) && order.includes(after));
    if (exact) return withAsked(true, false, askedRating);
    if (depsHold) return { correct: true, criticalMiss: false, rating: 2, partial: true };
    return { correct: false, criticalMiss: false, rating: 1, partial: false };
  }
  const pairs = "pairs" in response ? response.pairs : [];
  const hits = card.pairs.filter((pair) => pairs.some((item) => item.leftId === pair.id && item.rightId === pair.id)).length;
  if (hits === card.pairs.length) return withAsked(true, false, askedRating);
  if (hits > 0) return { correct: true, criticalMiss: false, rating: 2, partial: true };
  return { correct: false, criticalMiss: false, rating: 1, partial: false };
}

function withAsked(correct: boolean, criticalMiss: boolean, askedRating?: number): GradeResult {
  if (!correct) return { correct: false, criticalMiss, rating: 1, partial: false };
  const rating = asRating(askedRating);
  if (rating && rating >= 2) return { correct: true, criticalMiss: false, rating, partial: rating === 2 };
  return { correct: true, criticalMiss: false, rating: 3, partial: false };
}

function asRating(value: number | undefined): 1 | 2 | 3 | 4 | null {
  if (value === 1 || value === 2 || value === 3 || value === 4) return value;
  return null;
}
