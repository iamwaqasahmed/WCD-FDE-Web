export type ProductId = "topics" | "story" | "rehearsal" | "cards";

export type ProductContract = {
  id: ProductId;
  name: string;
  job: string;
  promise: string;
  limit: string;
  audience: string;
  time: string;
  href: string;
  startHref: string;
  startLabel: string;
};

export const siteName = "Forward Deployed Engineering";

export const professionLine =
  "A forward deployed engineer sits with one client, finds what is actually true, builds the smallest system that can work, and leaves something the client can run.";

export const products: Record<ProductId, ProductContract> = {
  topics: {
    id: "topics",
    name: "Topics",
    job: "Open any topic a forward deployed engineer must know.",
    promise: "After a topic, you can make that topic's decision: what to do, what to refuse, and what evidence would change the decision.",
    limit: "Reading the topics does not by itself make you an FDE. The story and the rehearsal are separate ways to learn.",
    audience: "Anyone who wants one topic now, or a self-paced path through the profession.",
    time: "Skim a topic in 15 to 20 minutes. Full study is 60 to 90 minutes.",
    href: "/topics",
    startHref: "/topics/t01",
    startLabel: "Open T01",
  },
  story: {
    id: "story",
    name: "Story",
    job: "Read Live Before Ramadan, one forward deployed engineer from the first sentence to the last handover.",
    promise: "You can retell the engagement, name the decisions that changed it, and apply the same test to a new client.",
    limit: "The story teaches judgment. It does not do the rehearsal for you, and it does not replace Topics.",
    audience: "A reader who learns by following a novel.",
    time: "A sitting is 12 to 20 minutes. The whole engagement is a book, not a set of lessons.",
    href: "/story",
    startHref: "/story/the-sentence-on-the-slide",
    startLabel: "Begin the story",
  },
  rehearsal: {
    id: "rehearsal",
    name: "Simulated Rehearsal",
    job: "Read how the rehearsal works, then continue the twenty-day engagement.",
    promise: "You practice discovery, measurement, build, evaluation, hardening, and handover against simulated files and checks.",
    limit: "This is not a real client, a team, or a job. Each morning already contains its own lesson.",
    audience: "A learner who wants to do the work, not only read about it.",
    time: "A rehearsal day takes several hours, depending on background.",
    href: "/simulation",
    startHref: "/lessons/w01-d01",
    startLabel: "Start Day 1",
  },
  cards: {
    id: "cards",
    name: "Cards",
    job: "Play the decisions a forward deployed engineer must make, one card at a time.",
    promise: "After a sitting, you can name the decision, say what you would refuse, and read why that call holds.",
    limit: "Cards teach the decision through play. They do not replace the full topic, the story, or the rehearsal. A correct card is not a passed day.",
    audience: "A learner who wants a short sitting that checks whether a decision is actually available.",
    time: "A sitting is 12 to 20 minutes. A short sitting is 8 cards. Today's hand is 12 cards.",
    href: "/cards",
    startHref: "/cards",
    startLabel: "Sit today's hand",
  },
};

export const productList = [products.topics, products.story, products.rehearsal, products.cards];

export const simulationRuntime = {
  named: "Python 3.12 or newer on the machine that runs the checks",
  hostedBlocked:
    "This hosted site cannot run interviews or checks. The rehearsal currently requires local Python 3.12.",
  localReady: "On this machine, interviews and checks can run when Python 3.12 is installed.",
};
