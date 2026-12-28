import {
  huntCard,
  recallCard,
  sequenceCard,
  vignetteCard,
} from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t63-vignette-01",
    topicSlug: "t63",
    clusterId: "delivery",
    title: "Naseem handover drill",
    prompt:
      "Naseem asks whether the permit path is handed over. When is handover complete?",
    packet: {
      setting:
        "Parallel case. Naseem Municipality runs an invented permit desk. These facts belong to Naseem.",
      facts: [
        "Exit criteria were written in the first week: start, stop, read the probe, restore, apply the West missing-file degrade, escalate, and rerun the completeness evaluation slice.",
        "The pack holds architecture, runbooks, evaluation assets, the zone map, the access list, the adoption plan, and the operations plan.",
        "On the first drill the FDE restored the service while the duty operator watched. Production secrets still sit on the builder's laptop.",
        "The contract date is Friday. The operations owner can be named. The drill has not been passed by the owner.",
      ],
      ask: "What must happen before handover is complete?",
    },
    choices: [
      {
        id: "a",
        text: "Email a zip of the pack and treat the contract date as exit.",
      },
      {
        id: "b",
        text: "Handover is complete when the client can operate without the builder. The owner types the drill. The FDE watches and does not type. Evaluation is rerun. Secrets move to the municipal manager. Residual risks are accepted in writing. Exit waits until the owner can do the tasks.",
      },
      {
        id: "c",
        text: "Keep 'call the original builder' as the operating model, with a support window standing in for an owner who cannot restore.",
      },
      {
        id: "d",
        text: "Ask a vendor to remain the operator, and call that arrangement client autonomy.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A document dump is storage. Use is a drill. A contract date is not evidence of autonomy.",
      c: "A support window is not a substitute for an owner who cannot restore. Call the builder is a refused operating model.",
      d: "Vendor-operate can be a commercial choice. It is not client autonomy.",
    },
    explanation:
      "Handover is complete when named owners can operate, recover, and change the system without the builder. The drill is observed work: the owner does the task. If the owner cannot finish, repair the pack or the training, then rerun.",
    nearMiss:
      "Passing a drill the FDE typed, then transferring secrets, still leaves the owner untested.",
    teach: {
      do: "Agree exit criteria at the start. Name one accountable owner per row. Run a supervised drill. Transfer access. Write the handover record.",
      refuse:
        "Refuse a folder dump as handover, an unnamed owner, a RACI that puts the team in every accountable cell, and exit while the owner cannot do the tasks.",
      evidence:
        "A failed drill, a missing runbook step, an evaluation the client cannot rerun, a vendor-held secret, or a later successful drill would change the exit.",
      weak: "A weak engineer emails a zip file and leaves.",
    },
  }),
  huntCard({
    cardId: "t63-hunt-01",
    topicSlug: "t63",
    clusterId: "delivery",
    title: "Spot the Naseem handover that is still a dump",
    prompt:
      "Read this Naseem handover note. Which weakness shows that the client still cannot operate without the builder?",
    artifact: {
      kind: "note",
      title: "Naseem handover, Friday",
      body: "Pack: a zip emailed this afternoon. RACI: the team is accountable for operate, restore, and evaluation. Drill: the FDE restored while operators watched. Evaluation: a score in a slide, no harness. Secrets: still on the builder laptop. Residual risks: omitted so the proposal looks finished. Exit: contract date. Support: call the original builder. Owner cells for restore and evaluation: empty.",
    },
    choices: [
      {
        id: "a",
        text: "The note is dated, which completes handover.",
      },
      {
        id: "b",
        text: "The pack is a last-day dump, owners are a crowd, the FDE typed the drill, evaluation cannot be rerun, secrets remain with the builder, residual risks are hidden, and the operating model is still the original builder.",
      },
      {
        id: "c",
        text: "The note mentions a zip, and a complete file list is autonomy.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Name one accountable person per row. Have the duty operator restore from the runbook while the FDE watches. Leave the evaluation harness. Move secrets to the municipal manager. Write residual risks and the person who accepted them. Exit when the owner can do the tasks. Handover is complete when the client can operate without the builder.",
    explanation:
      "Knowledge transfer is four movements: find, share, apply, and keep current. A dump covers only find, and often fails even that. A signature without a drill is a claim.",
    nearMiss:
      "Naming owners while still letting the FDE type the drill leaves apply untested.",
    teach: {
      do: "Leave owners who can start, stop, restore, escalate, rerun the evaluation, and change a named configuration without the author in the room.",
      refuse:
        "Refuse 'the team' as accountable, a watched demonstration called a passed drill, and a pack that claims no remaining limit.",
      evidence:
        "The drill observation, the evaluation rerun, the access transfer, and residual-risk acceptance are the handover record.",
      weak: "A weak engineer leaves files. The system dies when the builder's contract ends.",
    },
  }),
  sequenceCard({
    cardId: "t63-sequence-01",
    topicSlug: "t63",
    clusterId: "delivery",
    title: "Order Naseem handover to autonomy",
    prompt:
      "Put Naseem handover in the order that ends with client autonomy. Complete means the client can operate without the builder.",
    items: [
      {
        id: "a",
        text: "Agree exit criteria in the first week: the tasks the owner must demonstrate.",
      },
      {
        id: "b",
        text: "Assemble the pack through the engagement, with one accountable owner per row.",
      },
      {
        id: "c",
        text: "Run the supervised drill: the owner types, the FDE watches.",
      },
      {
        id: "d",
        text: "Repair a failed step, transfer secrets, and accept residual risks in writing.",
      },
      {
        id: "e",
        text: "Exit when the owner can do the tasks, and write the handover record.",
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
      "Handover starts on day one. The pack is assembled through the engagement. The drill tests use. Access and residual risks close the exit. The client can then operate without the builder.",
    nearMiss:
      "Running a drill before owners and runbooks exist turns the session into an FDE demonstration.",
    teach: {
      do: "Start early, name owners, drill the owner, transfer access, and exit on observed autonomy.",
      refuse: "Refuse exit on the contract date while the drill failed.",
      evidence:
        "A later successful drill by the named owner would change an unfinished exit.",
      weak: "A weak engineer assembles the pack only in the last afternoon.",
    },
  }),
  recallCard({
    cardId: "t63-recall-01",
    topicSlug: "t63",
    clusterId: "delivery",
    title: "When handover is complete",
    prompt:
      "When is handover complete, and what evidence shows that it is unfinished?",
    answer:
      "Handover is complete when the client can operate without the builder: named owners can operate, recover, and change the system, understand its limits, and know how to get help. A document dump is not handover. Call the original builder is not an operating model. Evidence that handover is unfinished includes a failed drill, a missing runbook step, an evaluation the client cannot rerun, an access grant that still sits with the vendor, a residual risk nobody accepted, and an unnamed owner.",
    explanation:
      "Client autonomy is the bar. A supporter who built none of the system can start, stop, restore, escalate, rerun the evaluation, and change a named configuration without the author in the room.",
    nearMiss:
      "Saying handover is complete when the pack is emailed misses the drill in which the owner types.",
    teach: {
      do: "Exit when the owner can do the tasks. Write the date, the owners, the drill result, the residual risks, and the remaining support path.",
      refuse: "Refuse a zip file, a crowd as owner, and a watched demonstration called a passed drill.",
      evidence:
        "A later successful drill, a transferred secret, or a named owner who can now restore would change an unfinished exit.",
      weak: "A weak engineer treats the contract date as autonomy.",
    },
    difficulty: "intro",
  }),
];
