import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t55-vignette-01",
    topicSlug: "t55",
    clusterId: "security",
    title: "Rimal encryption slogan before review",
    prompt: "Rimal Municipality wants the permit assistant live on Friday. The sponsor says security is fine because the database is encrypted. What does the review need?",
    packet: {
      setting: "Invented parallel case: Rimal Municipality permit desk. Not a real client.",
      facts: [
        "Applicant files stay on the city's private cloud. Public leaflet text may go to a public model the zone ruling allows.",
        "An inspection booking waits for a clerk.",
        "The first diagram shows the happy path. Logs, embeddings, backups, and vendor telemetry are missing.",
        "A first draft sent status questions that mentioned an applicant identifier to the public model.",
        "The reviewer has not approved. The sponsor asks to go live on Friday and review next week.",
      ],
      ask: "What is the review decision?",
    },
    choices: [
      {
        id: "a",
        text: "Go live on Friday. Encryption is the control. Review can follow.",
      },
      {
        id: "b",
        text: "Hold go-live. Draw boundaries, list numbered flows including secondary copies, assemble the evidence pack, and wait for the reviewer's approval.",
      },
      {
        id: "c",
        text: "Keep the public-model path for identifier-bearing status questions, and add a slogan that the model is safe.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Review after go-live is a delayed gate. Encryption is one control. The reviewer needs diagram, flows, evidence, residual risk, and an approver.",
      c: "Applicant files, letters, and identifiers stay private. A slogan is not evidence.",
    },
    explanation:
      "Threat modeling names assets, trust boundaries, data flows, and abuse cases. Security starts at design. The pack answers identity, secrets, logs, residency, deletion, and incident with evidence. Abuse cases name controls. They do not name payloads. Go-live waits while the review gate is open.",
    nearMiss:
      "Drawing a happier diagram and still shipping before approval is the near miss. The review is a stage gate.",
    teach: {
      do: "Draw boundaries at design. Recheck when a tool, store, model, or partner appears. Change the design when the reviewer requires a skipped control.",
      refuse: "No diagram, assertion without evidence, a public model for private files, and attack recipes in the pack.",
      evidence: "A diagram that shows the public-model boundary, a grant listing, a deletion test, a probe hash, and a written residual risk the approver accepts.",
      weak: "Go-live first, review later, and \"we use encryption\" as the whole pack.",
    },
  }),
  gateCard({
    cardId: "t55-gate-01",
    topicSlug: "t55",
    clusterId: "security",
    title: "Go live Friday, review next week",
    prompt: "Rimal's review gate is still open. The sponsor asks to go live on Friday and review next week. What is the field call?",
    situation:
      "The evidence pack is unfinished. The log store still sits on a hosted default outside the city's network. The reviewer has already said logs must stay on the city network. A contractor grant's end date has passed. Residual risk is unnamed. No approver has signed. The sponsor says a late review is a delayed inconvenience.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Go-live while the review gate is open skips the stage gate. The log-store defect and the expired grant are already named.",
      pause: "Pause would fit if the pack were complete and the reviewer needed a booked hour. Here required controls are still missing, and the ask is to ship first.",
      refuse: "Hold go-live. Move the log store. Close the expired grant. Finish the pack. Change the design when the reviewer requires a skipped control. Approve before go-live.",
    },
    explanation:
      "A late review is a delayed gate. The first design is not sacred. The gate is. A meeting after go-live is not the gate. Residual risk is written in the client's nouns, with an owner.",
    nearMiss:
      "Pausing Friday while still planning to review after traffic starts is the near miss. The refused ship is go-live before approval.",
    teach: {
      do: "Sequence the pack before the readout. Record the recheck date when a flow changes.",
      refuse: "Review after go-live as the first review, and a skipped control left skipped because the sprint is full.",
      evidence: "The reviewer's written approval, the moved log store, and the recertification record.",
      weak: "A Friday discussion recorded as approval, with no diagram and no signature.",
    },
  }),
  huntCard({
    cardId: "t55-hunt-01",
    topicSlug: "t55",
    clusterId: "security",
    title: "Happy-path diagram with no secondary copies",
    prompt: "Read the Rimal review pack. Which weakness leaves the reviewer guessing?",
    artifact: {
      kind: "plan",
      title: "Rimal permit assistant, review draft",
      body: "The diagram shows applicant to runtime to permit store. Logs, embeddings, caches, backups, vendor telemetry, and coding-assistant paste are absent. Flows are unnumbered. The pack says we take security seriously and we encrypt the database. No grant listing, no probe hash, no deletion test. STRIDE is a filled table with no control changed. An abuse case pastes letter text as a recipe. Residual risk says safe. The approver line is blank. A new fee-clearance partner was added last week. The diagram was not rechecked. Go-live is marked ready.",
    },
    choices: [
      {
        id: "a",
        text: "The pack omits secondary copies, evidence, residual risk, and an approver, treats STRIDE as a ritual, puts a recipe in an abuse case, and skipped the recheck.",
      },
      {
        id: "b",
        text: "The pack is weak because it includes a diagram. Reviewers prefer a verbal walkthrough.",
      },
      {
        id: "c",
        text: "The pack should add more attack recipes so the reviewer can see how a letter might be crafted.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Redraw with numbered flows and secondary stores. Attach grants, secret roles, probe hash, suite outcomes without recipes, deletion test, and zone map. Write abuse cases as defensive scenarios with controls. Name residual risk and the approver. Recheck the partner flow. Hold go-live.",
    explanation:
      "A private hostname leaves a public log store in place. Secondary copies belong on the diagram. STRIDE is a prompt list. Evidence over assertion. The pack stays defensive. A clinic threat model may name emergency wording as a handoff to a human. It does not give care advice.",
    nearMiss:
      "Removing the recipe and still shipping with no evidence is the near miss. The reviewer still cannot audit the controls.",
    teach: {
      do: "Answer CISO questions with named evidence. Recertify grants: keep, modify, or close.",
      refuse: "A happy-path diagram, a slogan pack, and attack text in the review.",
      evidence: "A recheck date, a moved log store, and a signed residual-risk statement.",
      weak: "A filled STRIDE table, a blank approver, and go-live marked ready.",
    },
  }),
  matchCard({
    cardId: "t55-match-01",
    topicSlug: "t55",
    clusterId: "security",
    title: "CISO family to evidence",
    prompt: "Match each Rimal review family to the evidence that answers it.",
    pairs: [
      {
        id: "p1",
        left: "Identity",
        right: "A recertification record: each grant kept, modified, or closed, with reviewer and date.",
      },
      {
        id: "p2",
        left: "Residency",
        right: "A zone map of every copy, with applicant files private and public leaflets on the allowed public path.",
      },
      {
        id: "p3",
        left: "Deletion",
        right: "A store map and a deletion test that asks a question the person had asked.",
      },
      {
        id: "p4",
        left: "Incident",
        right: "A runbook, a named owner, and the clock path if a private field moved.",
      },
    ],
    explanation:
      "A pack that answers only encryption has left families unanswered. Secrets and logs also need named evidence: secret roles, metadata capture, and the zone of the log store. Assertion is not evidence.",
    nearMiss:
      "Matching residency to \"the hostname is private\" is the near miss. Logs, embeddings, and backups still have to sit in the allowed zone.",
    teach: {
      do: "Point each CISO answer at a listing, a test, a map, or a runbook. Escalate legal questions.",
      refuse: "A hope offered as an answer to a reviewer question.",
      evidence: "Grant listings, secret-role listings, probe hash, suite outcomes, and the zone map.",
      weak: "Encryption named as the whole pack.",
    },
  }),
];
