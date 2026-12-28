import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t60-vignette-01",
    topicSlug: "t60",
    clusterId: "delivery",
    title: "Naseem Friday asks for a decision",
    prompt:
      "Naseem Municipality's permit steering committee sits on a Friday. Which readout lets an executive state the ask after the first page?",
    packet: {
      setting:
        "Parallel case. Naseem Municipality runs an invented permit desk. These facts belong to Naseem.",
      facts: [
        "The proof can read status, cite the completeness circular in force, and hold an inspection request.",
        "The main hall can confirm a hold after a coordinator acts. District office West publishes only a nightly slot file.",
        "Certificate issuance stays with the named officer. The privacy assessment for applicant files is open.",
        "The scored set named a timeout and a race. One Friday score is a trial. The director's hoped-for wait reduction stays a claim.",
      ],
      ask: "What should the first page of the readout do?",
    },
    choices: [
      {
        id: "a",
        text: "Open with history, tour the happy path, quote unmarked figures, and end with any questions.",
      },
      {
        id: "b",
        text: "Ask steering to accept a bounded next step: keep status and completeness, keep main-hall holds waiting for a coordinator, treat West as queued work, refuse live West confirmation and assistant issuance, leave the privacy assessment open, and refuse to treat the proof as go-live.",
      },
      {
        id: "c",
        text: "Report that the director was pleased, and treat that pleasure as the outcome.",
      },
      {
        id: "d",
        text: "Ask for go-live this Friday because the status URL is green.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A demo tour spends the room and still leaves the gate unnamed.",
      c: "A delighted sponsor is a claim about a meeting. The outcome is a changed operation, measured against a baseline.",
      d: "A green URL does not close an open privacy gate, and it does not confirm a West slot.",
    },
    explanation:
      "A readout is a decision request. It opens with the ask, then gives evidence, refused options, named failures, and the open gate. After the first page, a committee member can state the ask, the refused live booking, and the open privacy gate.",
    nearMiss:
      "Putting the ask on the last slide after a labeled demo still spends the room before the decision appears.",
    teach: {
      do: "Lead with the ask. Mark figures as said, counted, or measured. Name refused options, named failures, and the open gate with its owner.",
      refuse:
        "Refuse a demo tour as the readout, a happy sponsor as the outcome, an unmarked claim, and a go-live ask while a gate is open.",
      evidence:
        "A later window of the metric, a closed gate, a changed interface, a remaining named failure, or an adoption figure the client can rerun would change the ask.",
      weak: "A weak engineer walks the room through the happy path and ends without a decision.",
    },
  }),
  huntCard({
    cardId: "t60-hunt-01",
    topicSlug: "t60",
    clusterId: "delivery",
    title: "Spot the Naseem readout that never asks",
    prompt:
      "Read this Naseem Friday page. Which weakness leaves the room without a decision?",
    artifact: {
      kind: "dashboard",
      title: "Naseem midpoint update",
      body: "Slide 1: project history. Slide 2: live demo of the main hall. Slide 3: the director said waits will fall by half. Slide 4: evaluation 92 percent. Slide 5: privacy is in progress. Slide 6: restart steps and the model hash. Closing line: any questions? West is described as booked. The timeout and the race are omitted.",
    },
    choices: [
      {
        id: "a",
        text: "The page uses slides, which executives cannot read.",
      },
      {
        id: "b",
        text: "The page tours a demo, marks no claim, hides named failures, treats a meeting as a gate, puts operator steps on the executive page, promises a West confirmation the interface cannot keep, and asks for no decision.",
      },
      {
        id: "c",
        text: "The page includes a percentage, which is always enough for steering.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Open with the ask. Mark the director's figure as a claim. Report the timeout and the race, and say that one run is a trial. Name live West confirmation and assistant issuance as refused. Name the privacy assessment, the owner, and the evidence that would close it. Move restart steps to the operator appendix.",
    explanation:
      "Executives need the decision, the evidence, the refused options, and the residual risk. A pass rate that hides a timeout or a race cannot support a decision. A meeting is a gathering. A stage gate is a required approval.",
    nearMiss:
      "Adding an ask on the last slide while still calling West booked leaves the pack in disagreement with the diagram.",
    teach: {
      do: "Put the ask first. Match the readout to the diagram, the design note, the requirements, and the evaluation.",
      refuse:
        "Refuse a happy-path showing offered as acceptance, and refuse one headline score that hides a named failure.",
      evidence:
        "The scored set, the West scheduler note, and the open privacy assessment are the facts the first page must show.",
      weak: "A weak engineer presents. The room leaves without a decision, and the open gate remains a conversation.",
    },
  }),
  gateCard({
    cardId: "t60-gate-01",
    topicSlug: "t60",
    clusterId: "delivery",
    title: "Go-live while the privacy gate is open",
    prompt:
      "Naseem steering asks the Friday readout to request go-live. Choose the gate.",
    situation:
      "The proof can read status and hold an inspection request. West remains file-only. The privacy assessment for applicant files is still open. The owner of that assessment has not closed it. A green status URL is running.",
    gates: ["go", "pause", "refuse"],
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Asking for go-live while the privacy gate is open treats a meeting as a close and draws a proposed path as production.",
      pause: "A pause can wait for the owner. The readout still must refuse a go-live ask today.",
      refuse:
        "Refuse the go-live ask. Name the open privacy gate, the owner, and the evidence that would close it. Keep the production path proposed.",
    },
    explanation:
      "The readout stops at the open gate. A stage gate is a required approval. Placing the assessment on the agenda does not close it.",
    nearMiss:
      "Pausing the meeting while the written ask still says go-live leaves the room with the wrong decision.",
    teach: {
      do: "Name the open gate, the owner, and the evidence that would close it. Ask for a bounded next step the proof can keep.",
      refuse: "Refuse a go-live request while a required approval remains open.",
      evidence:
        "A written close of the privacy assessment, with the owner named, would change whether production can be asked.",
      weak: "A weak engineer asks for go-live because the demo ran and the sponsor is in the room.",
    },
  }),
  recallCard({
    cardId: "t60-recall-01",
    topicSlug: "t60",
    clusterId: "delivery",
    title: "What a readout is for",
    prompt:
      "What is a steering readout, and what must an executive be able to state after the first page?",
    answer:
      "A readout is a decision request. It opens with the ask. It then gives the evidence, the refused options, the named failure if one exists, and the open gate. After the first page, an executive can state the ask, the evidence, the refused options, and the open gate. An operator finds the appendix that holds the steps. A demo tour, a status list, and a delighted sponsor are neighboring events. They do not replace the ask.",
    explanation:
      "BLUF means the answer first. A room that must wait for the ask will invent its own ask. Operator material stays in an appendix so the executive page can stand.",
    nearMiss:
      "Calling a status update a readout because it lists work done still leaves the room with nothing to accept, refuse, or amend.",
    teach: {
      do: "Write one decision the room can accept, refuse, or amend, and put that sentence first.",
      refuse: "Refuse a readout with no decision, and refuse a future capability presented as if the interface already confirms it.",
      evidence:
        "A later measurement, a closed or failed gate, or a remaining named failure would change the ask.",
      weak: "A weak engineer ends with any questions and leaves claims unmarked.",
    },
    difficulty: "intro",
  }),
];
