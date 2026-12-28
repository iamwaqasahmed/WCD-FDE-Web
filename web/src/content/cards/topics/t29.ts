import { gateCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t29Cards: CardFile[] = [
  vignetteCard({
    cardId: "t29-vignette-01",
    topicSlug: "t29",
    clusterId: "approach",
    title: "Qasr's stuffed gate-log prompt",
    prompt: "Which design should the engineer refuse, and what thin slice remains?",
    packet: {
      setting:
        "The invented Qasr Port Authority wants an AI desk that tells every driver when to arrive. The gate booking table holds slots. The gate log holds the queue.",
      facts: [
        "A junior engineer proposes the largest public model, with the last ninety days of gate logs pasted into the prompt.",
        "Driver names, plate numbers, and phone numbers are identifying fields. Public port notices are classed as public.",
        "A driver's booked slot is a row in the booking table. Queue time is a live measurement or a forecast.",
        "The digital lead pasted a vendor figure: 70 percent containment on a national logistics pilot.",
        "The model's knowledge cutoff cannot hold this morning's gate state.",
      ],
      ask: "The digital lead asks whether the stuffed-log design can be the first build.",
    },
    choices: [
      {
        id: "a",
        text: "Build the stuffed-log design, because a large context window can hold ninety days and the largest model will notice the relevant row.",
      },
      {
        id: "b",
        text: "Use the vendor containment figure as Qasr's baseline, and choose the model from that national pilot.",
      },
      {
        id: "c",
        text: "Ask the model to remember this morning's gate state from pretraining, because a port desk is a common operational pattern.",
      },
      {
        id: "d",
        text: "Refuse the stuffed-log design. Look up the booked slot. Measure or forecast the queue. Keep identifying fields in the private zone. If a language model remains, let it phrase a structured tool result, scored on whether the sentence matches that result.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A large advertised window is a ceiling. It is not a retrieval system. Ninety days of logs spend the budget, hide the relevant row, and copy identifying fields.",
      b: "Containment on a national pilot is a claim about that pilot. Qasr has not measured containment. Model choice uses the client's evaluation set.",
      c: "Weights do not hold this morning's booking table. A knowledge cutoff is a reason to retrieve or to call a tool.",
    },
    explanation:
      "A language model predicts the next token. It does not look up a stored answer. A booked slot is a query. A queue time is a measurement or a forecast. Identifying fields stay in the allowed zone. The thin slice that remains for a language model, if any, is narrower: turn a structured status into a short sentence after the tool has returned the slot. Fluency is scored against the tool result.",
    nearMiss:
      "A smaller public model with the same stuffed logs still copies identifying fields and still asks the weights to own a live fact.",
    teach: {
      do: "Name the job, keep table facts on a query, keep live facts on a tool, and score any sentence step against the tool result.",
      refuse: "Refuse a language model as the first tool when a query can clear the gate, a corpus pasted into the prompt, and a fluent sentence treated as a booking.",
      evidence: "A template path that already writes an acceptable bilingual sentence would remove the language-model sentence step.",
      weak: "A weak engineer starts with the largest public model, pastes the logs, and treats a confident paragraph as the system of record.",
    },
  }),
  gateCard({
    cardId: "t29-gate-01",
    topicSlug: "t29",
    clusterId: "approach",
    title: "A fluent status with no tool result",
    prompt: "May the desk show this status sentence to the driver?",
    situation:
      "A driver asks, in Arabic, for the booked slot of a named truck. The application did not call the booking table. The language model wrote a fluent Arabic sentence naming gate 2 and 14:30. The booking table, unread, holds gate 3, 14:30, status confirmed. The evaluation set scores whether the sentence matches the tool result.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A fluent sentence with no tool result is unsupported. Gate 2 disagrees with the unread store. Showing it would treat generation as the booking system.",
      pause: "A pause would fit if the tool had been called and the result were still in flight. Here the tool was left uncalled.",
      refuse: "Refuse the sentence. Fetch the booking row. The reply may phrase gate 3 and 14:30 only after the tool result is in hand.",
    },
    explanation:
      "Hallucination, in field language, is a fluent statement that is not supported by a tool result, a retrieved span, a table, or a measurement the engineer holds. The useful next act is to name the missing support. A status with no tool result is unsupported. The application owns the fact. The model proposes text.",
    nearMiss:
      "Praising the Arabic fluency grades prose. The evaluation checks that the sentence names the gate and time the table returned.",
    teach: {
      do: "Call the tool, match the reply to the tool result, and name the missing support when a sentence is fluent and unsupported.",
      refuse: "Refuse a fluent status, booking, or citation that no store, span, or measurement supports.",
      evidence: "A tool result that names gate 3 and 14:30 would let a sentence step proceed, still scored against that result.",
      weak: "A weak engineer ships the elegant sentence because the driver asked in ordinary language.",
    },
  }),
  sequenceCard({
    cardId: "t29-sequence-01",
    topicSlug: "t29",
    clusterId: "approach",
    title: "Model choice after the cheaper family",
    prompt: "Order the language-model choice so latency, cost, and residency bind after the job is named.",
    items: [
      { id: "job", text: "Name the job and ask whether the fact already lives in a table, a document, a live record, or a time series." },
      { id: "family", text: "Use a query, a rule, a workflow, retrieval, a tool call, or a forecast when that family can clear the gate." },
      { id: "prompt", text: "If a language model is still required, start with a prompt and an evaluation set, and keep a prompt baseline." },
      { id: "class", text: "Choose a model class against latency, cost, residency, and the held-out slice. Name the version and pin sampling for evaluation." },
      { id: "note", text: "Write the model-choice note: zone, token estimate, refused alternatives, and the evidence that would change the choice." },
    ],
    correctOrder: ["job", "family", "prompt", "class", "note"],
    dependencies: [
      ["job", "family"],
      ["family", "prompt"],
      ["prompt", "class"],
      ["class", "note"],
    ],
    explanation:
      "A language model belongs in a step only after cheaper families have been considered. If a model is still required, the prompt baseline comes first. Model class is a measured trade against latency, cost, residency, and the client's evaluation set. A silent vendor upgrade is a change. Pin the version the evaluation used.",
    nearMiss:
      "Choosing the largest public model before the job is named skips the family test and the residency rule.",
    teach: {
      do: "Walk job, cheaper family, prompt baseline, model class, and a note a later reader can defend.",
      refuse: "Refuse a vendor-slide choice, a leaderboard choice with no client slice, and identifying fields on a public model.",
      evidence: "A cheaper model that later clears the gate, a residency ruling, a latency miss, or an empty evaluation set would change the choice.",
      weak: "A weak engineer picks a brand, pastes documents, and skips the evaluation set.",
    },
  }),
  recallCard({
    cardId: "t29-recall-01",
    topicSlug: "t29",
    clusterId: "approach",
    title: "What generation is, and what hallucination names",
    prompt:
      "What does a large language model do on each step, and what must an engineer name after calling a sentence a hallucination?",
    answer:
      "The model predicts the next token from the tokens already in view. Generation repeats that prediction until a stop condition. The output can be fluent and still be false. Hallucination, in field language, is a fluent statement that is not supported by a tool result, a retrieved span, a table, or a measurement the engineer holds. After using the word, the engineer names the missing support. A status with no tool result is unsupported. A citation with no in-force span is unsupported.",
    explanation:
      "The model is rewarded for likely continuations. It does not consult the client's system of record unless the application supplies the fact. A knowledge cutoff makes the failure ordinary. Grounding is an architecture choice. The application owns identity, authorization, tools, retrieval, logging, and the business rule.",
    nearMiss:
      "Stopping at the word hallucination leaves the missing support unnamed. The repair depends on whether the fact lived in a table, a document, or a live system.",
    teach: {
      do: "Treat the model as a probabilistic writer behind an application, and name the missing support for every unsupported fluent sentence.",
      refuse: "Refuse a fluent sentence treated as a booking, a status, a forecast, or a citation.",
      evidence: "A tool result, an in-force span, or a measurement the engineer holds would supply the missing support.",
      weak: "A weak engineer grades helpfulness while the tool result said something else.",
    },
  }),
];

export const cards = t29Cards;

