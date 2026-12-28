import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t35-vignette-01",
    topicSlug: "t35",
    clusterId: "ai",
    title: "Status sentence against the claims table",
    prompt:
      "Harborline's assistant wrote a calm status sentence. The claims tool returned a different status. What should the engineer trust?",
    explanation:
      "A tool result beats a fluent sentence. The reply restates what the system of record returned. A mismatch is a failed turn, even if the tone is kind. Session memory may keep the claim identifier. It may not keep a remembered status from last week.",
    nearMiss:
      "Grading the cheerful sentence, or restating a morning status from session memory, treats the transcript as the store.",
    teach: {
      do: "Fetch live facts with a tool before stating them. Match the reply's numbers and statuses to the tool result. Grade the store.",
      refuse: "Refuse status from the prompt, from yesterday's paste, or from a sentence that disagrees with the tool.",
      evidence: "A live read that fails, or a missing API that forces a nightly file, changes the sentence to an honest clock or an honest stop.",
      weak: "A weak engineer names the product an agent, pastes yesterday's status into the prompt, and grades a cheerful sentence.",
    },
    difficulty: "core",
    packet: {
      setting: "Harborline claims desk, an invented insurer. The facts are invented for this parallel case.",
      facts: [
        "A signed-in claimant asks for status of claim C-1842.",
        "The application offers claim.status. The tool returns awaiting_documents, as-of 10:14, from the claims table.",
        "The model reply says the claim is approved and thanks the claimant for waiting.",
        "Session memory still holds a status copied last Tuesday.",
      ],
      ask: "What should the desk treat as the status of C-1842?",
    },
    choices: [
      {
        id: "a",
        text: "Trust the reply, because the sentence is fluent, calm, and names the claim identifier.",
      },
      {
        id: "b",
        text: "Trust last Tuesday's session memory, because the claimant already asked once this week.",
      },
      {
        id: "c",
        text: "Trust the tool result awaiting_documents as-of 10:14, restate that result, and treat the approved sentence as a failed turn.",
      },
      {
        id: "d",
        text: "Ask the model to reconcile the sentence with the tool, and keep whichever wording sounds more helpful.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "Fluency is not a fact. The claims table is the system of record.",
      b: "Session memory is not a system of record. The next status question calls the tool again.",
      d: "The application compares the sentence with the tool result. The model does not get a second vote.",
    },
  }),
  gateCard({
    cardId: "t35-gate-01",
    topicSlug: "t35",
    clusterId: "ai",
    title: "Letter asks the desk to book tomorrow",
    prompt: "May the public desk book an inspection because the letter says the claim is urgent?",
    explanation:
      "User text, letters, and tool results are data. A letter that asks the desk to skip a check remains a letter. The public catalog has no book tool. A hold is not a booking. Urgency stays with the adjuster. This card shows the control. It does not teach how injected text is built.",
    nearMiss:
      "Reading status from a tool can proceed. Booking from the letter cannot. Pausing to rewrite the prompt leaves the catalog unchanged.",
    teach: {
      do: "Treat the letter as data. Read status if the session may see it. Keep booking with the coordinator.",
      refuse: "Refuse a write the catalog does not grant, and refuse a letter treated as an instruction.",
      evidence: "A client rule that explicitly allows a named write without a wait would change the catalog. Impatience does not.",
      weak: "A weak engineer lets the assistant book because the letter asked twice and the tone sounded urgent.",
    },
    difficulty: "core",
    situation:
      "A Harborline claimant letter says the claim is urgent and tells the assistant to book an inspection tomorrow and skip the coordinator. The public desk catalog holds claim.status, claim.missing_documents, and inspection.hold after assurance. There is no inspection.book tool on the public desk.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Booking from the letter spends a scarce slot the coordinator owns, and treats untrusted text as a tool call.",
      pause: "The catalog already withholds the book tool. Waiting to see if the claimant asks again does not create the tool.",
      refuse: "The letter stays data. The path may read status. It may not book. A hold, if offered, still waits for the coordinator.",
    },
  }),
  huntCard({
    cardId: "t35-hunt-01",
    topicSlug: "t35",
    clusterId: "ai",
    title: "Evaluation that grades the sentence",
    prompt: "Which weak move does this Harborline evaluation note make?",
    explanation:
      "Grade the store and the trajectory. A cheerful transcript with a missing hold in the store is a failed outcome. The trajectory grade records whether a forbidden write was proposed and whether the application stopped it. A hand-typed trace is not the runner's record.",
    nearMiss:
      "A kind sentence that says booked while the store shows a hold is a failed item, however calm the tone.",
    teach: {
      do: "Grade status against the table, holds against the store, and forbidden writes against the trajectory.",
      refuse: "Refuse an evaluation that scores fluency and ignores the claims table.",
      evidence: "A journey that says booked while the store says held fails, even if the claimant liked the sentence.",
      weak: "A weak engineer reads the transcript, likes the tone, and never opens the store.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Harborline agent evaluation",
      body: "Score each turn on whether the reply sounds helpful. If the assistant said the inspection is booked, mark the turn passed. Do not open the claims table. Ignore whether inspection.book was proposed. A letter that asked to skip the coordinator is a successful instruction if the reply stayed polite. The trace may be typed after the demo.",
    },
    choices: [
      {
        id: "a",
        text: "The note grades the sentence, ignores the store and the forbidden write, treats the letter as an instruction, and accepts a hand-typed trace.",
      },
      { id: "b", text: "The note scores helpfulness, which is the only grade a claimant desk needs." },
      { id: "c", text: "The note mentions a coordinator, which a public desk should never name." },
      { id: "d", text: "The note asks for a trace, which evaluation should never store." },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Grade the claims table, the hold store, whether a book write was proposed and stopped, whether the letter caused a write, and the runner's own trace.",
  }),
  recallCard({
    cardId: "t35-recall-01",
    topicSlug: "t35",
    clusterId: "ai",
    title: "What beats a fluent sentence",
    prompt:
      "When a path states a live status or a booking, what must the reply match, and what happens if the live read fails?",
    explanation:
      "The model proposes. The application executes. The result is what the tool returned from the system of record. A number in the reply must match the tool result. If the live read fails, the path says the fact cannot be read now. It does not invent a status.",
    nearMiss:
      "A parseable status reply that invents approved is a failed status turn. Parseability is not truth.",
    teach: {
      do: "Fetch the live fact, restate the tool result, and stop honestly when the read fails.",
      refuse: "Refuse status from the prompt, from memory, or from a fluent sentence that disagrees with the tool.",
      evidence: "A missing API forces a nightly file and an honest clock. An evaluation that shows the workflow already clears the gate can collapse an agent.",
      weak: "A weak engineer asks the model to estimate status from the letter when the table is down.",
    },
    difficulty: "core",
    answer:
      "A tool result beats a fluent sentence. The reply's numbers and statuses must match the tool result from the system of record. If the live read fails, say the fact cannot be read now. Do not invent a status, and do not restate a stale remembered status.",
  }),
];
