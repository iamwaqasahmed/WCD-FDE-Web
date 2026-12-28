import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t54-vignette-01",
    topicSlug: "t54",
    clusterId: "security",
    title: "Qadim row gone, index still speaks",
    prompt: "Qadim Benefits Authority received a deletion request. The admin console no longer shows the person's row. Is deletion done?",
    packet: {
      setting: "Invented parallel case: Qadim Benefits Authority. Not a real client. This card is not legal advice.",
      facts: [
        "The application database no longer holds the person's row.",
        "The privacy officer asked the retrieval service a question the person had asked the week before.",
        "The service returned a cited span that still carried the person's own wording, drawn from a stored conversation chunk.",
        "A permitted operations log still returned the same person. Conversation memory still held a language preference.",
        "Nightly backups copy the stores. Embeddings of conversation chunks exist.",
        "An operations reply already told the officer the request was complete.",
      ],
      ask: "What is the deletion decision?",
    },
    choices: [
      {
        id: "a",
        text: "Accept the operations reply. The console is empty, so the person is gone.",
      },
      {
        id: "b",
        text: "Deletion is not done. Map every store, clear index, embeddings, memory, cache, and logs as the rule requires, test retrieval and a permitted log, and write a deletion record that restore can reapply.",
      },
      {
        id: "c",
        text: "Clear conversation memory only, and leave the index because retrieval is plumbing.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Clearing the row alone is not done. The index, memory, and a permitted log still return the person.",
      c: "A vector is a copy. Cache, logs, backups, vendor telemetry, and coding-assistant sessions are stores too.",
    },
    explanation:
      "Deletion clears every store the client's rule requires: row, memory, index, embeddings, cache, logs, traces, backups, and other copies on the map. After deletion, a question the person had asked must not return their span. A permitted log must not return the person. A restore reapplies the deletion record and reruns the test. This is not legal advice. The DPO owns legal questions.",
    nearMiss:
      "Dropping the conversation chunk and leaving its embedding is the near miss. The vector is still a copy of the letter.",
    teach: {
      do: "Classify before sharing. Minimize. Map every store. Delete every store the rule requires. Test deletion. Reapply after restore.",
      refuse: "Row-only deletion, a synthetic filename as privacy proof, embeddings forgotten, and a clock started at a model call.",
      evidence: "A retrieval test that returns no span of that person, a permitted log that no longer returns the person, and a restore drill that does not bring the person back.",
      weak: "An empty admin console, and an officer told the request is complete while the index still speaks.",
    },
  }),
  gateCard({
    cardId: "t54-gate-01",
    topicSlug: "t54",
    clusterId: "security",
    title: "Deletion close on an empty console",
    prompt: "Qadim's operations reply says the deletion request is complete because the row is gone. The index still returns the person's letter. What is the field call?",
    situation:
      "The records officer asked whether deletion is done. The application row is gone. The retrieval index still returns a conversation chunk with the person's wording. Memory still holds a preference. A permitted log still returns the person. Nightly backups have not been addressed. No deletion record exists. The DPO has not written a backup exception. The ask is to close the request now.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Closing now tells the officer the person is gone while several stores still return the person.",
      pause: "Pause would fit if the remaining stores were already being cleared and the officer needed a dated retest. Here the ask is to close on row-only evidence.",
      refuse: "Refuse the close. Clear every store the rule requires. Test retrieval and a permitted log. Write the deletion record. Name backup restore and reapplication.",
    },
    explanation:
      "Deletion is a procedure across stores. An empty console is supporting color. The officer reads the map, the test, and the backup handling. A restore that brings the person back, with no reapplication, undoes the deletion.",
    nearMiss:
      "Pausing the close while still sending the officer a completion reply is the near miss. The claim of completion is the refused act.",
    teach: {
      do: "Follow the person through every store. Keep a deletion record that can be reapplied after restore without putting the letter back into ordinary stores.",
      refuse: "Row-only deletion, and a completion reply before the retrieval test and the log test.",
      evidence: "A deletion-test transcript, a store map, and a restore drill.",
      weak: "The console screenshot offered as the close.",
    },
  }),
  huntCard({
    cardId: "t54-hunt-01",
    topicSlug: "t54",
    clusterId: "security",
    title: "Deletion note that cleared one row",
    prompt: "Read the Qadim deletion note. Which weakness leaves the person findable?",
    artifact: {
      kind: "note",
      title: "Qadim deletion reply, draft",
      body: "The admin console no longer shows the row. Request complete. The retrieval index was not tested. Embeddings were left in place because vectors are not letters. Conversation memory still holds the language preference. The operations log still returns the person identifier. Nightly backup handling is unwritten. No deletion record was stored. A vendor sample folder is named synthetic and was shared without a scan. A neighbouring risk-tier label is cited as the privacy gate. A colleague started a breach clock at the first model call of the morning. The notice timestamp was not read. The note quotes a statute from memory.",
    },
    choices: [
      {
        id: "a",
        text: "The note treats row-only deletion as done, skips index, embeddings, memory, logs, and backups, trusts a synthetic filename, and starts the clock at a model call.",
      },
      {
        id: "b",
        text: "The note is weak because it mentions backups. Backups are outside deletion by definition.",
      },
      {
        id: "c",
        text: "The note should invent a transfer ruling so the officer has a legal answer on the same page.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Map every store. Clear or de-identify each store the rule requires. Drop chunks and embeddings. Drop memory and cache. Redact logs as the rule requires, keeping a named audit exception if the rule requires it. Test retrieval and a permitted log. Write the deletion record. Reapply after restore. Scan a sample before sharing. Start the breach clock at the notice timestamp. Escalate statute questions to the DPO. State that the note is not legal advice.",
    explanation:
      "Deletion clears every store. A synthetic filename is not privacy proof. A risk-tier label does not fill the privacy gate. The clock starts at the notice timestamp. Legal interpretation goes to the DPO. A clinic record follows the records rule and the DPO. PHI is classified. No care advice is given.",
    nearMiss:
      "Testing retrieval and still skipping embeddings and backups is the near miss. Every copy on the map still has to be answered.",
    teach: {
      do: "Write a DPIA-style assessment that matches the architecture. Handle an access request as an export of named stores.",
      refuse: "Legal advice from a slide, a prompt-only residency map, and a neighbouring certificate offered as the privacy gate.",
      evidence: "An access export that names every store, a scan report, and a notice with a timestamp.",
      weak: "A completion reply, an unscanned sample, and a clock started when the team finished investigating.",
    },
  }),
  sequenceCard({
    cardId: "t54-sequence-01",
    topicSlug: "t54",
    clusterId: "security",
    title: "Deletion across every store",
    prompt: "Put the Qadim deletion steps in order.",
    items: [
      { id: "confirm", text: "Confirm the request and the identity, including joined identifiers that belong to the same person." },
      { id: "map", text: "Read the store map: row, memory, index, embeddings, cache, logs, traces, backups, vendor, coding assistant." },
      { id: "clear", text: "Clear or de-identify every store the rule requires, and write the deletion record." },
      { id: "test", text: "Test retrieval with a question the person had asked, test a permitted log, and confirm restore reapplies the deletion." },
    ],
    correctOrder: ["confirm", "map", "clear", "test"],
    dependencies: [
      ["confirm", "map"],
      ["map", "clear"],
      ["clear", "test"],
    ],
    explanation:
      "Identity comes first, including a joined twin. The map names every store. Clearing follows the map. The test decides whether deletion is done. Restore reapplies the record and reruns the test. Named audit exceptions stay named.",
    nearMiss:
      "Clearing stores before the map is read is the near miss. An omitted store leaves the person findable.",
    teach: {
      do: "Follow the person, not one identifier. Tell the officer what happens to backups in the words the rule requires.",
      refuse: "A screenshot of one table as the deletion test.",
      evidence: "Retrieval silence, a clean permitted log, and a restore drill.",
      weak: "Row cleared, index untested, backup unmentioned.",
    },
  }),
];
