import { huntCard, matchCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t49-vignette-01",
    topicSlug: "t49",
    clusterId: "operations",
    title: "Mina hours after a circular change",
    prompt: "Mina Port Authority drivers hear that the evening gate is still open after it has closed. CPU is quiet. The operations lead wants the model retrained. What should the FDE do first?",
    packet: {
      setting: "Invented parallel case: Mina Port Authority. Not a real client.",
      facts: [
        "Gate hours live in a circular. The assistant retrieves the circular in force, cites it, and answers from that citation.",
        "A cache sits in front of hours answers. A later circular has already been published.",
        "Hours traces show cache hits on the previous document identifier and no retrieval span after the publication time.",
        "Queue-status turns completed with a fluent length after the yard-queue tool span failed.",
        "CPU on the serving machines stayed flat. Prompt text is forbidden on the default log.",
      ],
      ask: "What is the reconstruction?",
    },
    choices: [
      {
        id: "a",
        text: "Retrain the model this afternoon. Quiet CPU and a fluent hours reply show that hosts are healthy, so the weights must have drifted.",
      },
      {
        id: "b",
        text: "Open the replay. Drop the hours cache on the document change. Count the failed queue tool. Reconstruct start, detection, change, action, and recovery from telemetry.",
      },
      {
        id: "c",
        text: "Change sampling settings so the decode is more conservative, and leave the cache in place.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A quiet CPU does not close a bad-answer ticket. The stale fact is a document, and the store that kept serving it is a cache.",
      c: "A sampling change leaves the cached sentence in place. Drivers continue to hear the previous close.",
    },
    explanation:
      "CPU is host context. The board has to show latency, tool failures, citation presence, cache freshness, cost, and drift slices. A completed turn can still be wrong. Reconstruction opens the replay before a cause is named. Default capture is metadata: request identifier, document identifier, cache key, and hash.",
    nearMiss:
      "Blaming the model after opening only the host board is the near miss. The feed and the cache still have to be read.",
    teach: {
      do: "Trace the request. Join signals on a request identifier. Invalidate the cache when the justifying document changes. Reconstruct before naming a cause.",
      refuse: "A CPU-only close, a retrain-first repair, prompt text in a public log, and a shadow promotion with no comparison record.",
      evidence: "A cache hit whose document is no longer in force, a failed tool span behind a fluent reply, or a drift slice that fails while the average holds.",
      weak: "A host board treated as the incident board, and a ticket closed because CPU was quiet.",
    },
  }),
  huntCard({
    cardId: "t49-hunt-01",
    topicSlug: "t49",
    clusterId: "operations",
    title: "Completed turn treated as correct",
    prompt: "Read the Mina board note. Which weakness hides the desk failure?",
    artifact: {
      kind: "dashboard",
      title: "Mina waiting-time board, draft",
      body: "Panels: host CPU, memory, and disk. Turn completion is marked successful whenever the replica returns HTTP 200. Tool timeouts are not counted. Cache hit rate is shown. Cache freshness against the circular feed is not shown. Cost is a monthly invoice total, unsplit by chat and batch. Debug capture writes the driver question and the driver identifier to a shared log. A shadow candidate wrote one live reply during a trial. The note says the model drifted because CPU stayed quiet.",
    },
    choices: [
      {
        id: "a",
        text: "The board grades hosts and completed turns, hides tool failure and stale cache, logs private text, and lets shadow change the user reply.",
      },
      {
        id: "b",
        text: "The board is weak because CPU is present. Host metrics should be removed entirely.",
      },
      {
        id: "c",
        text: "The board should add more model-vendor latency charts and treat those charts as the client incident board.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Keep CPU as host context. Add turn latency, tool-failure rate by tool name, citation presence, cache freshness against the feed, and cost split by path and site. Capture metadata by default. Keep shadow off the user reply. Reconstruct from request identifiers before naming drift.",
    explanation:
      "A fluent reply after a failed status tool is an implicit error. A cache hit whose justifying document is no longer in force is a stale answer. A log that retains the letter is a second copy. Shadow outputs belong in a comparison record. The live path answers the user.",
    nearMiss:
      "Removing CPU entirely is the near miss. Host lines remain useful context. They are not the incident board.",
    teach: {
      do: "Count tool failures even when the turn completed. Tie cache invalidation to document change. Split cost by path.",
      refuse: "A completed turn treated as a correct turn, and a vendor dashboard treated as the client board.",
      evidence: "A trace with a failed tool span, or a cache listing that still holds the previous document identifier.",
      weak: "A quiet CPU line, a successful span status, and a cause named before the replay.",
    },
  }),
  matchCard({
    cardId: "t49-match-01",
    topicSlug: "t49",
    clusterId: "operations",
    title: "Signal to reconstruction",
    prompt: "Match each Mina signal to what it lets an operator reconstruct.",
    pairs: [
      {
        id: "p1",
        left: "Trace with a failed yard-queue tool span",
        right: "The status turn completed after the fact was missing, even if the reply stayed fluent.",
      },
      {
        id: "p2",
        left: "Cache hit on the previous circular identifier after publication",
        right: "Hours answers stayed fast and stale because invalidation was not tied to the feed.",
      },
      {
        id: "p3",
        left: "Request identifier on metrics, traces, and logs",
        right: "The operator can join the three signals for one driver ticket.",
      },
      {
        id: "p4",
        left: "Host CPU line",
        right: "Serving machines were quiet. The line does not report a fluent wrong hours answer.",
      },
    ],
    explanation:
      "Observability reconstructs what the user saw, which dependency failed, which artifact was live, and what the path cost. CPU stays on the board as context. The request identifier joins the signals. Cache freshness is a different fact from cache hit rate.",
    nearMiss:
      "Matching the CPU line to \"the model drifted\" is the near miss. Drift is a claim until the replay supports it.",
    teach: {
      do: "Place spans for retrieval, cache, model, and tools. Name drift slices before the incident.",
      refuse: "A named cause of model drift before the cache, the feed, and the tool spans are opened.",
      evidence: "A timeline that cites request identifiers, hashes, and document identifiers.",
      weak: "Unjoined metrics and logs, and a stranded fact with no request identifier.",
    },
  }),
  recallCard({
    cardId: "t49-recall-01",
    topicSlug: "t49",
    clusterId: "operations",
    title: "CPU is not an AI incident board",
    prompt: "Why is a quiet CPU line insufficient to close a bad-answer ticket on an AI desk?",
    answer:
      "A fluent failure can leave no CPU spike. A tool can error while the process stays idle. A cache can serve yesterday's circular at low latency. A completed turn can still be wrong. Cost can rise at one site while the cluster total looks ordinary. The board shows user-facing latency, errors, tool failures, citation presence, cache freshness, tokens, cost, and named drift slices. CPU remains host context. Reconstruction uses the request identifier and metadata the privacy rule allows.",
    explanation:
      "Observability is the ability to reconstruct what happened from emitted signals. A clinic board may show that a handoff occurred. A clinician assigns urgency. The assistant does not triage. Telemetry does not become a care protocol.",
    nearMiss:
      "Closing the ticket because hosts look healthy is the near miss. The user-facing indicator still has to return, confirmed by a smoke.",
    teach: {
      do: "Keep the host panel. Open the trace. Count the tool failure. Check the cache against the feed.",
      refuse: "A CPU-only board, and prompt text pasted into a public log to make the ticket easier.",
      evidence: "A replay that names start, detection, change, action, and recovery.",
      weak: "A bad-answer ticket closed on a quiet host line.",
    },
    difficulty: "intro",
  }),
];
