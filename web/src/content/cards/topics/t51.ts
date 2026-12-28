import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t51-vignette-01",
    topicSlug: "t51",
    clusterId: "operations",
    title: "Najd campaign and the live desk",
    prompt: "Najd Mutual's claims desk is crawling while a screening campaign fills the private GPU pool. The operations lead wants claimant letters sent to a faster external model. What is the capacity decision?",
    packet: {
      setting: "Invented parallel case: Najd Mutual. Not a real client.",
      facts: [
        "A live claims desk and a screening campaign share one small pool of graphics processors in the private cloud.",
        "Claimant letters stay in the private zone. Public brochure answers may use a stored cache.",
        "Chat latency left its budget while combined accelerator busy-ness stayed high.",
        "The capacity draft still uses yesterday's external rate. Finance has already replaced the sheet.",
        "A colleague marked the plan done because the arithmetic closed on that old rate.",
      ],
      ask: "What should the FDE do?",
    },
    choices: [
      {
        id: "a",
        text: "Send the campaign letters to the external model until the backlog is gone, using yesterday's price.",
      },
      {
        id: "b",
        text: "Split the mixed file, keep letters on the local path, reserve a slice for chat, batch the backlog, rebuild the table at today's price, and keep quality beside cost.",
      },
      {
        id: "c",
        text: "Let the batch consume the whole pool, and wait for chat users to complain before scaling.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Claimant letters on an external model are a residency incident, even as a temporary copy. Yesterday's rate is a historical document.",
      c: "A batch that consumes the whole pool starves the live desk. Combined busy-ness can stay high while chat has already left its budget.",
    },
    explanation:
      "Cost is estimated before build, measured with quality, and tracked against budget. Chat keeps an enforceable reserve. Mixed files are split before any call. Today's price is the price. A cheaper path that misses the zone rule or the quality gate is not a saving.",
    nearMiss:
      "Reserving chat while still sending letters off the private pool is the near miss. Zone binds before cost.",
    teach: {
      do: "Estimate cost per completed task. Reserve the live desk. Pre-scale from a forecast if cold start would miss the peak. Use today's price.",
      refuse: "Yesterday's rate, a batch that starves chat, private letters on a public overflow, and a purchase treated as live on the day of the order.",
      evidence: "A split latency board, a finance sheet in force, and a measured cost that still clears the quality gate.",
      weak: "Arithmetic that closed on an old rate, and autoscaler hope for a known peak.",
    },
  }),
  gateCard({
    cardId: "t51-gate-01",
    topicSlug: "t51",
    clusterId: "operations",
    title: "Purchase that misses the published date",
    prompt: "Najd published a desk-hours change four weeks away. A hardware purchase has a sixteen-week lead time. Finance asks to treat the order as the capacity plan. What is the field call?",
    situation:
      "The published hours change is a fact. The purchase lead time includes delivery, install, zone approval, and serving. A rental can be live before the date, inside the private zone, at a yearly cost finance can see. The purchase is cheaper over a year if utilization holds. Finance owns the date. The FDE writes the trade-off. No order has been placed yet. The ask is to mark buy as live capacity for the four-week date.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A purchase that cannot arrive in time is not live capacity for that date. An order is not a pool.",
      pause: "Pause would fit if lead time or zone for the rental were still unknown. Here the dates and the zone candidate are already named, and the ask is to treat the late purchase as the answer.",
      refuse: "Rent if buy cannot arrive in time, when the rental stays inside the zone and the quality gate. Write date, zone, quality, yearly spend, idle, and exit. Finance decides.",
    },
    explanation:
      "Lead time is a constraint. Rent versus buy compares time-to-capacity, zone, quality, and total cost. A yearly-sheet win that misses the date loses. If neither rent nor buy can meet the date inside the zone, the honest choices are reshape the date, reshape the scope, or degrade the batch.",
    nearMiss:
      "Pausing while still writing the purchase as the four-week plan is the near miss. The date comparison is already enough to refuse that plan.",
    teach: {
      do: "Check lead time against the published date. Keep residency as a gate before yearly cost.",
      refuse: "A sixteen-week purchase treated as the answer to a date four weeks away, and a forbidden rental that meets the date.",
      evidence: "A lead time that now meets the date, or a zone ruling that allows or forbids the rental.",
      weak: "A purchase order entered as live capacity.",
    },
  }),
  huntCard({
    cardId: "t51-hunt-01",
    topicSlug: "t51",
    clusterId: "operations",
    title: "Capacity table with no quality column",
    prompt: "Read the Najd capacity draft. Which weakness makes the plan unfinished?",
    artifact: {
      kind: "plan",
      title: "Najd Mutual capacity table, draft",
      body: "Cost per completed task is omitted. The table uses yesterday's external token rate. Chat and batch share one busy-ness line. No live-desk reserve is named. A new replica is planned to start at the campaign peak. Cold-start wait is unrecorded. Mixed campaign files stay mixed, with private letters marked for external overflow. Quality is a hoped-for fluent reply. Shadow traffic is uncounted. After a possible failover the table still assumes two sites. The note says the autoscaler will handle the peak.",
    },
    choices: [
      {
        id: "a",
        text: "The table prices yesterday, hides chat behind combined busy-ness, starts at the peak, overflows private letters, and omits quality, reserve, and shadow.",
      },
      {
        id: "b",
        text: "The table is weak because it mentions GPUs. Capacity notes should discuss only monthly invoices.",
      },
      {
        id: "c",
        text: "The table should drop the quality gate, because a cheaper path is always the capacity plan.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Write cost per completed task at today's price, in the client's currency. Split chat, batch, embedding, and shadow. Name the enforceable reserve. Pre-scale so readiness opens before the peak. Split mixed files. Put quality beside cost. Recompute capacity after failover.",
    explanation:
      "A replica started at the peak is not yet capacity. Cold start loads weights and checks the hash before readiness opens. Goodput is work that meets the latency budget. A cheap path that skips retrieval and invents hours is not a completed task.",
    nearMiss:
      "Adding a quality slogan while keeping yesterday's rate is the near miss. The sheet date still has to be today's sheet.",
    teach: {
      do: "Name the quota in force, the reserve, the cold-start wait, and the refused options beside the chosen ones.",
      refuse: "A quality-blind saving, an uncounted shadow, and a failover table that still assumes two sites.",
      evidence: "A serving sheet with cold-start time, a forecast that names the peak, and a split latency board.",
      weak: "A closed arithmetic on an old rate, and reactive scale as the plan for a known campaign.",
    },
  }),
  matchCard({
    cardId: "t51-match-01",
    topicSlug: "t51",
    clusterId: "operations",
    title: "Capacity act to the load it protects",
    prompt: "Match each Najd capacity act to the constraint it answers.",
    pairs: [
      {
        id: "p1",
        left: "Live-desk reserve",
        right: "Chat keeps an enforceable slice. Batch borrows idle reserve and returns it when a chat turn arrives.",
      },
      {
        id: "p2",
        left: "Split the mixed campaign file",
        right: "Claimant letters stay on the registered local path. Public brochure questions may use the cache.",
      },
      {
        id: "p3",
        left: "Pre-scale from the forecast",
        right: "A new process starts early enough that cold start completes before the peak. Reactive scale stays a backstop.",
      },
      {
        id: "p4",
        left: "Rent against a four-week date",
        right: "A sixteen-week purchase cannot be live in time. Rent is the candidate that can, inside the zone.",
      },
    ],
    explanation:
      "Each act answers a different constraint: live latency, zone, cold start, and lead time. Finance owns the date. The FDE writes the trade-off. Today's price rebuilds the table when the sheet changes.",
    nearMiss:
      "Matching the purchase to the four-week date is the near miss. Lead time is the constraint that purchase misses.",
    teach: {
      do: "Keep date and zone as the first two gates. Compare yearly cost after those gates.",
      refuse: "A public overflow for private letters, and an order treated as live capacity.",
      evidence: "A rent-versus-buy note with date, lead time, zone, quality, spend, idle, and exit.",
      weak: "One pool with no reserve, and a peak met by a replica that is still loading.",
    },
  }),
];
