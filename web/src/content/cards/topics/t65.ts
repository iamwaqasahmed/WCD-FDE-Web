import { gateCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t65-vignette-01",
    topicSlug: "t65",
    clusterId: "ai",
    title: "Overnight restart loses the adjuster wait",
    prompt:
      "A Northharbor claim waited two days for an adjuster. The process restarted overnight. What must the path do so the wait survives?",
    explanation:
      "Durable orchestration keeps workflow state outside a single process. A human wait is a state, not a blocked thread. Memory is not the store. After a restart the wait must still be there. A second intake of the same partner key is a replay. The client forbids a new engine this quarter, so a durable table and a worker are the honest path.",
    nearMiss:
      "A demo that never restarts is not a crash test. The morning queue showing unassigned work is the evidence the wait lived in memory.",
    teach: {
      do: "Persist the instance and the wait, crash-test the restart, and treat a second delivery of the same key as a replay.",
      refuse: "Refuse an in-memory wait, a sleep in the worker, and a second claim opened because intake ran again.",
      evidence: "A restart that loses the wait, or a double write on retry, changes the design. A client engine ruling changes the runner, not the need to persist.",
      weak: "A weak engineer sleeps in process and hopes the machine stays up.",
    },
    difficulty: "core",
    packet: {
      setting: "Northharbor Mutual, an invented insurer. The facts are invented for this parallel case.",
      facts: [
        "A first notice of loss arrives with a partner key. The path is receive, check completeness, hold for an adjuster, wait, then open the claim file.",
        "The claim waits two days. The worker restarts overnight.",
        "In the weak design the wait lived in memory. In the morning the claim appeared unassigned. A second intake run opened a second held review.",
        "Northharbor already runs PostgreSQL and a small worker fleet. They forbid a new orchestration engine this quarter.",
      ],
      ask: "What should the durable design do?",
    },
    choices: [
      {
        id: "a",
        text: "Keep the wait in process memory, and add a longer sleep so the adjuster has more time.",
      },
      {
        id: "b",
        text: "Install a new orchestration engine this quarter, because a table cannot hold a two-day wait.",
      },
      {
        id: "c",
        text: "Write the instance and the waiting-for-person state to the durable table, resume after restart, and treat the second intake of the same key as a replay.",
      },
      {
        id: "d",
        text: "Open a second claim file on restart so the morning queue looks busy and the lost wait is replaced.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "A process has a lifetime. Any wait that lives only in that process ends with it.",
      b: "If a new engine is forbidden, still persist the wait. A table and a worker can be durable.",
      d: "A second intake of the same key is a replay. It must not open a second held review.",
    },
  }),
  gateCard({
    cardId: "t65-gate-01",
    topicSlug: "t65",
    clusterId: "ai",
    title: "Skip durability because the engine is forbidden",
    prompt: "May Northharbor keep the adjuster wait in memory because a new engine is forbidden?",
    explanation:
      "If a new engine is forbidden, still persist the wait. Durability is the application's job. An agent runtime that keeps the wait in the process is the same memory failure. Prefer the store and the runner the client can operate.",
    nearMiss:
      "Choosing a table instead of an engine is allowed. Skipping durability is not. Pausing to procure an engine still leaves tonight's wait in memory.",
    teach: {
      do: "Persist the wait in a store the client already runs. Write how to find a stuck instance and how to retry a dead letter.",
      refuse: "Refuse skipping durability because Temporal or another engine is not allowed.",
      evidence: "A client ruling that later allows an engine can change the runner. A lost wait on restart already requires a durable store.",
      weak: "A weak engineer treats the engine ruling as permission to sleep in process.",
    },
    difficulty: "core",
    situation:
      "Northharbor forbids a new orchestration engine this quarter. A vendor offers an agent runtime that handles memory. Asked where the wait lives after a restart, the vendor says the process. The team proposes to keep the two-day adjuster wait in memory until an engine is allowed.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "An in-memory wait disappears on the first restart, engine or no engine.",
      pause: "The wait can be persisted tonight in PostgreSQL. Waiting for an engine leaves the next restart unsafe.",
      refuse: "The engine stays refused this quarter. The wait is still written to the durable table the client can operate.",
    },
  }),
  sequenceCard({
    cardId: "t65-sequence-01",
    topicSlug: "t65",
    clusterId: "ai",
    title: "Receive, persist, wait, compensate",
    prompt: "Put Northharbor's intake path in the order a crash must not break.",
    explanation:
      "Receipt is not the business write. Acknowledgement is not completion. Persist the instance, wait durably for the person, retry with the same key, and compensate a failed later step. If notify fails, keep the claim file and retry notify. Do not open a second claim. If the adjuster never acts, the timeout escalates. The orchestrator does not invent approval because a timeout passed.",
    nearMiss:
      "Acknowledging before the durable write loses the case if the worker dies. A retry that mints a new key can open a second hold.",
    teach: {
      do: "Persist, wait durably, retry with the same key, and compensate a failed later step.",
      refuse: "Refuse ack before persist, a double write on retry, and a hold that stays open after a later failure.",
      evidence: "A crash test, a replay test, a compensation test, and a timeout test are the evidence. A happy demo is not.",
      weak: "A weak engineer treats a partner ack as a completed intake.",
    },
    difficulty: "core",
    items: [
      { id: "persist", text: "Receive the notice, check the partner key, and write the instance to the durable store before acknowledging." },
      { id: "wait", text: "Place the adjuster hold and persist waiting-for-person so a restart still shows the queue." },
      { id: "retry", text: "Retry transient failures with the same idempotency key. A second delivery of the same key is a replay." },
      { id: "compensate", text: "If notify fails, keep the claim file and retry notify. If the wait times out, escalate. Do not invent approval." },
    ],
    correctOrder: ["persist", "wait", "retry", "compensate"],
    dependencies: [
      ["persist", "wait"],
      ["wait", "retry"],
      ["retry", "compensate"],
    ],
  }),
  recallCard({
    cardId: "t65-recall-01",
    topicSlug: "t65",
    clusterId: "ai",
    title: "Where a human wait must live",
    prompt:
      "Where must in-flight workflow state live when a person may take hours or days, and what must a retry and a failed later step do?",
    explanation:
      "The workflow store is the system of record for in-flight work: current state, wait, timeout, retry count, and idempotency key. A retry must not double-write. A failed later step must release a hold or a reserve, or mark a visible failed state with a human owner. A custom worker plus a durable table can be enough. An in-memory wait is not enough.",
    nearMiss:
      "The worker will remember is a claim until a restart test shows the wait still there.",
    teach: {
      do: "Name the durable store, persist the wait, retry with the same key, and write the compensation.",
      refuse: "Refuse memory as the wait, ack as completion, and a new engine the client cannot operate.",
      evidence: "Crash tests that lose a wait, double writes on retry, and an operate burden the client cannot staff change the choice.",
      weak: "A weak engineer demos a happy wait and never restarts the worker.",
    },
    difficulty: "core",
    answer:
      "In-flight state lives in a durable store outside a single process. A human wait is a persisted state. A retry uses the same idempotency key and must not double-write. A failed later step compensates: release the hold, reverse the reserve, or mark a visible failed state. If a new engine is forbidden, the wait is still persisted.",
  }),
];
