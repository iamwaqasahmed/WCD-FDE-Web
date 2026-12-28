import { gateCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t40-vignette-01",
    topicSlug: "t40",
    clusterId: "integration",
    title: "Portal retry opens a second approval",
    prompt:
      "Harbor Mutual's intake portal retries claim.submitted when the desk does not answer in five seconds. The weak consumer opened two approvals. What must the consumer do?",
    explanation:
      "At-least-once delivery means the same notice may arrive more than once. Idempotency means doing the same event twice changes nothing. The consumer records event identity and the business write together. A duplicate event_id finds the record and leaves the write unchanged. A later claim.corrected with a higher sequence is a correction, not a replay.",
    nearMiss:
      "The producer never retries is a claim. A design that assumes exactly-once delivery on the wire will write twice.",
    teach: {
      do: "Name the event identity. Apply once. Record identity and write together. Acknowledge after the write is durable.",
      refuse: "Refuse a second write because a second delivery arrived, and refuse a consumer that acknowledges before the write is durable.",
      evidence: "A producer that now publishes a stable event identity, or a sequence number the owner now emits, changes the consumer key.",
      weak: "A weak engineer inserts an approval row on every POST and lets the clerk pay attention to both.",
    },
    difficulty: "core",
    packet: {
      setting: "Harbor Mutual claims desk, an invented insurer. The facts are invented for this parallel case.",
      facts: [
        "The portal emits claim.submitted with event_id, claim_id, event_time, and the intake fields.",
        "The portal retries when the desk consumer does not answer within five seconds. Delivery is at-least-once.",
        "A weak consumer inserted an approval row on every POST. The portal timed out, retried, and the desk opened two approvals.",
        "The desk must open one approval task per submitted claim.",
      ],
      ask: "What should the consumer do on the second delivery of the same event_id?",
    },
    choices: [
      {
        id: "a",
        text: "Open a second approval, because a second POST is a second citizen request.",
      },
      {
        id: "b",
        text: "Acknowledge first so the portal stops retrying, then write the approval if the process is still up.",
      },
      {
        id: "c",
        text: "Ask the portal to promise exactly-once delivery, and keep inserting until that promise arrives.",
      },
      {
        id: "d",
        text: "Find the recorded event_id, write nothing new, acknowledge, and leave the store with one approval.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A second delivery of the same identity is a duplicate, not a new business fact.",
      b: "Acknowledging before the durable write can lose the case if the worker dies.",
      c: "Exactly-once processing is a consumer property. The wire may still deliver twice.",
    },
  }),
  gateCard({
    cardId: "t40-gate-01",
    topicSlug: "t40",
    clusterId: "integration",
    title: "Replay the day's webhooks after an outage",
    prompt: "May Harbor Mutual replay the day's webhooks after a consumer outage?",
    explanation:
      "Replay is not a new fact. Replaying a file, a queue, or a webhook history re-applies identities. The consumer's apply-once rule is what makes replay safe. Replay without apply-once is a second incident. Operators may replay after an incident when apply-once is in place.",
    nearMiss:
      "Refusing every replay would leave the outage unrepaired. Going without apply-once would open a second approval per claim.",
    teach: {
      do: "Replay only through the apply-once consumer. Treat each replayed identity as the same fact.",
      refuse: "Refuse a replay treated as new work, and refuse a replay job that opens a second case.",
      evidence: "Apply-once in the store, with a unique identity constraint, is the evidence that replay is safe.",
      weak: "A weak engineer replays last night's file to be safe without a dedupe key.",
    },
    difficulty: "core",
    situation:
      "Harbor Mutual's consumer was down for two hours. The portal still holds the day's claim.submitted webhooks. Apply-once is in place: event_id is unique, and a duplicate finds the record. The claims supervisor asks to replay the day's webhooks so missed approvals open.",
    correct: "go",
    criticalIfGo: true,
    why: {
      go: "Apply-once is in place. Replay re-applies identities and leaves one approval per claim. Replay is not new work.",
      pause: "The identities and the unique constraint are already named. Waiting leaves missed claims unopened.",
      refuse: "Refusing a safe replay leaves the outage unrepaired. The refuse call belongs when apply-once is missing.",
    },
  }),
  sequenceCard({
    cardId: "t40-sequence-01",
    topicSlug: "t40",
    clusterId: "integration",
    title: "Verify, apply once, then acknowledge",
    prompt: "Put Harbor Mutual's webhook consumer in the order a duplicate cannot break.",
    explanation:
      "Verify the webhook on the raw body. Parse after verify. A secret URL is not authentication. Validate the payload. Record identity and the business write together. Acknowledge after the write is durable. Treat replay as the same identities. A later sequence is a correction.",
    nearMiss:
      "Checking a signature after parsing and re-serializing the JSON can break a valid signature. Disabling the check until later is a refused act.",
    teach: {
      do: "Authenticate the producer on the raw body, apply once, then acknowledge.",
      refuse: "Refuse an unsigned inbound path, a second write on replay, and a test that sleeps and hopes.",
      evidence: "A signature the current library cannot verify is a reason to add verification, not to skip it.",
      weak: "A weak engineer skips the signature because the URL is secret, then treats a replay as new work.",
    },
    difficulty: "core",
    items: [
      { id: "verify", text: "Verify the signature and the timestamp window on the raw body. Refuse an unsigned call. Parse after verify." },
      { id: "validate", text: "Validate the payload. Ignore unknown fields. Dead-letter a missing event_id or claim_id." },
      { id: "apply", text: "Record event_id and the approval write together. A duplicate event_id leaves one approval. A higher sequence is a correction." },
      { id: "ack", text: "Acknowledge after the write is durable. A later replay of the same identities changes nothing." },
    ],
    correctOrder: ["verify", "validate", "apply", "ack"],
    dependencies: [
      ["verify", "validate"],
      ["validate", "apply"],
      ["apply", "ack"],
    ],
  }),
  recallCard({
    cardId: "t40-recall-01",
    topicSlug: "t40",
    clusterId: "integration",
    title: "Replay is not a new fact",
    prompt:
      "When a producer, a network, or an operator delivers the same notice twice, what must the consumer do, and how is a correction different from a replay?",
    explanation:
      "Most operational streams deliver at least once. The honest design is at-least-once delivery plus an idempotent consumer. Replay re-applies identities. A new identity or a higher sequence on the same business object may change state. Deduplicating on the wrong key either drops a correction or applies a duplicate.",
    nearMiss:
      "A second copy of sequence 1 is a replay. Sequence 2 after sequence 1 is a correction. Arrival order alone is not the rule.",
    teach: {
      do: "Apply once on the named identity. Treat replay as the same fact. Treat a later sequence as a correction.",
      refuse: "Refuse a second approval from one claim.submitted, and refuse a replay treated as a new business fact.",
      evidence: "A stable event identity the owner now publishes, or a sequence field, changes the consumer rule.",
      weak: "A weak engineer opens a second case because the tray arrived twice.",
    },
    difficulty: "core",
    answer:
      "Replay is not a new fact. A second delivery of the same identity leaves the business state unchanged. The consumer records identity and write together and acknowledges after the write is durable. A later sequence or a new correction identity may change fields on the same business object. It does not open a second approval.",
  }),
];
