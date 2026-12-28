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
    result: "Start Day 1 of the rehearsal. That is the course. Open Topics when a morning uses an idea.",
    href: "/lessons/w01-d01",
    action: "Start Day 1",
  },
  {
    id: "floor",
    label: "I need the floor first.",
    result: "Read the prep topics before Day 1. The rehearsal still needs a terminal and Python 3.12. Later days stay closed until the previous day's checks pass.",
    href: "/topics/p01",
    action: "Open P01",
  },
  {
    id: "topic",
    label: "I want one topic.",
    result: "Open Topics. Search, or browse a cluster. Topics are the library. They are not the course.",
    href: "/topics",
    action: "Open Topics",
  },
  {
    id: "engagement",
    label: "I want to do the rehearsal.",
    result: "Read how the simulated rehearsal works, then start Day 1. Hosted checks do not run on this site. Finishing a day needs local Python 3.12.",
    href: "/simulation",
    action: "Open Rehearsal",
  },
  {
    id: "cards",
    label: "I want to practice the decisions.",
    result: "Open Cards after a topic or a morning. A correct card is not a passed day.",
    href: "/cards",
    action: "Open Cards",
  },
  {
    id: "story",
    label: "I want the optional story.",
    result: "Live Before Ramadan is optional reading about a different fictional client. It can spoil rehearsal discovery if you read it first.",
    href: "/story",
    action: "Open Story",
  },
];
