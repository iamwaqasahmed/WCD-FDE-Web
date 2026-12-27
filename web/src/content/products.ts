export type ProductId = "library" | "book" | "simulation" | "complete";

export type ProductContract = {
  id: ProductId;
  name: string;
  job: string;
  promise: string;
  limit: string;
  audience: string;
  time: string;
  sample: string;
  href: string;
  sampleHref: string;
};

export const siteName = "Forward Deployed Engineering";

export const professionLine =
  "A forward deployed engineer sits with one client, finds what is actually true, builds the smallest system that can work, and leaves something the client can run.";

export const products: Record<ProductId, ProductContract> = {
  library: {
    id: "library",
    name: "Field Library",
    job: "Learn or look up any topic a forward deployed engineer must know.",
    promise: "After a topic, you can make that topic's decision: what to do, what to refuse, and what evidence would change the decision.",
    limit: "Reading 79 topics does not by itself make you an FDE. Performance still needs the simulation or real work.",
    audience: "Anyone who wants one topic now, or a self-paced path through the profession.",
    time: "Skim a topic in 15 to 20 minutes. Full study is 60 to 90 minutes.",
    sample: "T01 and the catalog are free.",
    href: "/topics",
    sampleHref: "/topics/t01",
  },
  book: {
    id: "book",
    name: "The Book",
    job: "Follow one complete professional argument from arrival to handover.",
    promise: "You understand the engagement, and the decisions an FDE makes along the way.",
    limit: "Reading alone does not produce deployable skill. This book is a sequential argument with case vignettes. It is not a novel, and it does not solve the simulation.",
    audience: "A reader who wants the whole story of the work, in order.",
    time: "A core read of one chapter is 35 to 50 minutes. The full chapter is longer. The expert companion is optional.",
    sample: "The preface, how to use this book, the competency model, the lifecycle, and Chapter 1 are free.",
    href: "/book",
    sampleHref: "/lectures/w01-d01?mode=core",
  },
  simulation: {
    id: "simulation",
    name: "Al-Waha Simulation",
    job: "Behave like a forward deployed engineer for twenty mornings with one invented client.",
    promise: "You practice discovery, measurement, build, evaluation, hardening, and handover against simulated files and checks.",
    limit: "This is not a real client, a team, or a job. The book is companion judgment. Each morning already contains its own lesson.",
    audience: "A learner who wants to do the engagement, not only read about it.",
    time: "A simulation day takes several hours, depending on background.",
    sample: "The client briefing and Day 1 background are free. Later packs and solutions stay closed.",
    href: "/simulation",
    sampleHref: "/simulation#client",
  },
  complete: {
    id: "complete",
    name: "Complete Path",
    job: "The full self-paced apprenticeship: library, book, and simulation.",
    promise: "You can look up a topic, follow the whole argument, and do one engagement.",
    limit: "The path suggests a rhythm. It does not lock the book or the library behind simulation days.",
    audience: "A learner who wants every way this site teaches the work.",
    time: "Intensive about 4 weeks. Part-time about 8 to 12 weeks.",
    sample: "The free samples from each product remain open.",
    href: "/path",
    sampleHref: "/start",
  },
};

export const productList = [products.library, products.book, products.simulation, products.complete];

export const simulationRuntime = {
  named: "Python 3.12 or newer on the machine that runs the checks",
  hostedBlocked:
    "This hosted site cannot run interviews or checks. The rehearsal currently requires local Python 3.12. Simulation and Complete Path enrollment stay closed until a buyer can finish Day 1 in the named runtime.",
  localReady: "On this machine, interviews and checks can run when Python 3.12 is installed.",
};

export const completePathRhythm = [
  "If you need the floor, read P01 to P04 first.",
  "Read the matching book chapter as a core read. Do not also read the matching topic as a second textbook.",
  "Open a library topic only when a word or decision is unclear.",
  "Do the simulation morning. The lab contains its own lesson.",
  "Write a short transfer note about your own organization.",
];
