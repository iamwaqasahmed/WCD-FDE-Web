import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t17-vignette-01",
    topicSlug: "t17",
    clusterId: "discovery",
    title: "Al-Fanar first useful slice",
    prompt: "Al-Fanar Mutual's director asked for an AI claims officer that settles every motor claim. What is the first useful production slice, and what stays out?",
    explanation:
      "The stated request stays visible as a claim. The observed problem is status calls and retyped fields. The first useful production slice is Dammam intake support, with settlement left with the named adjuster. Jubail live confirmation is a non-goal because the interface publishes a nightly file and no live call.",
    nearMiss:
      "Including Jubail because Dammam has a live register write is symmetry pressure. Two desks in one insurer can have two clocks. The interface is the fact.",
    teach: {
      do: "Write the observed problem beside the stated request, cut the first useful production slice, and write non-goals with a reason and a source.",
      refuse: "Refuse to copy the sponsor sentence into the plan, and refuse a live capability the partner interface cannot confirm.",
      evidence:
        "A live Jubail confirmation call that exists and has been proven, or a document in force that transfers settlement, would reopen those exclusions.",
      weak: "A weak engineer treats the opening sentence as the scope and promises live status at every desk.",
    },
    packet: {
      setting:
        "Al-Fanar Mutual, a fictional regulated insurer with a motor-claims desk in Dammam and a smaller desk in Jubail. Adjusters settle. Claimants currently call for status.",
      facts: [
        "The claims director asked for an AI claims officer that settles every motor claim, ranks fraud, and goes live before the summer travel peak.",
        "Interviews showed that status calls consumed the morning and that retyped fields disagreed with the photographs. Settlement already belongs to a named adjuster under a desk rule in force.",
        "Fraud ranking is a specialist queue with its own owner. Jubail publishes no live claims API. Each night it writes a complete claims-status file.",
        "The framed use case is status and intake support for motor claims at Dammam, with settlement left with the adjuster.",
      ],
      ask: "What is the first useful production slice, and what stays out?",
    },
    choices: [
      {
        id: "a",
        text: "Keep the director's sentence as a claim, scope Dammam intake and register status, leave settlement and fraud with their owners, and keep Jubail live confirmation out of this slice.",
      },
      {
        id: "b",
        text: "Copy the director's sentence into the statement of work, include settlement and fraud ranking, and promise live Jubail confirmation because Dammam already writes the register.",
      },
      {
        id: "c",
        text: "Promise a payout date on every status reply, because claimants asked when they will be paid and the summer peak is close.",
      },
      {
        id: "d",
        text: "Treat a steering showing on four sample packets as acceptance of the Dammam slice and as permission to go live.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "The opening sentence is a claim. A live capability waits until a live interface exists and has been proven.",
      c: "Payout timing is not a fact the register holds at intake. Status replies cite the register status and invent no date.",
      d: "A demo is labeled as a demo. It does not close acceptance, a stage gate, or go-live.",
    },
  }),
  gateCard({
    cardId: "t17-gate-01",
    topicSlug: "t17",
    clusterId: "discovery",
    title: "Demo offered as acceptance",
    prompt: "A steering visitor has seen the path. Decide whether that showing may close acceptance.",
    explanation:
      "A demo asks whether this audience can see the path. Acceptance asks whether the written criteria hold. The showing used sample packets on the development estate. Open gates remain open. The readout repeats the label and asks for the acceptance run.",
    nearMiss:
      "Pausing to add more sample packets still leaves the showing as a demo. Acceptance is the held-out packet set and the call-log count, not a longer tour.",
    teach: {
      do: "Label the demo in the title, the opening sentence, and the readout. Keep acceptance on the written criteria.",
      refuse: "Refuse to treat a demonstration as acceptance, as a closed stage gate, or as go-live permission.",
      evidence:
        "A held-out packet run, a register-status check, and a counted offered-call denominator would support acceptance. A closed privacy assessment would change the production wait.",
      weak: "A weak engineer lets a happy-path showing stand in for done.",
    },
    situation:
      "Al-Fanar showed Dammam motor-claim intake on four sample packets the desk classed as training samples. The showing ran on the development estate. It did not show Jubail, settlement, production credentials, or the outcome metric. The privacy assessment remains open. The director asks steering to accept the slice as done because the visitor saw it working.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A demo on sample packets cannot close acceptance, the privacy assessment, or go-live.",
      pause: "Waiting for a second showing still treats a demo as the acceptance instrument.",
      refuse: "The showing stays labeled as a demo. Acceptance remains the written criteria.",
    },
  }),
  sequenceCard({
    cardId: "t17-sequence-01",
    topicSlug: "t17",
    clusterId: "discovery",
    title: "From claim to a statement of work",
    prompt: "Place the Al-Fanar scoping work in the order a later team can start from.",
    explanation:
      "The stated request stays visible. The observed problem is written beside it. The slice is cut next. Non-goals are written with the slice. Acceptance is attached before anyone builds. Dependencies are named before a date is believed. A demo, if shown, is labeled before the room treats it as done.",
    nearMiss:
      "Writing acceptance after a showing lets the demo invent the criteria. Naming a date before dependencies turns the summer peak into a wish.",
    teach: {
      do: "Keep the claim visible, write the observed problem, cut the slice, name non-goals, attach acceptance, name dependencies, and label any demo.",
      refuse: "Refuse a date believed before dependencies are named, and refuse a copied wish as the plan.",
      evidence:
        "A dependency that arrives, or a live interface that is proven, would change the slice or the date.",
      weak: "A weak engineer writes the sponsor sentence under a requirements heading and treats the showing as done.",
    },
    items: [
      { id: "accept", text: "Attach acceptance criteria a later reader can run, including checks that each non-goal stayed out." },
      { id: "claim", text: "Keep the director's sentence visible as a claim, and write the observed problem beside it." },
      { id: "sow", text: "Name dependencies and open gates, label any showing as a demo, and write the statement of work." },
      { id: "slice", text: "Cut the first useful production slice and write the non-goals with reason and source." },
    ],
    correctOrder: ["claim", "slice", "accept", "sow"],
    dependencies: [
      ["claim", "slice"],
      ["slice", "accept"],
      ["accept", "sow"],
    ],
  }),
  huntCard({
    cardId: "t17-hunt-01",
    topicSlug: "t17",
    clusterId: "discovery",
    title: "A statement of work that stays quiet",
    prompt: "This draft is offered as the Al-Fanar statement of work. Which weakness does the draft actually contain?",
    explanation:
      "A statement of work records the observed problem, the slice, the non-goals, acceptance, dependencies, open gates, and any demo label. A copied wish, silent exclusions, a demo treated as done, and an unread Jubail interface leave a later reader unable to tell what was promised.",
    nearMiss:
      "The unnamed dependencies already weaken the draft. Copying the wish, treating the demo as acceptance, and promising live Jubail confirmation is the defect that would send a later team to build the wrong slice.",
    teach: {
      do: "Write non-goals with reason and source, attach fit criteria, name dependencies, and label a demo as a demo.",
      refuse: "Refuse a live Jubail confirmation the interface cannot give, and refuse acceptance closed by a meeting.",
      evidence:
        "The Jubail interface note, the held-out packet criteria, and the open privacy assessment would complete the boundary.",
      weak: "A weak engineer lists what will be built and stays quiet about what will not.",
    },
    artifact: {
      kind: "plan",
      title: "Al-Fanar statement of work, draft offered as ready",
      body: "Scope: an AI claims officer that settles every motor claim, ranks fraud, and goes live before the summer travel peak, including live Jubail confirmation. Non-goals: the system should be reliable. Acceptance: steering saw the demo. Dependencies: none named. Privacy assessment: treated as closed by the showing. Summer-peak date: printed as a commitment.",
    },
    choices: [
      {
        id: "a",
        text: "The draft names a summer peak, and a statement of work may never mention a date even as a claim.",
      },
      {
        id: "b",
        text: "The draft mentions Jubail, and a first slice is forbidden to name a second desk even as a later inclusion.",
      },
      {
        id: "c",
        text: "The draft copies the sponsor wish, writes a negated reliability wish as a non-goal, treats the demo as acceptance, and prints a date before dependencies are named.",
      },
      {
        id: "d",
        text: "The draft mentions steering, and a statement of work may be read only by the original builder.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Keep the director's sentence as a claim, write the Dammam intake slice, name settlement, fraud ranking, payout dates, and Jubail live confirmation as non-goals, attach runnable acceptance, name dependencies and the open privacy assessment, and label the showing as a demo.",
  }),
];
