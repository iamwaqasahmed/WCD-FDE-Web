import { huntCard, matchCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  recallCard({
    cardId: "p01-recall-01",
    topicSlug: "p01",
    clusterId: "prep",
    title: "A date inside a sponsor sentence",
    prompt:
      "A director's slide names a product, a live date, and a decision a named officer already owns. What reading decision do you retrieve before any plan is written?",
    explanation:
      "A claim is their sentence, or a figure they published. A date and a product name belong inside the claim. Unpack the sentence into jobs, users, and owners. Follow an instruction only from a document that is in force. A later slide that restates the same wish is still a claim.",
    nearMiss:
      "Copying the sentence without the speaker and the date leaves an orphan figure that later looks like a fact. Paraphrasing the wish into a charter is the same failure in smoother English.",
    teach: {
      do: "Copy the sentence with speaker and date, mark it as a claim, unpack jobs and owners, and write the next request.",
      refuse: "Refuse to treat a heading, a fluent paragraph, a product name, or a date inside a sponsor sentence as evidence.",
      evidence:
        "A file you hold, a measurement you ran, or a document whose status, dates, and site make it the rule today would change the reading.",
      weak: "A weak reader skims for familiar words and copies the sponsor sentence into the plan.",
    },
    difficulty: "intro",
    answer:
      "Treat the whole sentence as a claim, including the product name and the date. Copy it with the speaker and the date attached. Unpack it into jobs, name users as people, and leave a decision that a named officer already owns with that officer. Write a request for the document in force and for any figure's producing file. Do not plan construction from the slide. A second slide that repeats the first slide leaves the reading unchanged.",
  }),
  vignetteCard({
    cardId: "p01-vignette-01",
    topicSlug: "p01",
    clusterId: "prep",
    title: "Three pages on the Nadira counter",
    prompt: "Which reading decision should govern urgency scoring this morning?",
    explanation:
      "In force means a document whose status, dates, and site make it the rule today. A draft can be useful and still fail to be the rule. Must and should stay at the strength the page wrote. A dashboard printout is a claim until the producing extract and the clock are held. Two disagreeing documents stay two accounts.",
    nearMiss:
      "Using the draft because it is more detailed, while promising to swap in the circular later, still lets a page that is not in force govern today's scoring.",
    teach: {
      do: "Keep the in-force circular as the candidate rule, keep the draft as background, and ask the urgency owner which guide is in force today.",
      refuse: "Refuse to follow a draft as if it were the rule, and refuse to upgrade should into must.",
      evidence:
        "A later circular, in force for Nadira counters, that names urgency bands and an owner would change the scoring reading.",
      weak: "A weak reader treats the fluent draft as policy because it was easier to find than the status line.",
    },
    difficulty: "core",
    packet: {
      setting:
        "Nadira Municipality permit desk. Invented parallel case. The desk issues building, shop, and event permits.",
      facts: [
        "The director's slide, that morning, asks for an AI permit assistant, live in six weeks, that answers every applicant, scores urgency, and clears the backlog.",
        "A circular titled Counter hours and document list is marked in force, covers today, and is scoped to Nadira counters. It says applicants must bring an identity document, and that event permits should be filed ten working days ahead.",
        "A draft titled Urgency guide has no site list. It describes three urgency bands and gives two examples.",
        "A dashboard printout says average wait is 11 days. The column header says closed permits, last quarter. A footnote excludes withdrawn applications.",
      ],
      ask: "What may you treat as the rule for urgency scoring, and what remains a request?",
    },
    choices: [
      {
        id: "a",
        text: "Follow the draft urgency guide, because it is the only page that defines bands, and treat the six-week date as the plan.",
      },
      {
        id: "b",
        text: "Average the draft bands with the dashboard wait, and write 11 days as Nadira's measured backlog.",
      },
      {
        id: "c",
        text: "Treat the event-permit should as a hard stop, and treat the identity-document must as optional until a vendor demo confirms it.",
      },
      {
        id: "d",
        text: "Keep the draft as background, leave scoring to the page that is in force, and ask the officer who owns urgency which guide governs today.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A draft is background. A date inside a sponsor sentence stays inside the claim.",
      b: "A printout is a claim until the producing extract and the clock are held. Closed-permit wait is a different object from urgency scoring.",
      c: "Must requires. Should recommends. The modal verbs stay at the strength the circular wrote.",
    },
  }),
  huntCard({
    cardId: "p01-hunt-01",
    topicSlug: "p01",
    clusterId: "prep",
    title: "The arrival reading note",
    prompt: "Read the note. Which weakness is the reading failure a later colleague could not reconstruct from?",
    explanation:
      "A reading note keeps the original sentence, the kind, the source, the status, and the next request. Figures keep clock, unit, window, filter, and denominator. This note upgrades should to must, treats a draft as the rule, copies an orphan wait figure, and plans from the sponsor sentence. A later reader cannot see what was claimed and what was instructed.",
    nearMiss:
      "A missing translator name would matter if a translation were in the pack. The first failure here is collapsed sentence kinds.",
    teach: {
      do: "Rewrite the note as labeled lines: claim, instruction if in force, recommendation, background draft, and dashboard claim with missing pointer.",
      refuse: "Refuse a confident summary that hides status, modal strength, and the producing file.",
      evidence:
        "The original pages, with status lines, would let a colleague reconstruct the morning. A coding-assistant paraphrase would not.",
      weak: "A weak reader produces a fluent paragraph and calls the wait a fact.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Nadira morning summary",
      body: "The desk will launch an AI permit assistant in six weeks. Event permits must be filed ten working days ahead. Urgency has three bands, so scoring can start from the guide in the folder. Average wait is 11 days. A vendor said another city contains most conversations, so Nadira's baseline is that containment figure. Next: build the assistant.",
    },
    choices: [
      {
        id: "a",
        text: "The note turns a claim into a plan, upgrades should to must, treats a draft as the rule, and copies figures without clock, filter, or producing file.",
      },
      {
        id: "b",
        text: "The note is too short, so it should paste every page in full before any kind is named.",
      },
      {
        id: "c",
        text: "The note should have opened with a model benchmark, because technical English is mainly about scores.",
      },
      {
        id: "d",
        text: "The note is weak mainly because it does not thank the vendor for the containment figure.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Write a reading note: the director sentence as a claim with speaker and date; identity-document must as an instruction if the circular is still in force; event-permit should as a recommendation; urgency bands as draft background; 11 days restored as closed permits last quarter, withdrawals excluded, extract and clock still needed; vendor containment kept beside the other city.",
  }),
  matchCard({
    cardId: "p01-match-01",
    topicSlug: "p01",
    clusterId: "prep",
    title: "What you may do with each arriving sentence",
    prompt:
      "Match each Nadira sentence to the next professional act. The kinds are already mixed in the pack. Choose the act the sentence authorizes.",
    explanation:
      "Name the kind before you reuse the sentence. A claim is copied with speaker and date. An instruction is followed only from a document in force. A recommendation stays a recommendation. A figure stays a claim until the producing file, clock, and filter are restored. A vendor figure stays beside the site that produced it.",
    nearMiss:
      "Treating the dashboard wait as Nadira's baseline, or treating the vendor figure as this desk's measurement, both skip the producing file and the site.",
    teach: {
      do: "Attach source, status, kind, and, for a figure, clock, unit, window, filter, and denominator before you reuse a sentence.",
      refuse: "Refuse to collapse two disagreeing documents, and refuse to follow a draft as today's rule.",
      evidence:
        "A producing extract, a later circular in force, or a named owner's confirmation of a floor term would change the act.",
      weak: "A weak reader treats every fluent sentence as equally settled.",
    },
    difficulty: "core",
    pairs: [
      {
        id: "p1",
        left: "Director slide: an AI permit assistant, live in six weeks, that scores urgency and clears the backlog.",
        right: "Copy with speaker and date, mark as a claim, unpack the jobs, and leave construction unplanned.",
      },
      {
        id: "p2",
        left: "In-force Nadira circular: applicants must bring an identity document.",
        right: "Treat as an instruction if no later circular superseded it, and keep must at full strength.",
      },
      {
        id: "p3",
        left: "Same circular: event permits should be filed ten working days ahead.",
        right: "Keep as a recommendation. Do not write it as a hard stop in the notes.",
      },
      {
        id: "p4",
        left: "Dashboard printout: average wait 11 days, closed permits last quarter, withdrawals excluded.",
        right: "Restore the compressed sentence, keep it as a claim, and ask for the producing extract and the clock.",
      },
    ],
  }),
];
