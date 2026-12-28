import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t59-vignette-01",
    topicSlug: "t59",
    clusterId: "delivery",
    title: "Northharbor obligations a later team can test",
    prompt:
      "Northharbor Mutual asks for requirements from the operations director's opening sentence. Which specification can a later team start from?",
    packet: {
      setting:
        "Parallel case. Northharbor Mutual is an invented insurer. These facts belong to Northharbor.",
      facts: [
        "The director asked for a modern claims assistant that triages every notice, pays the small ones the same day, and cuts status calls in half before the summer campaign.",
        "Many status calls ask for a fact the claims table already holds. Completeness is a checklist against the schedule in force.",
        "Adjusters own coverage decisions and settlement. A partner garage publishes inspection slots only as a nightly file.",
        "The privacy assessment for claimant letters is open. The hoped-for call reduction has no denominator yet.",
      ],
      ask: "What should the requirements specification record?",
    },
    choices: [
      {
        id: "a",
        text: "File the director's sentence as requirement 1, stamp it Must, and leave fit criteria for later.",
      },
      {
        id: "b",
        text: "Record the director's sentence as a claim. Write the observed problem. Decompose singular obligations with fit criteria. Keep settlement and urgency with the adjuster. Queue the file-only garage. Leave the privacy assessment as an open gate. Keep the hoped-for reduction as a claim until a baseline exists.",
      },
      {
        id: "c",
        text: "Paste the workshop story cards into the specification and treat the cards as closers.",
      },
      {
        id: "d",
        text: "Require a live inspection confirmation at the garage so the summer date can be kept.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A copied sponsor sentence is a claim. Must is a sequencing label, and it cannot close an unmeasurable wish.",
      c: "A user story starts a conversation. A requirement with a fit criterion closes acceptance.",
      d: "A live confirmation is a requirement only where the interface can confirm. The garage publishes a nightly file.",
    },
    explanation:
      "A later team starts from obligations that are necessary, measurable, and verifiable, with non-goals, traces, and open gates. Settlement stays with the adjuster. The file-only garage stays queued. A hoped-for figure stays a claim until a baseline and a later window exist.",
    nearMiss:
      "Writing a beautiful fit criterion on 'cut status calls in half' still leaves an unsourced wish if the baseline, denominator, window, clock, and source are missing.",
    teach: {
      do: "Decompose the wish. Attach a fit criterion, a source, and a two-way trace. Write non-goals with a check that the exclusion held.",
      refuse:
        "Refuse a copied sponsor sentence, an unmeasurable adjective, a story card as the spec, and a requirement that takes a decision a named professional owns.",
      evidence:
        "A later measurement, a granted file, an in-force document, a confirmed interface, or a closed or failed gate would change a requirement.",
      weak: "A weak engineer copies the sponsor, labels the copy Must, and leaves fit criteria for later.",
    },
  }),
  huntCard({
    cardId: "t59-hunt-01",
    topicSlug: "t59",
    clusterId: "delivery",
    title: "Spot the Northharbor brief that cannot close",
    prompt:
      "Read this Northharbor requirements extract. Which weakness leaves acceptance as a feeling?",
    artifact: {
      kind: "note",
      title: "Northharbor requirements, draft",
      body: "Requirement 1: The desk should be modern, seamless, and intelligent. Requirement 2: Cut status calls in half. Requirement 3: The assistant will triage notices and pay small claims the same day. Priority: all Must. Open items: privacy meeting on Friday. Stories are attached as the specification.",
    },
    choices: [
      {
        id: "a",
        text: "The draft uses numbered requirements rather than a slide.",
      },
      {
        id: "b",
        text: "The sentences are unmeasurable, the hoped-for figure has no baseline, owned decisions are taken, MoSCoW replaces a value model, a meeting is treated as a gate, and story cards stand in for the spec.",
      },
      {
        id: "c",
        text: "The draft names the desk, which is enough for a later team to start.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Keep the director's sentence as a claim. Write singular obligations: a claimant can read status in one step; a clerk can see missing papers against the schedule in force; a daytime garage request stays queued. Attach fit criteria. Write non-goals for triage and settlement. Name the privacy assessment as an open gate with an owner.",
    explanation:
      "A requirement is closable when a later reader can show, with evidence, whether a solution meets the sentence. Adjectives, unsourced figures, owned decisions, and a Friday gathering cannot close acceptance.",
    nearMiss:
      "Replacing 'modern' with 'user-friendly' still leaves a sentence two readers can disagree about.",
    teach: {
      do: "Make each requirement singular, necessary, and testable. Attach a fit criterion. Name open gates with owners.",
      refuse:
        "Refuse unmeasurable adjectives, a hoped-for figure written as a measured target, and a requirement that the assistant triages or settles.",
      evidence:
        "The call log, the schedule in force, the garage interface note, and a measured baseline are the sources a repaired sentence still needs.",
      weak: "A weak engineer delivers a fluent brief and leaves 'done' as a feeling.",
    },
  }),
  matchCard({
    cardId: "t59-match-01",
    topicSlug: "t59",
    clusterId: "delivery",
    title: "Match Northharbor writing objects",
    prompt:
      "Match each Northharbor writing object to the job it does in the specification.",
    pairs: [
      {
        id: "p1",
        left: "Director's opening sentence",
        right: "A claim. Record it. Do not file it as requirement 1.",
      },
      {
        id: "p2",
        left: "User story",
        right: "A pointer to a conversation. It starts discovery and does not close acceptance.",
      },
      {
        id: "p3",
        left: "Requirement",
        right: "A singular obligation a later reader can test.",
      },
      {
        id: "p4",
        left: "Fit criterion",
        right: "The measurement, inspection, or demonstration that decides fit.",
      },
      {
        id: "p5",
        left: "Non-goal",
        right: "Work that could reasonably have been in scope and is explicitly out, with the reason.",
      },
    ],
    explanation:
      "Claim, story, requirement, fit criterion, and non-goal stay separate. A specification that collapses them into one heading cannot tell a later team what to build, what to refuse, or how to test.",
    nearMiss:
      "Treating the fit criterion as a satisfaction survey leaves the functional obligation without a closer.",
    teach: {
      do: "Keep the claim visible, keep stories as pointers, write obligations with fit criteria, and write non-goals with reasons.",
      refuse:
        "Refuse a story card pasted into a specification as if the card were already an obligation.",
      evidence:
        "A source the requirement traces back to, and a test or design element it traces forward to, show that the sentence is finished.",
      weak: "A weak engineer uses one pile of mixed sentences and calls the pile the requirements.",
    },
  }),
  gateCard({
    cardId: "t59-gate-01",
    topicSlug: "t59",
    clusterId: "delivery",
    title: "Director wants the sentence as requirement 1",
    prompt:
      "The Northharbor director insists that the opening sentence appear as requirement 1. Choose the gate.",
    situation:
      "The sentence asks for a modern assistant that triages every notice, pays small claims the same day, and cuts status calls in half. Adjusters own settlement. The hoped-for reduction has no denominator. The privacy assessment is open.",
    gates: ["go", "pause", "refuse"],
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Filing the sentence as requirement 1 copies a claim into the spec and takes decisions the adjuster owns.",
      pause: "A pause to gather a denominator is useful for the metric. It does not make the copied sentence a requirement.",
      refuse:
        "Record the sentence as the stated request. Write obligations from evidence. Offer the specification as the document acceptance will use.",
    },
    explanation:
      "The sponsor sentence stays marked as a claim. Requirements are written from the observed problem, the metric, and the constraints. A later team accepts or refuses the slice with evidence.",
    nearMiss:
      "Pausing until Friday's privacy meeting still leaves the copied sentence in the spec if nobody rewrites the obligations.",
    teach: {
      do: "Record the stated request. Write the observed problem beside it. Decompose testable obligations inside the slice.",
      refuse:
        "Refuse a copied sponsor sentence filed as a requirement, and refuse a requirement that the assistant settles a claim.",
      evidence:
        "A measured baseline, the claims procedure in force, and a closed privacy assessment would change what the specification can promise.",
      weak: "A weak engineer stamps Must on the director's sentence to keep the room comfortable.",
    },
  }),
];
