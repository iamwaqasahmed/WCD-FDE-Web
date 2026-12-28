import type {
  CardBase,
  CardChoice,
  ClusterId,
  GateCard,
  GateChoice,
  HuntCard,
  MatchCard,
  PlayMode,
  RecallCard,
  SequenceCard,
  TeachBlock,
  VignetteCard,
} from "./types";
import { gateModes, huntModes, matchModes, sittingModes } from "./types";

type Common = {
  cardId: string;
  topicSlug: string;
  clusterId: ClusterId;
  title: string;
  prompt: string;
  explanation: string;
  nearMiss: string;
  teach: TeachBlock;
  difficulty?: CardBase["difficulty"];
  modes?: PlayMode[];
};

function base(input: Common, type: CardBase["type"], modes: PlayMode[]): CardBase {
  return {
    cardId: input.cardId,
    type,
    topicSlug: input.topicSlug,
    clusterId: input.clusterId,
    deckId: input.clusterId,
    status: "ready",
    fixture: false,
    title: input.title,
    prompt: input.prompt,
    explanation: input.explanation,
    nearMiss: input.nearMiss,
    teach: input.teach,
    topicHref: `/topics/${input.topicSlug}`,
    modes: input.modes ?? modes,
    difficulty: input.difficulty ?? "core",
  };
}

export function recallCard(input: Common & { answer: string }): RecallCard {
  return { ...base(input, "recall", sittingModes), type: "recall", answer: input.answer };
}

export function vignetteCard(
  input: Common & {
    packet: VignetteCard["packet"];
    choices: CardChoice[];
    correctChoiceId: string;
    distractorNotes: Record<string, string>;
  },
): VignetteCard {
  return {
    ...base(input, "vignette", sittingModes),
    type: "vignette",
    packet: input.packet,
    choices: input.choices,
    correctChoiceId: input.correctChoiceId,
    distractorNotes: input.distractorNotes,
  };
}

export function gateCard(
  input: Common & {
    situation: string;
    gates?: GateChoice[];
    correct: GateChoice;
    criticalIfGo?: boolean;
    why: GateCard["why"];
  },
): GateCard {
  return {
    ...base(input, "go_pause_refuse", gateModes),
    type: "go_pause_refuse",
    situation: input.situation,
    gates: input.gates ?? ["go", "pause", "refuse"],
    correct: input.correct,
    criticalIfGo: input.criticalIfGo ?? true,
    why: input.why,
  };
}

export function huntCard(
  input: Common & {
    artifact: HuntCard["artifact"];
    choices: CardChoice[];
    correctChoiceId: string;
    strongerMove: string;
  },
): HuntCard {
  return {
    ...base(input, "spot_weak_work", huntModes),
    type: "spot_weak_work",
    artifact: input.artifact,
    choices: input.choices,
    correctChoiceId: input.correctChoiceId,
    strongerMove: input.strongerMove,
  };
}

export function sequenceCard(
  input: Common & {
    items: SequenceCard["items"];
    correctOrder: string[];
    dependencies: [string, string][];
  },
): SequenceCard {
  return {
    ...base(input, "sequence", sittingModes),
    type: "sequence",
    items: input.items,
    correctOrder: input.correctOrder,
    dependencies: input.dependencies,
  };
}

export function matchCard(input: Common & { pairs: MatchCard["pairs"] }): MatchCard {
  return { ...base(input, "match", matchModes), type: "match", pairs: input.pairs };
}
