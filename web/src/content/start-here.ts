export type StartChoiceId = "ready" | "floor" | "topic" | "book" | "engagement";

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
    result: "Start with the profession topic, or open Complete Path if you want the full apprenticeship.",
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
    result: "Open the Field Library. Search, or browse a cluster. Any topic can be first.",
    href: "/topics",
    action: "Open the library",
  },
  {
    id: "book",
    label: "I want the book.",
    result: "Read the front matter, then Chapter 1 as a core read. Later chapters stay open.",
    href: "/book",
    action: "Open the book",
  },
  {
    id: "engagement",
    label: "I want to do the engagement.",
    result: "Read the client briefing, then start Day 1 if this machine can run the checks.",
    href: "/simulation",
    action: "Open the simulation",
  },
];
