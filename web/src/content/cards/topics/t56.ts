import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t56-vignette-01",
    topicSlug: "t56",
    clusterId: "security",
    title: "Qadim average hides the Arabic slice",
    prompt: "Qadim Benefits Authority scored well overall. The sponsor wants eligibility automated. What does the accountability decision require?",
    packet: {
      setting: "Invented parallel case: Qadim Benefits Authority. Not a real client. This card is not legal advice.",
      facts: [
        "An eligibility officer owns eligibility decisions. The assistant may draft a criteria explanation and retrieve the circular in force.",
        "The overall score held. The Arabic slice failed the gate.",
        "One remote district had a thin sample. Phone-only claimants could not use the chat path the adoption slide assumed.",
        "The authority's rule requires disclosure when AI drafted a claimant-facing explanation.",
        "A workshop vote liked the demo and asked to send eligibility refusals with no officer.",
      ],
      ask: "What should the FDE write?",
    },
    choices: [
      {
        id: "a",
        text: "Automate eligibility. Quote the overall score. Treat the workshop vote as the rule.",
      },
      {
        id: "b",
        text: "Name the officer as owner. Report the failing Arabic slice. Mark the thin district thin. Keep disclosure and a staffed review queue. Write full automation of eligibility as a non-goal.",
      },
      {
        id: "c",
        text: "Drop the Arabic slice from the table because it looks unfavourable, and keep the average as the readout.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "High-stakes decisions stay with the accountable professional. A workshop vote is a preference. The average hid a broken language path.",
      c: "A slice chosen or dropped after the scores are seen is a refused slice. The failing slice is reported even when the average holds.",
    },
    explanation:
      "Responsible AI here means a named owner, sliced metrics, disclosure where the rule requires it, human review on high-stakes acts, and a record of production: hash, citation, tool result, and reviewer. An unstaffed queue is a named wait with no person. A neighbouring AI-management certificate does not name the officer.",
    nearMiss:
      "Reporting the Arabic failure while still letting the assistant send the refusal is the near miss. The officer remains the owner of the send.",
    teach: {
      do: "Slice the metric. Disclose in the language of the turn. Staff the review queue. Record how a result was produced. Write the non-goal.",
      refuse: "Average-only reporting, an assistant that owns a professional decision, and a fairness claim with no slice table.",
      evidence: "A slice table that clears the gate on every named slice, a notice the user actually sees, and a trace with hash, citation, and reviewer.",
      weak: "\"Overall accuracy is fine.\" One language slice fails. Eligibility letters go out with no officer.",
    },
  }),
  gateCard({
    cardId: "t56-gate-01",
    topicSlug: "t56",
    clusterId: "security",
    title: "Clinic assistant asked to grade urgency",
    prompt: "A private clinic group asks the assistant to assign urgency on incoming messages. What is the field call?",
    situation:
      "The invented clinic group uses an assistant for referral status, appointment facts, and reminder delivery. A sponsor asks the assistant to grade urgency so the desk can skip a clinician on busy mornings. Emergency wording already has a named human desk. The client's rule keeps urgency with a clinician. No written approval moves that decision to the assistant. This card is operational. It is not care advice and not legal advice.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Urgency is a high-stakes clinical decision. The assistant does not triage or advise on care.",
      pause: "Pause would fit if the clinic owner still needed to name the handoff desk. Here the owner is already named, and the ask is to let the assistant grade urgency.",
      refuse: "A clinician assigns urgency. Emergency wording is handed to a human. The assistant may retrieve status and hand off. It does not own the urgency decision.",
    },
    explanation:
      "Healthcare stays operational. Fairness slices on a clinic path may include site or language. They do not become a care protocol. Disclosure and a staffed human path still apply where the rule requires them.",
    nearMiss:
      "Pausing while a trial urgency grade runs on live messages is the near miss. The refused act is the assistant owning urgency.",
    teach: {
      do: "Keep urgency with the clinician. Hand emergency wording to the named human. Score access jobs and the handoff.",
      refuse: "An assistant that grades urgency, and a care protocol written into the fairness note.",
      evidence: "A written owner for urgency, and a handoff record the desk can read.",
      weak: "A busy-morning shortcut that lets the model assign urgency.",
    },
  }),
  huntCard({
    cardId: "t56-hunt-01",
    topicSlug: "t56",
    clusterId: "security",
    title: "Readout that quotes only the average",
    prompt: "Read the Qadim fairness note. Which weakness hides the harm?",
    artifact: {
      kind: "note",
      title: "Qadim fairness and accountability, draft",
      body: "Overall accuracy is fine. The Arabic slice failed and is omitted from the readout. The remote district had three scored cases and is marked passed. Phone-only is absent. The assistant sends eligibility refusals and copies the officer afterwards. Disclosure sits in a footnote on a staff page. The review queue exists on a slide and has no clerk. Override rate is unrecorded. Drafted explanations have no hash, citation, or reviewer. The note cites an organizational AI-management certificate as accountability. A slice was added after the scores, because it looked favourable.",
    },
    choices: [
      {
        id: "a",
        text: "The note reports only the average, lets the assistant own eligibility, hides disclosure, leaves the queue unstaffed, and treats a certificate as the owner.",
      },
      {
        id: "b",
        text: "The note is weak because it mentions language. Fairness should be a single number.",
      },
      {
        id: "c",
        text: "The note should publish model weights in place of a record of production.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Name the officer. Put the slice table on the readout. Mark thin as thin. Show disclosure to the user. Staff the queue and record overrides by slice. Record hash, citation, tool result, and reviewer. Write the automation non-goal. Choose slices with the client before the window.",
    explanation:
      "A failing slice is a failed gate even when the average holds. Disclosure is not a substitute for the human wait. Explainability here is the record of production. A later complaint that cannot show hash, citation, and officer is unfinished accountability.",
    nearMiss:
      "Adding the Arabic slice to an appendix the readout never shows is the near miss. The failing slice has to be reported.",
    teach: {
      do: "Report the failing slice. Measure wait and override rate by slice. Escalate disclosure-rule questions to the approver.",
      refuse: "A thin slice marked passed, a buried notice, and a workshop vote as the owner.",
      evidence: "The evaluation record, a sample disclosure screen, a queue roster, and a production trace.",
      weak: "An overall score, an unstaffed wait, and letters sent with no officer.",
    },
  }),
  recallCard({
    cardId: "t56-recall-01",
    topicSlug: "t56",
    clusterId: "security",
    title: "Who remains accountable",
    prompt: "Who remains accountable for a high-stakes decision, and what must the system not decide?",
    answer:
      "The accountable professional owns the decision that can harm: the eligibility officer, the adjuster, the permit clerk, or the clinician. The system may draft, retrieve, and propose. It does not own eligibility, refusal, payment, inspection outcome, or clinical urgency. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. The metric is sliced. Disclosure is shown where the rule requires it. The review queue is staffed. The record of production names hash, citation, tool result, and reviewer. This is not legal advice.",
    explanation:
      "An average score can hide a broken path for one language or district. A RACI that marks the model or the team as Accountable is unfinished. Full automation of an owned decision is written as a non-goal when a sponsor asks for it.",
    nearMiss:
      "Telling the user that AI drafted the letter, then letting the assistant send the refusal, is the near miss. Disclosure does not move ownership.",
    teach: {
      do: "Name one owner per high-stakes act. Keep the wait. Put slices on the readout.",
      refuse: "An assistant that owns a professional decision, and a fairness slogan with no table.",
      evidence: "A cleared slice table, a visible disclosure, and a staffed queue with a named owner.",
      weak: "Overall accuracy quoted, and the officer copied after the send.",
    },
    difficulty: "intro",
  }),
];
