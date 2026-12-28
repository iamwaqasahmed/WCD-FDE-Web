import {
  huntCard,
  recallCard,
  sequenceCard,
  vignetteCard,
} from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t58-vignette-01",
    topicSlug: "t58",
    clusterId: "delivery",
    title: "Naseem pack a later reader can use",
    prompt:
      "Naseem Municipality asks for an architecture picture of the permit proof. Which pack can a later reader use without the author?",
    packet: {
      setting:
        "Parallel case. Naseem Municipality runs an invented permit desk. These facts belong to Naseem.",
      facts: [
        "The main hall publishes a live inspection calendar. District office West publishes only a nightly slot file.",
        "A named officer issues the certificate. The assistant does not issue a certificate and does not rank urgency.",
        "Applicant identity documents sit in the private municipal cloud. The privacy assessment for those files is still open.",
        "The director asked for a live assistant that books inspections and issues permits the same day.",
      ],
      ask: "What should the architecture pack contain for a later designer, operator, or steering reader?",
    },
    choices: [
      {
        id: "a",
        text: "A polished canvas of product logos, with unlabeled arrows the room already understands, and a design note that restates the director's sentence.",
      },
      {
        id: "b",
        text: "A context zoom and a container zoom with named jobs, labeled arrows, zones, and the issuing officer; a design note with real non-goals and refused alternatives; ADR-002 for the West queue; the production path marked proposed while the privacy gate is open.",
      },
      {
        id: "c",
        text: "A target architecture that draws live West booking and same-day issuance as solid boxes, so steering can see the finished system.",
      },
      {
        id: "d",
        text: "A chat message that records 'we decided to queue West,' with the human step left in the speaker's notes.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Logos, unlabeled arrows, and a copied sponsor sentence leave a later reader unable to tell a live call from a nightly file.",
      c: "A future live interface drawn as a solid box claims a partner capability West does not publish.",
      d: "A chat decision omits the refused path, the consequences, and the person who still issues the certificate.",
    },
    explanation:
      "A later reader acts without the author when the pack names jobs, labels arrows and clocks, draws zones and the human step, writes refused alternatives, and keeps current, proof, and future distinct. West stays a nightly file. The officer stays on the picture. The open privacy gate keeps the production path proposed.",
    nearMiss:
      "Drawing the officer in a footnote while labeling the West arrow 'booking' still hides the clock and the human step a later operator must see.",
    teach: {
      do: "Draw named elements, labeled arrows, zones, and the human step. Write the design note and the ADR. Mark an open gate so a proposed path stays proposed.",
      refuse:
        "Refuse unlabeled arrows, a future state drawn as current, a sponsor sentence filed as the design note, and an ADR that omits what was refused.",
      evidence:
        "A partner interface that can now confirm a slot, a residency ruling that moves a field, a named owner who takes a decision, or a zone map that contradicts the drawing would change the pack.",
      weak: "A weak engineer demos a polished canvas and leaves the West clock, the officer, and the refused live booking in conversation.",
    },
  }),
  huntCard({
    cardId: "t58-hunt-01",
    topicSlug: "t58",
    clusterId: "delivery",
    title: "Spot the unfinished Naseem drawing",
    prompt:
      "Read this architecture note from the Naseem permit proof. Which weakness makes the picture unusable for a later reader?",
    artifact: {
      kind: "note",
      title: "Naseem permit architecture",
      body: "Boxes: Applicant portal, Calendar, AI assistant, Officer. Arrows have no labels. West is drawn with the same live calendar as the main hall. Applicant files travel to the public model for speed in the demo. The title is Architecture. The privacy assessment is omitted. The issuing officer is mentioned only in the presenter's remarks.",
    },
    choices: [
      {
        id: "a",
        text: "The drawing uses boxes rather than a vendor's preferred icon set.",
      },
      {
        id: "b",
        text: "Arrows are unlabeled, West is drawn as if it had a live calendar, zones are missing, the human step lives only in speech, and an open gate is omitted.",
      },
      {
        id: "c",
        text: "The note is shorter than a full C4 code zoom.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Title the picture with type, zoom, scope, date, and status. Label the West arrow as a nightly slot file. Draw the private cloud and the public model as places. Put the issuing officer on the picture. Mark the privacy assessment as an open gate and label the production path proposed.",
    explanation:
      "A standalone diagram carries a title, a legend, named jobs, labeled arrows, zones, trust boundaries, and the human step. A later reader cannot tell a live call from a nightly file when those labels are missing, and cannot see residency when the zone is omitted.",
    nearMiss:
      "Adding a legend while still drawing West as a live calendar leaves the interface lie on the picture.",
    teach: {
      do: "Label every arrow, including delayed clocks. Draw zones and the person who still acts. Keep current, proof, and future distinct.",
      refuse:
        "Refuse an unlabeled arrow, a file-only site drawn as live, a missing zone, and a human step that lives only in conversation.",
      evidence:
        "West's scheduler note, the zone map, and the open privacy assessment are the facts the drawing must match.",
      weak: "A weak engineer treats a room that already knows the story as the audience, and leaves the later reader to guess.",
    },
  }),
  sequenceCard({
    cardId: "t58-sequence-01",
    topicSlug: "t58",
    clusterId: "delivery",
    title: "Order the Naseem architecture pack",
    prompt:
      "Put the Naseem architecture pack in the order a later reader can follow. Start from the audience, and stop before a go-live picture while a gate is open.",
    items: [
      {
        id: "a",
        text: "Name the reader and the zoom: context for steering, container for the operator.",
      },
      {
        id: "b",
        text: "Draw named elements, labeled arrows, zones, and the issuing officer.",
      },
      {
        id: "c",
        text: "Write the design note: goals, real non-goals, refused alternatives, and open gates.",
      },
      {
        id: "d",
        text: "Write ADR-002 for the West queue, with the live confirmation that lost.",
      },
      {
        id: "e",
        text: "Match the diagram, the note, the ADR, and the readout, and keep the production path proposed while privacy is open.",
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
      "The pack starts with the audience and the zoom, then the picture, then the argument, then the hard choice, then agreement across neighboring artifacts. A go-live drawing waits until the open gate closes.",
    nearMiss:
      "Writing the ADR before the picture exists leaves the refused West path without a drawing a later designer can walk.",
    teach: {
      do: "Choose the zoom, draw the honest path, write the note and the ADR, then match the pack and stop at the open gate.",
      refuse:
        "Refuse a readout that promises a live confirmation the diagram queues, and refuse a go-live picture while privacy is still open.",
      evidence:
        "A closed privacy assessment, a live West interface, or a named owner who accepts issuance would change the status on the pack.",
      weak: "A weak engineer draws first for the room, then writes a note that copies the sponsor, and never records the refused path.",
    },
  }),
  recallCard({
    cardId: "t58-recall-01",
    topicSlug: "t58",
    clusterId: "delivery",
    title: "When the architecture pack is done",
    prompt:
      "When is an architecture pack done, and which three artifacts does it keep distinct?",
    answer:
      "The pack is done when a later designer, operator, or steering reader can open it, see what exists, see what was refused, see where a person still acts, and act without calling the author. A diagram shows named elements, labeled arrows, zones, and the human step. A design note argues why this design won, including real non-goals and refused alternatives. An architecture decision record holds one hard choice, the refused path, the consequences, and the status.",
    explanation:
      "The three artifacts do different jobs. A picture without labels is a slide. A note that restates the sponsor is a wish. An ADR that names a product and omits the refused path is a preference.",
    nearMiss:
      "Saying the pack is done when the canvas looks executive misses the later reader who must operate, audit, and see which promise the interface can keep.",
    teach: {
      do: "Leave a picture and a note a later reader can use without the author, and record the hard choice in an ADR.",
      refuse:
        "Refuse a diagram that cannot be read without a narrator, and refuse a design note that copies the sponsor sentence.",
      evidence:
        "A later interface, a residency ruling, a named owner, a measurement against the outcome, or a zone map that contradicts the drawing would reopen the design.",
      weak: "A weak engineer draws boxes named after products and writes that the assistant will handle the desk.",
    },
    difficulty: "intro",
  }),
];
