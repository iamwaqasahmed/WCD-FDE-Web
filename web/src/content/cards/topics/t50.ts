import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t50-vignette-01",
    topicSlug: "t50",
    clusterId: "operations",
    title: "Red Dune mixed incident",
    prompt: "Red Dune Logistics took Site A down in a drill. BorderClear is slow. Finance has a purchase that cannot meet a published date. How should the FDE split the recovery?",
    packet: {
      setting: "Invented parallel case: Red Dune Logistics control tower. Not a real client.",
      facts: [
        "Site A is down. The balancer did not list Site B. Site B is healthy and idle.",
        "Booking waits on BorderClear, a partner that answers whether a customs hold is clear. Status questions sit behind those waits.",
        "Readiness on remaining replicas checks BorderClear, so healthy replicas are leaving the pool.",
        "Two coordinator approvals lived in the memory of the killed process.",
        "A graphics-processor purchase has a long lead time. That date sits with capacity planning.",
      ],
      ask: "What is the reliability decision?",
    },
    choices: [
      {
        id: "a",
        text: "Treat the morning as one outage. Restart the process on Site A, and mark both sites down because BorderClear is slow.",
      },
      {
        id: "b",
        text: "Fail over new traffic to Site B, resume durable approvals, open the breaker on BorderClear, keep status reads up, and leave the purchase date to the capacity decision.",
      },
      {
        id: "c",
        text: "Hedge each slot write to two replicas, and send shipment letters to a public accelerator until BorderClear recovers.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A restart on a site the drill still holds down is not failover. A partner timeout is not a site failure. Readiness that checks the partner empties the pool.",
      c: "A hedge can create two holds. A public accelerator that takes private letters off the allowed zone is a refused escape.",
    },
    explanation:
      "Site death, partner timeout, and a missed procurement date need different designs. Fail over new traffic. Preserve in-flight work in a durable store. Open the circuit. Publish what still works. Confirm the registered hash after the move. A purchase that misses a date is not repaired by restarting a site.",
    nearMiss:
      "Listing Site B while leaving approvals in process memory is the near miss. The coordinator still cannot find the two holds after the move.",
    teach: {
      do: "Name replicas and sites. Fail over. Resume durable work. Open the breaker. Write the degradation matrix. Drill before claiming the second site is ready.",
      refuse: "A booking path that waits out a partner timeout, in-flight work in memory, a double write, and a public-zone escape.",
      evidence: "A drill that names the serving replica, resumed work, current-enough copies, and the registered hash.",
      weak: "\"The second site is ready\" with no drill, and a restart aimed at the failed place.",
    },
  }),
  gateCard({
    cardId: "t50-gate-01",
    topicSlug: "t50",
    clusterId: "operations",
    title: "Public accelerator during a partner wait",
    prompt: "BorderClear is down. A colleague asks to send shipment letters to a rented public accelerator until the partner recovers. What is the field call?",
    situation:
      "Red Dune keeps private shipment files on the operator's two-site private cloud. Booking that requires a customs-hold check is waiting. Status reads from the shipment store still work. The degradation sentence can say that booking waits and status remains available. The rented accelerator would take shipment letters off the allowed zone. No written ruling allows that copy.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Private letters would leave the allowed zone. A partner outage does not rewrite the zone map.",
      pause: "Pause would fit if a zone ruling were still being written and letters stayed local. Here the ask is to move the letters now.",
      refuse: "Keep private work in the private zone during failure. Degrade honestly: booking waits, status continues. A wait or a local path is the remainder.",
    },
    explanation:
      "Safe degradation keeps high-stakes writes closed and keeps private fields in zone. Guessing the partner's eligibility is also refused. The user sentence stays true.",
    nearMiss:
      "Pausing the desk while a trial batch of letters leaves the zone is the near miss. The copy is the incident.",
    teach: {
      do: "Publish the remainder. Keep status reads on a reserved slice if booking waits. Keep letters in the private zone.",
      refuse: "A public model as failover for private fields, and a guessed customs clearance.",
      evidence: "A written degradation matrix, and a zone map that still binds during the drill.",
      weak: "A temporary public copy sold as continuity.",
    },
  }),
  huntCard({
    cardId: "t50-hunt-01",
    topicSlug: "t50",
    clusterId: "operations",
    title: "Restart on the site the drill holds down",
    prompt: "Read the Red Dune drill note. Which weakness aims the recovery at the wrong object?",
    artifact: {
      kind: "plan",
      title: "Red Dune failover drill, draft",
      body: "Site A was killed. The operator restarted the process on Site A while the drill still held the site down. Site B stayed unlisted. Coordinator approvals had lived in process memory and were gone. Readiness still called BorderClear, so remaining replicas left the pool. Booking waited out the partner timeout. A hedge sent the same slot write to two replicas. The note says the second site is ready because Site B exists. The surviving replica loaded a lookalike hash from a laptop pack. Replication lag was not checked. The store was reachable.",
    },
    choices: [
      {
        id: "a",
        text: "The drill restarted the dead site, left Site B unlisted, lost memory-held approvals, treated partner slowness as unreadiness, hedged a write, and skipped the hash and lag checks.",
      },
      {
        id: "b",
        text: "The drill is weak because a planned-drain budget was not cited. That budget would have kept Site A alive.",
      },
      {
        id: "c",
        text: "The drill should have waited longer on BorderClear so booking could finish without a breaker.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "List Site B. Move new traffic. Resume approvals from a durable store whose copies are current enough for the RPO. Keep readiness local. Open the breaker. Refuse the hedge. Load the registered hash. Record drill time. Write the degradation matrix before the drill.",
    explanation:
      "Failover is a sequence: detect, move, resume, confirm identity, smoke. Reachable is weaker than current enough. A lookalike hash is not a recovered service. A disruption budget limits a planned drain. It does not keep a site alive.",
    nearMiss:
      "Waiting out the partner timeout is the near miss. Status then sits behind booking, and retries can cascade.",
    teach: {
      do: "Separate site failure, partner timeout, and a missed purchase date before any repair.",
      refuse: "A restart on the dead site, readiness that checks the partner, and \"ready\" with no drill.",
      evidence: "A probe body from the surviving replica, a coordinator screen that still shows in-flight approvals, and a recorded drill time.",
      weak: "A mixed incident treated as one outage, and a recovery aimed at the wrong object.",
    },
  }),
  sequenceCard({
    cardId: "t50-sequence-01",
    topicSlug: "t50",
    clusterId: "operations",
    title: "Failover sequence",
    prompt: "Put the Red Dune site-failover steps in order.",
    items: [
      { id: "detect", text: "Detect that Site A is gone, and stop sending new traffic there." },
      { id: "move", text: "Send new traffic to a healthy replica on Site B, which the balancer now lists." },
      { id: "resume", text: "Resume durable in-flight approvals from the store Site B can reach, at a lag the RPO allows." },
      { id: "identity", text: "Confirm the serving hash matches the register, smoke the desk path, and record the drill time." },
    ],
    correctOrder: ["detect", "move", "resume", "identity"],
    dependencies: [
      ["detect", "move"],
      ["move", "resume"],
      ["resume", "identity"],
    ],
    explanation:
      "Failover moves new traffic, resumes durable work, and checks identity. A replica that came up on an unregistered candidate is not recovered. Cold start keeps readiness failed until the registered hash is loaded.",
    nearMiss:
      "Smoking the desk path before the hash is confirmed is the near miss. A fluent reply can come from a lookalike.",
    teach: {
      do: "Write the failover note: detection, move, resume, hash, smoke, and time. Name the owner who can run the drill after handover.",
      refuse: "A claim that the second site is ready with no drill record.",
      evidence: "Balancer membership, lag against the RPO, and the probe hash after the move.",
      weak: "A process restart with no named serving replica.",
    },
  }),
];
