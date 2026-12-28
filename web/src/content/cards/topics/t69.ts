import { matchCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t69-vignette-01",
    topicSlug: "t69",
    clusterId: "delivery",
    title: "Qasr Port arrival without logistics mastery",
    prompt:
      "An FDE arrives at Qasr Port Authority with no logistics background. What must happen before a family is chosen?",
    packet: {
      setting:
        "Parallel case. Qasr Port Authority is invented. These facts belong to Qasr.",
      facts: [
        "The director asks for an AI control tower that optimises berth allocation and clears the backlog this month. That sentence is a claim.",
        "The floor uses slot, dwell, queue, gate, vessel call, and berth window. Cargo urgency already has an owner: the duty controller.",
        "The brochure's dwell and the board's dwell use different start clocks. The system of record for a vessel call is the port call table. The dashboard is a display.",
        "At the night gate a clerk retypes a paper list because the gate screen lags the file.",
      ],
      ask: "What should the first days produce?",
    },
    choices: [
      {
        id: "a",
        text: "Build a day-one prototype in the director's product words, because learning the industry can wait.",
      },
      {
        id: "b",
        text: "Collect nouns and verbs from the floor, watch the work including the night gate, name the controller as owner of urgency, point at the port call table, keep public port statistics as background, and stop family choice until the two dwell clocks are reconciled from files.",
      },
      {
        id: "c",
        text: "Copy the last client's design onto the port, because the method transfers.",
      },
      {
        id: "d",
        text: "Learn only from the kickoff slide and the domain expert, and skip watching the workaround.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Building on the sponsor's product words is the failure. Day-one expertise is not required. Enough knowledge to judge is the bar.",
      c: "The method transfers. The nouns do not. The next client starts a new notebook.",
      d: "A domain expert helps translate. The FDE still watches. Interviews alone miss the workaround.",
    },
    explanation:
      "Learning the industry is the job. Collect the floor's nouns and verbs, watch the work, name domain owners, and stop when knowledge is still too thin to choose an approach family. The floor beats the brochure.",
    nearMiss:
      "Collecting the noun list from the expert while never watching the night gate still misses the workaround the kickoff never used.",
    teach: {
      do: "Write the domain notebook: claim, nouns, verbs, owners, observed path, systems of record, clocks, in-force documents, background, and open questions.",
      refuse:
        "Refuse a day-one build, sponsor-only learning, copied nouns, and a public figure pasted into the baseline.",
      evidence:
        "A watched path, a confirmed noun list, a named owner, a pointed system of record, and reconciled clocks would lift the stop.",
      weak: "A weak engineer performs expertise and chooses RAG or an agent because the industry usually needs one.",
    },
  }),
  recallCard({
    cardId: "t69-recall-01",
    topicSlug: "t69",
    clusterId: "delivery",
    title: "Enough knowledge to judge",
    prompt:
      "What must an FDE learn on a new client floor before choosing an approach family, and when is knowledge still too thin?",
    answer:
      "The FDE collects the floor's nouns and verbs, watches the work, finds domain owners, and questions the status quo. Enough knowledge to judge is the bar. Knowledge is still too thin when core nouns are still only the sponsor's product words, no path has been observed, the owned decision is unnamed, two clocks still disagree, or nobody can point at the system of record. Public background can name institutions and suggest questions. The client's in-force procedure governs today's work. Another client's nouns stay out.",
    explanation:
      "OpenAI's public FDE writing says engineers need not know the industry on day one, and that learning it is the job. The notebook is the evidence that learning happened.",
    nearMiss:
      "Saying the FDE must become a port master before Day 1 confuses encyclopedic mastery with enough knowledge to refuse a family that cannot work.",
    teach: {
      do: "Open the domain notebook before choosing a family. Write the stop if nouns, owners, or the observed path are missing.",
      refuse: "Refuse building while the core nouns are still the sponsor's product words only.",
      evidence:
        "A second sponsor meeting leaves the floor unchanged. A watched path and a pointed system of record change the stop.",
      weak: "A weak engineer treats the org chart's product names as the floor's words.",
    },
    difficulty: "intro",
  }),
  sequenceCard({
    cardId: "t69-sequence-01",
    topicSlug: "t69",
    clusterId: "delivery",
    title: "Order Qasr arrival learning",
    prompt:
      "Put Qasr arrival learning in order, from the sponsor sentence to a family choice.",
    items: [
      {
        id: "a",
        text: "Record the director's control-tower sentence as a claim.",
      },
      {
        id: "b",
        text: "Collect nouns and verbs from people who do the work.",
      },
      {
        id: "c",
        text: "Watch one ordinary path and one exception, including the night gate.",
      },
      {
        id: "d",
        text: "Name owners, systems of record, clocks, and the in-force berth procedure.",
      },
      {
        id: "e",
        text: "Write open questions. Choose a family only when the notebook holds nouns, owners, and the observed path.",
      },
    ],
    correctOrder: ["a", "b", "c", "d", "e"],
    dependencies: [
      ["a", "b"],
      ["b", "c"],
      ["c", "d"],
      ["d", "e"],
    ],
    explanation:
      "The sponsor sentence stays a claim. The floor supplies nouns. Watching finds the workaround. Owners and stores bound the assistant. Family choice waits until those cells are filled.",
    nearMiss:
      "Choosing a family after the noun list, before the two dwell clocks are reconciled, still averages two sincere figures.",
    teach: {
      do: "Claim, collect, watch, name owners and stores, then judge.",
      refuse: "Refuse a family choice while the notebook cells are empty.",
      evidence:
        "Files that reconcile the two dwell clocks would let family choice start.",
      weak: "A weak engineer starts with a model demo on arrival.",
    },
  }),
  matchCard({
    cardId: "t69-match-01",
    topicSlug: "t69",
    clusterId: "delivery",
    title: "Match Qasr domain objects",
    prompt:
      "Match each Qasr domain object to the working meaning an FDE uses on arrival.",
    pairs: [
      {
        id: "p1",
        left: "Noun",
        right: "The floor's name for a thing: slot, dwell, queue, gate, vessel call.",
      },
      {
        id: "p2",
        left: "Verb",
        right: "The floor's name for an act: call, assign, hold, release, notify.",
      },
      {
        id: "p3",
        left: "Domain owner",
        right: "The person who can confirm a noun, a clock, or a decision. At Qasr, the duty controller owns cargo urgency.",
      },
      {
        id: "p4",
        left: "Public background",
        right: "National programs, sector pages, and vendor brochures. Useful for questions. Not the floor.",
      },
      {
        id: "p5",
        left: "Stop",
        right: "Knowledge still too thin: product words only, no watch, no owner, no system of record.",
      },
    ],
    explanation:
      "The sponsor sentence, the noun, the verb, the observed path, the domain owner, the public background, and the stop stay separate. Building on brochure language skips that separation.",
    nearMiss:
      "Treating the dashboard as the system of record confuses a display with the port call table.",
    teach: {
      do: "Write the floor's word, the sponsor's word if it differs, and the system that holds the fact.",
      refuse: "Refuse treating a public figure or a national slogan as the floor.",
      evidence:
        "Watching the clerk retype the paper list confirms a noun the kickoff never used.",
      weak: "A weak engineer copies another client's nouns onto the port.",
    },
  }),
];
