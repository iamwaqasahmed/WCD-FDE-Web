import { gateCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  recallCard({
    cardId: "t03-recall-01",
    topicSlug: "t03",
    clusterId: "profession",
    title: "When the engagement is done",
    prompt:
      "A sponsor thanks the team after a scored proof and a Friday readout. What decision do you retrieve about whether the engagement is finished, and what evidence would change that decision?",
    explanation:
      "Done means a path the client can operate. A scored proof can finish as a movement and still leave later movements and later gates open. A meeting can host a decision. The decision is the gate. Exit criteria belong at the start: a running system, a runbook, trained users, and a named owner.",
    nearMiss:
      "Saying the proof is useful evidence is right. Treating that usefulness as engagement close still leaves connect, test, deploy, evaluate, harden, adopt, and handover unfinished.",
    teach: {
      do: "Name the movement you are in, the gate that is still open, and whether a named owner can operate the path without the author.",
      refuse: "Refuse to close the engagement on a demo, a score, a deployed URL, or a sponsor's thanks.",
      evidence:
        "A supervised restore by a named client operator, named users doing the changed work, and a rerunnable evaluation would support a done reading.",
      weak: "A weak engineer treats a Friday gathering as a closed gate and a working demo as done.",
    },
    difficulty: "core",
    answer:
      "The engagement is unfinished. Done is a path the client can operate, with a named owner, a way to restore, and artifacts a later reader can use. A scored proof and a sponsor's thanks are evidence of earlier movements. They do not close later gates. The decision would change when named owners can operate and maintain the path, understand its boundaries, and rerun the evaluation without calling the original builder.",
  }),
  vignetteCard({
    cardId: "t03-vignette-01",
    topicSlug: "t03",
    clusterId: "profession",
    title: "Friday felt complete",
    prompt: "The director asks you to write the go-live date into the readout. What should the lifecycle map say?",
    explanation:
      "A movement is work. A stage gate is a required approval. The factory's first approval asks only for the problem, the users, and the sponsor. A demonstration leaves a go-live approval open. Stop at the gate you are actually in. Leave later-gate language unwritten. The client's in-force list remains the rule.",
    nearMiss:
      "Recording the director's preferred date as a queued wish, while still writing go-live language, still fills a later-gate cell to look finished.",
    teach: {
      do: "Write the current movement, the open gate from the client's list, and the later gate that remains open.",
      refuse: "Refuse to write a pilot plan, a go-live date, or a model choice when the open gate asks only for the problem, the users, and the sponsor.",
      evidence:
        "A later approval, named on the client's in-force list, with the required deliverables in hand, would let later-gate language be written.",
      weak: "A weak engineer treats a Friday gathering as a closed gate because the room felt complete.",
    },
    difficulty: "core",
    packet: {
      setting:
        "Hada Precision Works, two sites, spare-parts stores. Invented parallel case. Peak shutdown is eight weeks away.",
      facts: [
        "Arrival copied the director's sentence as a claim and unpacked three jobs. Least-privilege access was filed. The five-year stores archive was refused.",
        "The factory's first approval asks only for the problem, the users, and the sponsor.",
        "A thin mock has not been built. Neither stock-out duration nor pick-queue time has been measured.",
        "Friday's readout is on the calendar. The director wants the go-live date written so the board can see progress.",
      ],
      ask: "What should the lifecycle map record about the gate and the date?",
    },
    choices: [
      {
        id: "a",
        text: "Write the go-live date, because the first approval meeting is on the calendar and the shutdown clock is real.",
      },
      {
        id: "b",
        text: "Skip to prove, because a mock will persuade the board more than a gate sentence.",
      },
      {
        id: "c",
        text: "Import a vendor stage list and mark discover closed, because the sponsor has already named the product.",
      },
      {
        id: "d",
        text: "Name arrival as the current movement, keep the first approval open, leave go-live language unwritten, and mark the shutdown date as part of the claim.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A date is a sequencing constraint. It stays inside the claim until the path, the gates, and the operators can meet it.",
      b: "Prove is a later movement. Arrival and discover still have work, and the first approval is still open.",
      c: "A borrowed lifecycle leaves the client's gate list in place. The sponsor's product sentence is a claim.",
    },
  }),
  gateCard({
    cardId: "t03-gate-01",
    topicSlug: "t03",
    clusterId: "profession",
    title: "Skip discovery for the shutdown",
    prompt: "The director asks you to start building the parts desk today and interview later. Choose go, pause, or refuse.",
    explanation:
      "Arrive and discover before you measure, and measure before you prove. Discovery interviews and watches the people who live with the work. A product sentence is usually a proposed hire for several jobs. Machine urgency already has an owner. Skipping the floor because a date is close is how unfinished work ships.",
    nearMiss:
      "Pausing the build for one sponsor interview still treats the org chart as the floor. The clerk, the technician, the planner, and the duty supervisor have not been reached.",
    teach: {
      do: "Stay in arrive and discover. Interview and watch the people who live with the work. Keep machine priority with the duty supervisor.",
      refuse: "Refuse to build the requested desk on the first morning, and refuse to grade machine urgency.",
      evidence:
        "Interview notes that keep quotations apart from interpretation, a held circular in force, and a measured clock would let measurement start.",
      weak: "A weak engineer opens a model because the sponsor named a product and a shutdown.",
    },
    difficulty: "intro",
    situation:
      "Hada Precision Works wants an AI parts desk live before the annual shutdown. You have copied the director's sentence as a claim. You have not interviewed the stores clerk, a mill technician, the planner, or the duty supervisor. The first approval still asks only for the problem, the users, and the sponsor. A colleague has offered to connect a sample catalog tonight.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Going would build a later movement before the floor has been reached and before the open gate allows construction.",
      pause:
        "A pause that still interviews only the sponsor leaves discovery unfinished. The honest move is to refuse the build and do the floor work.",
      refuse:
        "Refuse the skip. Discover with the people who live with the work. Keep the shutdown date inside the claim.",
    },
  }),
  sequenceCard({
    cardId: "t03-sequence-01",
    topicSlug: "t03",
    clusterId: "profession",
    title: "Early movements before a thin slice",
    prompt:
      "Place these early engagement moves in order for the Hada Precision spare-parts desk. Later movements stay later.",
    explanation:
      "The usual order is arrive, discover, measure, prove. Arrival hears the ask, earns least-privilege access, and stops at the open gate. Discovery reaches the floor. Measurement turns figures into baselines and names the smallest approach that can work. Proof builds the thinnest path that tests the riskiest assumption and stops for a person where a write needs a person. Skipping a movement because a later one looks more impressive ships unfinished work.",
    nearMiss:
      "Measuring before discovery can lock a clock the floor does not use. Proving before measurement scores a slice against a wish.",
    teach: {
      do: "Name the movement, finish its job, and only then start the next. Keep the open gate visible throughout.",
      refuse: "Refuse to prove a connected estate, or to treat a said shutdown figure as a baseline.",
      evidence:
        "A held-out failure can later reopen discovery. The change, the reason, and the effect on the outcome stay visible.",
      weak: "A weak engineer builds the requested desk first and interviews afterwards to confirm the demo.",
    },
    difficulty: "core",
    items: [
      { id: "arrive", text: "Arrive: copy the sponsor sentence as a claim, unpack the jobs, file least-privilege access, and stop at the open gate." },
      { id: "discover", text: "Discover: interview and watch the stores clerk, a technician, the planner, and the duty supervisor. Collect floor nouns and verbs." },
      { id: "measure", text: "Measure: mark said figures as said, name unit, clock, and system of record, and choose the smallest approach that can work." },
      { id: "prove", text: "Prove: build a thin slice that stops for the stores clerk on a pick, leaves machine priority with the supervisor, and lists non-goals." },
    ],
    correctOrder: ["arrive", "discover", "measure", "prove"],
    dependencies: [
      ["arrive", "discover"],
      ["discover", "measure"],
      ["measure", "prove"],
    ],
  }),
];
