export type StartChoiceId = "ready" | "floor" | "topic" | "story" | "engagement" | "cards";

export type StartChoice = {
  id: StartChoiceId;
  label: string;
  result: string;
  href: string;
  action: string;
};

export const startChoices: StartChoice[] = [
  {
    id: "ready",
    label: "I can already use Python, SQL, and Git.",
    result: "Start with the profession topic, then choose Story or Rehearsal when you want the sequence or the work.",
    href: "/topics/t01",
    action: "Open T01",
  },
  {
    id: "floor",
    label: "I need the floor first.",
    result: "Read the prep topics before engineering foundations or Day 1. Nothing is locked.",
    href: "/topics/p01",
    action: "Open P01",
  },
  {
    id: "topic",
    label: "I want one topic.",
    result: "Open Topics. Search, or browse a cluster. Any topic can be first.",
    href: "/topics",
    action: "Open Topics",
  },
  {
    id: "story",
    label: "I want the story.",
    result: "Begin Live Before Ramadan, one forward deployed engineer from the first sentence to the last handover.",
    href: "/story",
    action: "Open Story",
  },
  {
    id: "engagement",
    label: "I want to do the rehearsal.",
    result: "Read how the simulated rehearsal works, then continue the twenty days.",
    href: "/simulation",
    action: "Open Rehearsal",
  },
  {
    id: "cards",
    label: "I want to practice the decisions.",
    result: "Open Cards. A sitting is short. Topics, Story, and the rehearsal stay separate. Nothing is locked.",
    href: "/cards",
    action: "Open Cards",
  },
];
