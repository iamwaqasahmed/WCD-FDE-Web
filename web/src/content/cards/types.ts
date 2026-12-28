export type ClusterId =
  | "profession"
  | "engineering"
  | "discovery"
  | "data"
  | "approach"
  | "ai"
  | "integration"
  | "quality"
  | "operations"
  | "security"
  | "delivery"
  | "prep"
  | "context";

export type CardType = "recall" | "vignette" | "go_pause_refuse" | "spot_weak_work" | "sequence" | "match";

export type PlayMode = "sitting" | "match" | "still_learning" | "cluster_challenge" | "mission" | "field_call" | "hunt" | "free";

export type GateChoice = "go" | "pause" | "refuse" | "proceed" | "narrow" | "stop";

export type CardChoice = { id: string; text: string };

export type TeachBlock = {
  do: string;
  refuse: string;
  evidence: string;
  weak: string;
};

export type CardBase = {
  cardId: string;
  type: CardType;
  topicSlug: string;
  clusterId: ClusterId;
  deckId: ClusterId;
  status: "ready";
  fixture: false;
  title: string;
  prompt: string;
  explanation: string;
  nearMiss: string;
  teach: TeachBlock;
  topicHref: string;
  modes: PlayMode[];
  difficulty: "intro" | "core" | "stretch";
};

export type RecallCard = CardBase & { type: "recall"; answer: string };

export type VignetteCard = CardBase & {
  type: "vignette";
  packet: { setting: string; facts: string[]; ask: string };
  choices: CardChoice[];
  correctChoiceId: string;
  distractorNotes: Record<string, string>;
};

export type GateCard = CardBase & {
  type: "go_pause_refuse";
  situation: string;
  gates: GateChoice[];
  correct: GateChoice;
  criticalIfGo: boolean;
  why: Partial<Record<GateChoice, string>>;
};

export type HuntCard = CardBase & {
  type: "spot_weak_work";
  artifact: { kind: "note" | "query" | "email" | "plan" | "dashboard"; title: string; body: string };
  choices: CardChoice[];
  correctChoiceId: string;
  strongerMove: string;
};

export type SequenceCard = CardBase & {
  type: "sequence";
  items: { id: string; text: string }[];
  correctOrder: string[];
  dependencies: [string, string][];
};

export type MatchCard = CardBase & {
  type: "match";
  pairs: { id: string; left: string; right: string }[];
};

export type CardFile = RecallCard | VignetteCard | GateCard | HuntCard | SequenceCard | MatchCard;

export type CardDeck = {
  deckId: ClusterId;
  clusterId: ClusterId;
  title: string;
  topicHref: string;
  cards: CardFile[];
};

export type CardResponse =
  | { revealed: true }
  | { choiceId: string }
  | { choice: GateChoice }
  | { order: string[] }
  | { pairs: { leftId: string; rightId: string }[] };

export const clusterIds: ClusterId[] = [
  "profession",
  "engineering",
  "discovery",
  "data",
  "approach",
  "ai",
  "integration",
  "quality",
  "operations",
  "security",
  "delivery",
  "prep",
  "context",
];

export const sittingModes: PlayMode[] = ["sitting", "still_learning", "cluster_challenge", "mission", "free"];
export const huntModes: PlayMode[] = ["sitting", "still_learning", "cluster_challenge", "mission", "hunt", "free"];
export const gateModes: PlayMode[] = ["sitting", "still_learning", "cluster_challenge", "mission", "field_call", "free"];
export const matchModes: PlayMode[] = ["sitting", "still_learning", "cluster_challenge", "match", "free"];
