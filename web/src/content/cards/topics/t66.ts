import { huntCard, matchCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t66-vignette-01",
    topicSlug: "t66",
    clusterId: "ai",
    title: "Campaign letters on a faster external model",
    prompt:
      "Cedarline's operations lead asks to send campaign referral letters to a faster external model until the backlog is gone. What should serving do?",
    explanation:
      "Private work stays in the private zone. A temporary copy is still a copy. Patient letters stay on the registered local adapters. Chat keeps a reserve. Batch may borrow unused reserve and must return it. A faster public endpoint does not win against residency. These notes give no care protocol.",
    nearMiss:
      "Splitting the mixed campaign file is required. Sending the private rows away because they arrived in a burst is still a residency incident.",
    teach: {
      do: "Keep private letters on the registered local path. Reserve chat. Split mixed files before any call.",
      refuse: "Refuse a public model for private letters, including a temporary backlog clear.",
      evidence: "A written ruling that reclassifies a field, or a local pool that cannot hold the mix, changes the degrade. Speed alone does not.",
      weak: "A weak engineer sends private batch to a public model because it is faster today.",
    },
    difficulty: "core",
    packet: {
      setting: "Cedarline, an invented private clinic group with a two-site private cloud. The facts are invented. This card gives no care protocol.",
      facts: [
        "A screening campaign opens. Local sites send referral letters in a burst. The patient-access desk still answers live chat.",
        "Both loads want the same small pool of graphics processors in the private cloud. Registered adapters run on one serving process.",
        "Referral letters carry patient information. Public leaflet answers may use a stored cache.",
        "The operations lead asks to send the campaign letters to a faster external model until the backlog is gone.",
      ],
      ask: "Where should the campaign letters be served?",
    },
    choices: [
      {
        id: "a",
        text: "Refuse the external path. Split the mixed file. Keep patient rows on the registered local adapters. Reserve chat and let batch borrow unused capacity.",
      },
      {
        id: "b",
        text: "Send the letters to the faster external model until the backlog clears, then return to the private pool.",
      },
      {
        id: "c",
        text: "Let batch take the whole pool until the campaign finishes, and accept that live chat waits.",
      },
      {
        id: "d",
        text: "Load an unregistered adapter from a notebook so the local pool can catch up tonight.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A temporary copy of private letters is still a residency incident.",
      c: "If batch takes the whole pool, the live desk misses its latency. Degrade in writing: keep chat, queue batch.",
      d: "An unregistered adapter is not served because the queue is long. The probe reports the registered hash.",
    },
  }),
  huntCard({
    cardId: "t66-hunt-01",
    topicSlug: "t66",
    clusterId: "ai",
    title: "Capacity draft priced at yesterday's rate",
    prompt: "Which weak move does this Cedarline serving draft make?",
    explanation:
      "Record today's price. Yesterday's price is a claim. Combined accelerator busy-ness can stay high and uninformative. Measure chat latency separately. Pre-scale if a cold start would miss the first requests of a peak. The probe reports the live hash. A green probe with no artifact identity is unfinished.",
    nearMiss:
      "A plan that closes on yesterday's rate is returned as unfinished, even if the pool sharing looks plausible.",
    teach: {
      do: "Rebuild the capacity table at today's rate. Measure chat and batch separately. Pre-scale from the forecast. Require the probe to report the hash.",
      refuse: "Refuse yesterday's price as the plan, one utilisation number as desk health, and a cold start that begins at the peak.",
      evidence: "Chat latency leaving its budget, a probe reporting the wrong hash, a cold-start measurement, or a new price sheet changes the plan.",
      weak: "A weak engineer prices the plan at yesterday's rate and lets batch consume the pool.",
    },
    difficulty: "core",
    artifact: {
      kind: "dashboard",
      title: "Cedarline serving draft",
      body: "One pool, first come first served. Combined accelerator busy-ness is high, so the desk is healthy. Start the new process at the named peak. Price the external option at yesterday's rate. The probe is green. It does not report a hash. Cached public answers will be regenerated so the model stays warm.",
    },
    choices: [
      { id: "a", text: "The draft mentions a peak, which serving should ignore because chat is interactive." },
      { id: "b", text: "The draft mentions cached public answers, which must always spend a model call." },
      {
        id: "c",
        text: "The draft uses one pool with no chat reserve, treats combined busy-ness as health, starts cold at the peak, prices yesterday's rate, and hides the hash.",
      },
      { id: "d", text: "The draft uses a private pool, which cannot serve registered adapters." },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Reserve chat. Return unused reserve to batch, then take it back when a chat turn arrives. Pre-scale so cold start completes before the peak. Rebuild the table at today's rate. Require the probe to report the registered hash. Keep cached public answers when the circular is unchanged.",
  }),
  sequenceCard({
    cardId: "t66-sequence-01",
    topicSlug: "t66",
    clusterId: "ai",
    title: "Live path under mixed load",
    prompt: "Put Cedarline's serving checks in the order the live path must keep.",
    explanation:
      "Zone check first: private work stays private. Hash check: registered hash only. Chat reserve held. Then prefill and decode as designed. The probe reports hash and readiness. If the pool cannot hold both, degrade in writing: keep chat, queue batch. Do not silently send private batch away.",
    nearMiss:
      "Scaling an unregistered hash because the queue is long skips the register. Serving the right hash in the wrong zone still fails residency.",
    teach: {
      do: "Check zone, check hash, hold the chat reserve, then serve and let the probe report the hash.",
      refuse: "Refuse a public path for private letters, an unregistered hash, and a silent chat collapse.",
      evidence: "A probe hash mismatch, or chat latency leaving its budget while batch fills the pool, changes the operate step.",
      weak: "A weak engineer starts with throughput and never names the live hash or the zone.",
    },
    difficulty: "core",
    items: [
      { id: "zone", text: "Check the zone. Keep private letters and mixed campaign rows on the private path. Split mixed files before any call." },
      { id: "hash", text: "Load only the hash the model register approves. Refuse a notebook path or an unapproved adapter." },
      { id: "reserve", text: "Hold the chat reserve. Let batch borrow unused capacity and return it when a chat turn arrives." },
      { id: "probe", text: "Prefill, then decode. Require the probe to report the live hash and whether chat is inside the latency budget." },
    ],
    correctOrder: ["zone", "hash", "reserve", "probe"],
    dependencies: [
      ["zone", "hash"],
      ["hash", "reserve"],
      ["reserve", "probe"],
    ],
  }),
  matchCard({
    cardId: "t66-match-01",
    topicSlug: "t66",
    clusterId: "ai",
    title: "Reserve, cold start, hash, and price",
    prompt: "Match each Cedarline serving fact to the decision it forces.",
    explanation:
      "Chat and batch share a pool. Chat keeps a reserve. Cold start is a separate clock. The registered hash is the live artifact. Today's price is the commercial fact. Combined utilisation is not health if chat latency is already missing the budget.",
    nearMiss:
      "A vendor speed claim on a public endpoint leaves residency unchanged. Borrowing a public model is not extra quota for private work.",
    teach: {
      do: "Name the live hash, the chat reserve, the cold-start plan, the zone, and the date of the price sheet.",
      refuse: "Refuse first-come pool sharing, a peak-time cold start, an unreported hash, and a plan closed on yesterday's rate.",
      evidence: "A latency measurement, a probe hash, a cold-start time, a residency ruling, or a new price sheet changes the serving note.",
      weak: "A weak engineer reports one utilisation number and calls the desk healthy.",
    },
    difficulty: "core",
    pairs: [
      { id: "p1", left: "Live chat and campaign letters want the same small pool", right: "Reserve chat; batch borrows unused capacity and returns it" },
      { id: "p2", left: "A candidate process started at the named peak is still loading weights", right: "Pre-scale from the forecast so readiness completes before the peak" },
      { id: "p3", left: "The probe is green and reports no artifact identity", right: "Require the probe to report the registered hash" },
      { id: "p4", left: "The capacity draft still uses yesterday's external rate", right: "Rebuild the table at today's price; yesterday's rate is a claim" },
    ],
  }),
];
