export type ProductId = "topics" | "story" | "rehearsal" | "cards";

export type ProductRole = "course" | "library" | "practice" | "optional";

export type ProductContract = {
  id: ProductId;
  name: string;
  role: ProductRole;
  roleLabel: string;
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

export const schoolPath =
  "Start Day 1 of the Simulated Rehearsal. Open Topics when a morning uses an idea. Use Cards after a topic. Story is optional reading.";

export const products: Record<ProductId, ProductContract> = {
  rehearsal: {
    id: "rehearsal",
    name: "Simulated Rehearsal",
    role: "course",
    roleLabel: "The course",
    job: "Continue the twenty-day engagement with the fictional Al-Waha Health Cluster.",
    promise: "You practice discovery, measurement, build, evaluation, hardening, and handover against simulated files and checks.",
    limit: "This is not a real client, a team, a job, or a certificate. Hosted checks do not run on Vercel. Local Python 3.12 is required to finish a day.",
    audience: "A learner who can already use a terminal and Python, and who wants to do the work.",
    time: "A rehearsal day takes several hours, depending on background.",
    href: "/simulation",
    startHref: "/lessons/w01-d01",
    startLabel: "Start Day 1",
  },
  topics: {
    id: "topics",
    name: "Topics",
    role: "library",
    roleLabel: "The library",
    job: "Open any topic a forward deployed engineer must know.",
    promise: "After a topic, you can make that topic's decision: what to do, what to refuse, and what evidence would change the decision.",
    limit: "Reading the topics does not by itself make you an FDE. Open a topic when a rehearsal morning uses the idea.",
    audience: "Anyone who wants one topic now, or lookup beside the rehearsal.",
    time: "Skim a topic in 15 to 20 minutes. Full study is 60 to 90 minutes.",
    href: "/topics",
    startHref: "/topics/t01",
    startLabel: "Open T01",
  },
  cards: {
    id: "cards",
    name: "Cards",
    role: "practice",
    roleLabel: "Retrieval practice",
    job: "Play the decisions a forward deployed engineer must make, one card at a time.",
    promise: "After a sitting, you can name the decision, say what you would refuse, and read why that call holds.",
    limit: "Cards do not replace the full topic or the rehearsal. A correct card is not a passed day.",
    audience: "A learner who wants a short sitting after a topic or a morning.",
    time: "A sitting is 12 to 20 minutes. A short sitting is 8 cards. Today's hand is 12 cards.",
    href: "/cards",
    startHref: "/cards",
    startLabel: "Sit today's hand",
  },
  story: {
    id: "story",
    name: "Story",
    role: "optional",
    roleLabel: "Optional reading",
    job: "Read Live Before Ramadan, one forward deployed engineer from the first sentence to the last handover.",
    promise: "You can retell that engagement and name the decisions that changed it.",
    limit: "The story is a different fictional client. It does not do the rehearsal, and it can spoil discovery if you read it first.",
    audience: "A reader who wants optional narrative after, or beside, the work.",
    time: "A sitting is longer than 12 to 20 minutes. The whole engagement is a book, not a set of lessons.",
    href: "/story",
    startHref: "/story/the-sentence-on-the-slide",
    startLabel: "Begin the story",
  },
};

export const productList = [products.rehearsal, products.topics, products.cards, products.story];

export const simulationRuntime = {
  named: "Python 3.12 or newer on the machine that runs the checks",
  hostedBlocked:
    "This hosted site cannot run interviews or checks. The rehearsal currently requires local Python 3.12.",
  localReady: "On this machine, interviews and checks can run when Python 3.12 is installed.",
};
