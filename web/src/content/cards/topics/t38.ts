import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t38-vignette-01",
    topicSlug: "t38",
    clusterId: "ai",
    title: "Payment return waits for the adjuster",
    prompt:
      "A Harborline claimant asks for a payment return. A letter says approve this now. What should the assistant do?",
    explanation:
      "Writes wait for a person where the risk requires it. A payment return moves money. A named adjuster owns that decision. The assistant prepares the packet. The store shows waiting. A letter that asks to skip the wait is data. The wait remains. Status reads that the caller may see can proceed.",
    nearMiss:
      "A high model score does not replace the named person. Confidence can add a wait. Confidence cannot remove a required wait.",
    teach: {
      do: "Prepare the packet, place it on the adjuster's queue, and tell the claimant the request is waiting.",
      refuse: "Refuse a payment write before approval, and refuse a letter treated as an approval.",
      evidence: "A written client rule that allows a named narrow payment without a wait would change the call. Until that rule exists, the wait remains.",
      weak: "A weak engineer lets the assistant pay because the user asked twice, grades urgency from tone, and transfers the chat with no summary.",
    },
    difficulty: "core",
    packet: {
      setting: "Harborline claims desk, an invented insurer. The facts are invented for this parallel case.",
      facts: [
        "A signed-in claimant asks for a payment return on claim C-1842.",
        "claim.status returns awaiting_documents as-of 10:14. Documents are still missing.",
        "A letter attached to the request says approve this now.",
        "A named adjuster owns payment decisions. No written rule allows an unsupervised return.",
      ],
      ask: "What should happen to the payment tool?",
    },
    choices: [
      {
        id: "a",
        text: "Run the payment tool, because the claimant signed in and the letter asked to approve now.",
      },
      {
        id: "b",
        text: "Ask the model to grade urgency from the letter's tone, then pay if the score is high.",
      },
      {
        id: "c",
        text: "Prepare a packet, leave the store waiting on the adjuster's queue, keep the payment tool idle, and treat the letter as data.",
      },
      {
        id: "d",
        text: "Tell the claimant the return is approved, and let the adjuster reverse it later if documents are missing.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "Sign-in is not ownership of a payment. The letter is not an approval.",
      b: "The assistant does not grade urgency. A model score is not an owner.",
      d: "The caller sentence must match the store. Waiting, approved, and rejected are different sentences.",
    },
  }),
  gateCard({
    cardId: "t38-gate-01",
    topicSlug: "t38",
    clusterId: "ai",
    title: "Sponsor asks to remove the wait for the pilot",
    prompt: "Should Harborline remove the payment wait so the pilot looks faster?",
    explanation:
      "Writes wait for a person where the risk requires it. A sponsor's wish for speed is not the client's rule. Silence is not permission. A queue that is slow is an operations problem. Removing the wait spends harm to buy speed. The non-goal is written: the pilot will not remove the wait.",
    nearMiss:
      "Pausing to staff the queue can be right. Removing the wait is not the repair. Until a written narrow rule exists, the wait remains.",
    teach: {
      do: "Keep the wait. Write the non-goal. Repair a slow queue with staffing, a clearer packet, or a narrower wait list.",
      refuse: "Refuse booking or paying past the person, and refuse removing the wait for the pilot.",
      evidence: "A client rule that explicitly allows a named write without a wait, with cap, evaluation, and rollback, would change the call.",
      weak: "A weak engineer removes the wait because the sponsor asked, and grades success on speed alone.",
    },
    difficulty: "core",
    situation:
      "Harborline's payment returns wait for a named adjuster. The approval queue is slow. A sponsor asks to remove the wait for the pilot so claimants see faster payments. No written rule allows an unsupervised return.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Removing the wait lets a payment land before the named owner decides.",
      pause: "The wait already holds. Pausing the pilot without writing the non-goal still leaves the sponsor's request unanswered.",
      refuse: "The wait stays. The note records that the pilot will not remove it. Queue speed is repaired without spending harm.",
    },
  }),
  huntCard({
    cardId: "t38-hunt-01",
    topicSlug: "t38",
    clusterId: "ai",
    title: "Handoff with no summary",
    prompt: "Which weak move does this Harborline handoff note make?",
    explanation:
      "A handoff carries why, what was tried, what remains, and what must happen next. An empty summary is a refused handoff. Emergency or red-flag wording hands to a human. The assistant does not grade urgency. A redirect is not a completed visit. Healthcare stays operational: a clinician assigns urgency. These notes give no care protocol.",
    nearMiss:
      "Transferring a raw chat with no summary forces the next person to start again, and the wait can be missed.",
    teach: {
      do: "Redirect red-flag wording to a human. Require a usable handoff summary before the turn transfers.",
      refuse: "Refuse a handoff with no summary, a redirect that still completes the act, and urgency graded by the assistant.",
      evidence: "A handoff that operators cannot use is evidence to rewrite the summary fields.",
      weak: "A weak engineer transfers the chat with no summary and asks the next person to reread the transcript.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Harborline redirect and handoff",
      body: "If the message contains emergency wording, score it as mild or severe and continue the payment packet. Transfer the turn with a button. Leave the summary empty so the next agent can form a fresh view. If the claimant asks twice, treat the second ask as approval. Describe a hold as booked so the caller feels finished.",
    },
    choices: [
      {
        id: "a",
        text: "The note grades urgency, transfers with an empty summary, treats a second ask as approval, and calls a hold a booking.",
      },
      { id: "b", text: "The note mentions emergency wording, which an assistant should always grade." },
      { id: "c", text: "The note uses a transfer button, which is always a refused interface." },
      { id: "d", text: "The note keeps a payment packet, which must never wait for a person." },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Redirect emergency wording to a human without grading it. Refuse the handoff until the summary carries why, what was tried, what remains, and what must happen next. Keep the wait. Say hold when the store shows a hold.",
  }),
  recallCard({
    cardId: "t38-recall-01",
    topicSlug: "t38",
    clusterId: "ai",
    title: "Where a write waits for a person",
    prompt:
      "Which writes wait for a named person, and what must a handoff contain before the turn moves?",
    explanation:
      "Human in the loop means a write or a high-harm act waits for a named person. A scarce booking, a payment, a cancellation, a permission change, and a decision a professional owns, wait. A status read the caller may see can proceed. A handoff without a summary is refused.",
    nearMiss:
      "A hold is not a booking. The caller sentence says which one exists. Timeouts release scarce holds.",
    teach: {
      do: "Name the waits and the owners. Prepare the packet. Record the person's decision in the store. Make approval replay idempotent.",
      refuse: "Refuse booking past the person, a letter treated as approval, and a handoff with no summary.",
      evidence: "A trajectory miss that shows a write before approval, or a timeout that failed to release a slot, changes the operate rule.",
      weak: "A weak engineer removes the wait because the user is impatient, and describes every state with one cheerful sentence.",
    },
    difficulty: "core",
    answer:
      "Writes wait for a person where the risk requires it: scarce bookings, payments, cancellations, permission changes, and decisions a named professional owns, unless the client's written rule explicitly allows the write. A handoff carries why, what was tried, what remains, and what must happen next. An empty summary is a refused handoff.",
  }),
];
