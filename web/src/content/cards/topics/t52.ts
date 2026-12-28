import { gateCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t52-vignette-01",
    topicSlug: "t52",
    clusterId: "operations",
    title: "Wadi claimants after close",
    prompt: "Wadi Benefits Authority claimants arrived after the office closed. The desk lead wants the builder called and the model retrained. What should the incident path do?",
    packet: {
      setting: "Invented parallel case: Wadi Benefits Authority. Not a real client.",
      facts: [
        "Office hours live in a circular. The assistant cites the circular in force. A cache sits in front of hours answers.",
        "A new circular published. The cache did not drop. Hours traces show cache hits on the previous document identifier.",
        "CPU stayed quiet. Claimants heard yesterday's evening close.",
        "The authority has no night rota. The desk operations lead is the named owner of the hours path.",
        "The current runbook's only restore step is a phone number for the original builder.",
      ],
      ask: "What closes this incident?",
    },
    choices: [
      {
        id: "a",
        text: "Call the builder, retrain the model, and close when CPU is quiet again.",
      },
      {
        id: "b",
        text: "Lead with impact. Reconstruct from telemetry. Drop the cache. Confirm the citation. Smoke the evening-close question. Name the owner. Write the night gap.",
      },
      {
        id: "c",
        text: "Restart the process, keep the builder as the only restore path, and record the team as the owner.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A quiet CPU is not a close. Retraining does not drop a stale cache. Call the builder is a failed handover.",
      c: "A restart with no smoke is not a close. A team is not an owner. The operator who was not in the build still needs a runbook.",
    },
    explanation:
      "An incident is a break in the promised service. Impact leads. The timeline names start, detection, change, action, and recovery from telemetry. Containment drops the cache. Close waits for a smoke that the citation matches the circular in force. If no night rota exists, the gap is written as an open risk.",
    nearMiss:
      "Dropping the cache and closing without a smoke is the near miss. Recovery is confirmed when the desk path returns the circular in force.",
    teach: {
      do: "Write a runbook a stranger can follow: detection, checks, containment, rollback, smoke, escalation, and close. Name one owner per row.",
      refuse: "Call the builder as the runbook, a cause named before the replay, and an invented night rota.",
      evidence: "A timeline with request identifiers and hashes, a passed smoke, and a named owner who answered.",
      weak: "An architecture essay titled runbook, and an incident closed when the builder restarted the process.",
    },
  }),
  gateCard({
    cardId: "t52-gate-01",
    topicSlug: "t52",
    clusterId: "operations",
    title: "Close because CPU is quiet",
    prompt: "Wadi hosts look healthy. Claimants still hear yesterday's hours. The desk lead asks to close the incident. What is the field call?",
    situation:
      "The hours cache still holds the previous document identifier. A smoke of the evening-close question still returns the old close. The live hash matches the register. The desk lead says CPU is quiet, so the incident can close, and follow-up can wait. The freshness panel is not yet live. The feed drop is not yet tied to document change.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Closing on a quiet CPU leaves claimants hearing yesterday's hours. The promised path has not returned.",
      pause: "Pause would fit if the smoke had passed and only a dated follow-up remained. Here the smoke still fails.",
      refuse: "Close only when a smoke confirms the promised path. Impact has ended. Follow-up stays owned until the panel and the feed drop are live.",
    },
    explanation:
      "A monthly error budget is not a reason to leave a stale hours path running. The runbook names the desk promise. CPU quiet is host context. The close cites the smoke.",
    nearMiss:
      "Pausing the close while still telling claimants the path is restored is the near miss. The evening-close question still fails.",
    teach: {
      do: "Smoke the desk path before close. Confirm hash, citation, and tool result. Keep follow-up open until the repair is live.",
      refuse: "A quiet-CPU close, and a skipped smoke after a restart.",
      evidence: "A smoke that asks the evening-close question and receives the circular now in force.",
      weak: "A restart recorded as recovery, and a sponsor's satisfaction offered in place of the smoke.",
    },
  }),
  sequenceCard({
    cardId: "t52-sequence-01",
    topicSlug: "t52",
    clusterId: "operations",
    title: "Incident loop for stale hours",
    prompt: "Put the Wadi incident steps in order.",
    items: [
      { id: "impact", text: "Lead with impact: claimants received yesterday's evening close and arrived after the desk had closed." },
      { id: "timeline", text: "Reconstruct start, detection, change, action, and recovery from telemetry." },
      { id: "contain", text: "Drop the hours cache, confirm the citation against the circular in force, and page the named owner." },
      { id: "close", text: "Smoke the evening-close question, close only if the promised path returned, and update the runbook." },
    ],
    correctOrder: ["impact", "timeline", "contain", "close"],
    dependencies: [
      ["impact", "timeline"],
      ["timeline", "contain"],
      ["contain", "close"],
    ],
    explanation:
      "Impact leads. Reconstruction comes before a cause. Containment restores safety. Close waits for the smoke. The postmortem names conditions, not a person. The runbook gains the drop-on-change step.",
    nearMiss:
      "Containing before impact is written can still restore safety, but closing before the smoke is the failure this sequence blocks.",
    teach: {
      do: "Cite request identifiers, hashes, and document identifiers. Keep letters out of the incident channel.",
      refuse: "A memory timeline, a retrain-first repair, and a postmortem that names a person as the cause.",
      evidence: "A smoke record, and a runbook change the next occurrence can follow.",
      weak: "A builder restart, a quiet CPU, and no runbook update.",
    },
  }),
  recallCard({
    cardId: "t52-recall-01",
    topicSlug: "t52",
    clusterId: "operations",
    title: "Call the builder is not a runbook",
    prompt: "Why is \"call the builder\" a failed operating model, and when is an incident closed?",
    answer:
      "Handover fails when only the original builder can restore service. The runbook is for the operator who was not in the build. It names detection, containment, rollback to a named hash, cache drop, breaker, model version, drift watch, retirement replacement, escalation, and close. One accountable owner is named. A team is not an owner. If no night rota exists, the gap is written. The incident closes when a smoke confirms the promised path, impact has ended, and follow-up has an owner. A quiet CPU, a restart, or a sponsor's satisfaction is not a close.",
    explanation:
      "The builder's presence is temporary. Use the builder as escalation of last resort, with a retirement date. A privacy field that moved pages the privacy owner. A clinic runbook may name the handoff of emergency wording to a human. It does not give care advice.",
    nearMiss:
      "Keeping the builder reachable while writing no steps is the near miss. Next month's on-call engineer inherits whatever the morning wrote down.",
    teach: {
      do: "Leave operator steps, a named rollback hash, a model line, and a named owner. Update the runbook after the incident.",
      refuse: "A phone number as the only restore path, and an owner named as the team.",
      evidence: "A stranger who followed the runbook, and a smoke that confirmed recovery.",
      weak: "A handover pack whose only restore path is a phone number.",
    },
    difficulty: "intro",
  }),
];
