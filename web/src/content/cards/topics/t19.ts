import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t19Cards: CardFile[] = [
  vignetteCard({
    cardId: "t19-vignette-01",
    topicSlug: "t19",
    clusterId: "data",
    title: "Three figures on the Qasr morning",
    prompt: "Which reading should the engineer put in front of the operations director?",
    packet: {
      setting:
        "Qasr Port Authority is an invented port. HarborBoard is the public waiting-time dashboard. QuayTOS is the live terminal operating system. PortLedger is the warehouse. WaitMart is the mart the dashboard reads.",
      facts: [
        "On 15 December 2026 the HarborBoard tile reads median truck wait, 18 minutes, with no clock, grain, extract version, or as-of time.",
        "WaitMart transform wait_mart_2026.11.3 computes that 18 from start column scan_loaded_at, which is the processing time at which PortLedger loaded the inbound scan.",
        "PortLedger extract gate_visits_2026-12-14_v14, using inbound-to-outbound event time, one completed truck visit, and trucks only, yields 27 minutes among 612 completed visits, with 19 open visits beside the median.",
        "A live QuayTOS read at 08:40 Asia/Riyadh on 15 December 2026 shows 41 trucks with an inbound scan and no outbound scan.",
        "Truckers have begun to treat 18 minutes as a promise. The gate supervisor says the live queue is worse than the tile.",
      ],
      ask: "The operations director asks whether HarborBoard can be trusted as the current wait.",
    },
    choices: [
      {
        id: "a",
        text: "Publish 18 minutes as the official wait, because HarborBoard is the figure truckers already see and the warehouse analyst called PortLedger the source of truth for reporting.",
      },
      {
        id: "b",
        text: "Average 18 minutes, 27 minutes, and a wait implied by the 41 live trucks, so the director receives one operational number.",
      },
      {
        id: "c",
        text: "Keep 18 minutes as a labeled WaitMart figure on a processing-time start, keep 27 minutes as the event-time median on extract v14, and keep 41 as the live count of trucks inside. Name store, clock, grain, source, and version on each figure.",
      },
      {
        id: "d",
        text: "Replace the tile with 27 minutes and call it the live wait, because event time is the business clock and PortLedger copied QuayTOS overnight.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "HarborBoard is a display of WaitMart. A published tile stays a claim until the system of record and the named clock agree. The warehouse analyst's sentence is also a claim.",
      b: "Averaging two honest pictures and a live count produces a third number nobody can rebuild. Dual pictures stay named.",
      d: "Twenty-seven minutes is a closed-window median on extract v14. It answers yesterday's completed visits. The live queue is a different question and belongs to QuayTOS.",
    },
    explanation:
      "The three figures answer three questions. Eighteen minutes is the mart's processing-time median. Twenty-seven minutes is yesterday's event-time median on a named extract. Forty-one is a live count of open visits. A later reader can rerun each figure only when store, clock, grain, source, and version travel with it. The published tile stays a claim until the owner and the named clock agree.",
    nearMiss:
      "Choosing 27 minutes as the live wait looks careful because event time is the business clock. That figure still belongs to a closed extract. The live queue remains a QuayTOS read.",
    teach: {
      do: "Name the fact, the system of record, whether the question is live or historical, the clock, the grain, and the source version before any figure is trusted.",
      refuse: "Refuse a dashboard tile as the owner of the wait, a warehouse extract as current operational state, and an average of disagreeing pictures.",
      evidence: "A live interface with named lag, a rebuilt extract version, a later-sequence correction, or a policy that names the official wait start would change which figure may be published.",
      weak: "A weak engineer copies the loudest tile, or collapses live queue, closed median, and mart figure into one unlabeled wait.",
    },
  }),
  gateCard({
    cardId: "t19-gate-01",
    topicSlug: "t19",
    clusterId: "data",
    title: "A replay on the inbound notice",
    prompt: "Should the live count of trucks inside change after this partner retry?",
    situation:
      "At 09:12 on 15 December 2026 a partner retries the inbound notice for truck T-8841 with the same event identity. QuayTOS already holds that visit. The live count at 08:40 was 41 trucks with an inbound scan and no outbound scan. A junior engineer proposes incrementing the live count, because a second notice arrived.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Incrementing the count treats a replay as a new visit. The business store already applied this event identity, so the live count stays 41.",
      pause: "A pause would be right if the event identity were missing or if a later sequence claimed a correction. This notice carries the same identity QuayTOS already applied.",
      refuse: "A replay is a delivery fact. The same event identity leaves the business store unchanged. The live count stays 41, and the retry is recorded as a replay.",
    },
    explanation:
      "A replay is a second delivery of a notice the store has already applied. The event identity is the same, so the business store stays unchanged and no new event time is created. A later sequence would be a correction. A late arrival would carry an event time earlier than its processing time. Those three objects stay separate.",
    nearMiss:
      "Pausing to inspect the retry is reasonable when identity is unclear. Here the partner reused the same event identity QuayTOS already holds, so the disposition is refuse the increment.",
    teach: {
      do: "Record the retry as a replay, leave the live count unchanged, and keep the original event time.",
      refuse: "Refuse a second visit, a second wait, or a live-count increment created only because a notice arrived twice.",
      evidence: "A later sequence that restamps the gate time, or a new event identity for a different crossing, would reopen the store write.",
      weak: "A weak engineer treats every inbound message as a new business fact and lets retries inflate the queue.",
    },
  }),
  huntCard({
    cardId: "t19-hunt-01",
    topicSlug: "t19",
    clusterId: "data",
    title: "A lineage note that cannot be rerun",
    prompt: "Which defect in this lineage note is the one that keeps the figure a claim?",
    artifact: {
      kind: "note",
      title: "Qasr wait lineage, first draft",
      body: "Figure: median truck wait 27 minutes. Source: the warehouse. Clock: event time. Grain: completed visits. As-of: yesterday. The live tile showed 18, so we used the warehouse because it is the source of truth for reporting. Version: latest extract. Transform: the wait mart. A later engineer can rerun this from the warehouse.",
    },
    choices: [
      {
        id: "a",
        text: "The note never names extract gate_visits_2026-12-14_v14 or transform wait_mart_2026.11.3, so a later reader cannot load the source and version that produced 27 minutes.",
      },
      {
        id: "b",
        text: "The note names event time, which is the wrong clock, because every operational figure must use processing time.",
      },
      {
        id: "c",
        text: "The note mentions the live tile, which is forbidden on a lineage note even when the tile disagrees with the warehouse.",
      },
      {
        id: "d",
        text: "The note uses completed visits as the grain, which is always the wrong grain for a wait figure.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Rewrite the trail: PortLedger extract gate_visits_2026-12-14_v14, copied from QuayTOS; event-time start and end; grain one completed truck visit; 19 open visits beside the median; as-of 15 December 2026 02:18. Keep 18 minutes labeled as WaitMart on scan_loaded_at. A table name is a location. A version is what a later reader loads.",
    explanation:
      "Every reused figure traces to a source and a version. The draft says the warehouse and the latest extract. Those phrases name a location and a wish. Extract v14 and a named transform are the objects a later engineer can rerun. Event time can be the right clock for yesterday's completed visits. The missing version is the defect that leaves the figure unfinished.",
    nearMiss:
      "Attacking event time is a tempting correction because WaitMart used the wrong start. This draft already named event time. The unfinished part is the missing source version.",
    teach: {
      do: "Record source system, source version, transform version, clock, grain, inclusion rule, and as-of time on every reused figure.",
      refuse: "Refuse a lineage note that stops at the warehouse, the latest extract, or the wait mart.",
      evidence: "A named extract identifier and a named transform version would let a later reader rebuild 27 minutes next month.",
      weak: "A weak engineer writes a fluent trail that no one else can rerun, then treats the 27 as a measurement.",
    },
  }),
  recallCard({
    cardId: "t19-recall-01",
    topicSlug: "t19",
    clusterId: "data",
    title: "Four clocks and a fifth start",
    prompt:
      "Name the four clocks this topic uses on a figure, and name the fifth start that appears when a policy writes a service clock.",
    answer:
      "Event time is when the business fact happened. Ingestion time is when a consumer, engine, or collector received the notice. Processing time is when a row was written, a message was forwarded, or a figure was computed. Extract time is when a warehouse or mart snapshot was taken. A policy SLA start is a fifth named start. The policy names that start. It may coincide with event time, and it may name a different event.",
    explanation:
      "A figure that omits its clock is a picture of a number. Event time and processing time diverge, and events need not arrive in generation order. Ingestion time sits between those two clocks. Extract time sits later still. A due date computed from processing time, when the policy named event time, is a service harm even when the arithmetic is tidy.",
    nearMiss:
      "Naming only event time and processing time leaves ingestion and extract unnamed. A warehouse load and a mart compute then hide inside a vague word such as recorded.",
    teach: {
      do: "Write the clock the figure actually used beside the number, and write the policy start when a service clock participated.",
      refuse: "Refuse an unnamed start column, and refuse a convenient export column standing in for the policy start.",
      evidence: "A published policy that names a different start event would change which clock the official figure must use.",
      weak: "A weak engineer trusts a wait chart whose start column nobody can name, then calls the chart current.",
    },
  }),
];

export const cards = t19Cards;

