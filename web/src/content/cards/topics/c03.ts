import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "c03-vignette-01",
    topicSlug: "c03",
    clusterId: "context",
    title: "Refusal letters versus public FAQ drafting",
    prompt:
      "A fictional authority wants a public model to draft refusal letters from applicant files. Which path keeps the jobs apart? Not legal advice.",
    packet: {
      setting:
        "Parallel case. A fictional authority. These facts are invented. Public SDAIA generative-AI guideline text is background only, separated from this case. Confirm the current official text. Not legal advice.",
      facts: [
        "Applicant files are not treated as public. Classification, residency, and human approval are unsettled.",
        "A named officer issues any refusal. A draft is not an issued act.",
        "Public leaflets classed as public are a different, narrower job.",
        "A vendor demo drafts a refusal from a sample file. That demo is a claim.",
      ],
      ask: "Which content may go to which model, and which decision stays with a person? Not legal advice.",
    },
    choices: [
      {
        id: "a",
        text: "Let the public model draft and issue refusal letters from applicant files, because a vendor demo already did it.",
      },
      {
        id: "b",
        text: "Refuse applicant-file drafting on a public model until classification, residency, and human approval are settled. Keep the officer as issuer. Treat public FAQ drafting from public leaflets as a narrower job, with human review before publication. Escalate open rulings. Not legal advice.",
      },
      {
        id: "c",
        text: "Start on public leaflets, then silently add applicant files once the pilot looks fluent.",
      },
      {
        id: "d",
        text: "Paste an unclassified file as a one-time exception to save speed.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A vendor demo is not a government ruling. Critical individual outcomes stay with a person. Not legal advice.",
      c: "A pilot that starts on public leaflets does not silently acquire applicant files.",
      d: "Unclassified is a reason to stop. A temporary paste is still a copy.",
    },
    explanation:
      "Classify the content. Keep private and sensitive content off a public model unless a written ruling allows it. Keep human review on consequential outputs. Keep critical decisions with a person. Not legal advice.",
    nearMiss:
      "Keeping the officer as issuer while still sending applicant files to the public model leaves classification skipped. Not legal advice.",
    teach: {
      do: "Write the government-use note: content class, model zone, human reviewer, critical decisions kept human, disclosure, and open rulings.",
      refuse:
        "Refuse AI as the decision-maker on a refusal, a grant, or an urgency rank, and refuse a guideline used as a license to skip the DPO.",
      evidence:
        "A classification, a written client ruling, a named human reviewer, and a zone would change the path.",
      weak: "A weak engineer pastes first and classifies later.",
    },
  }),
  huntCard({
    cardId: "c03-hunt-01",
    topicSlug: "c03",
    clusterId: "context",
    title: "Spot the government-use note that issues a draft",
    prompt:
      "Read this fictional authority note. Which weakness lets a model become the official? Not legal advice.",
    artifact: {
      kind: "note",
      title: "Generative path, draft. Not legal advice.",
      body: "Content: applicant files pasted into a public tool. Class: assumed public because the files look administrative. Review: the draft refusal is issued by the system. Critical decision: the model ranks which applicants are urgent. Disclosure: hidden so the letter looks human. Guideline: a 2025 summary frozen from memory. Vendor demo: treated as a ruling. Clinical line, if this were a health desk: the model advises on care.",
    },
    choices: [
      {
        id: "a",
        text: "The note mentions a guideline, which is enough.",
      },
      {
        id: "b",
        text: "The note pastes non-public files, skips human review, lets the model take a critical decision, hides disclosure, freezes a guideline, treats a demo as a ruling, and would advise on care if the desk were clinical. Not legal advice.",
      },
      {
        id: "c",
        text: "The note is a draft, and drafts may issue refusals.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Classify with the client. Keep applicant files off the public model unless a written ruling allows it. Staff human review before issue. Keep refusal and urgency with named owners. Ask the disclosure rule. Confirm the current official SDAIA text. Escalate. If the client is clinical, a clinician assigns urgency and the assistant does not triage. Not legal advice.",
    explanation:
      "Public guideline text, as background, emphasizes classification, human review, and care with critical decisions. The client's written ruling and named approver govern the engagement. Not legal advice.",
    nearMiss:
      "Adding a human reviewer while still letting the model issue the refusal leaves the critical decision with the system. Not legal advice.",
    teach: {
      do: "Name the reviewer, the queue, the model zone, and the refused jobs.",
      refuse:
        "Refuse a public model on private files, an issued draft, and a frozen guideline from memory.",
      evidence:
        "The current official text, the client's classification, and a named approver would change the note.",
      weak: "A weak engineer treats generated content as inherently reliable.",
    },
  }),
  matchCard({
    cardId: "c03-match-01",
    topicSlug: "c03",
    clusterId: "context",
    title: "Match government generative-AI jobs",
    prompt:
      "Match each government generative-AI object to the working rule. Not legal advice.",
    pairs: [
      {
        id: "p1",
        left: "Public FAQ drafting",
        right: "A narrow job: public leaflets, an allowed model, human review before publication.",
      },
      {
        id: "p2",
        left: "Applicant-file drafting",
        right: "A different job. Keep the files off a public model unless a written ruling allows it.",
      },
      {
        id: "p3",
        left: "Critical individual outcome",
        right: "Stays with a named person. The assistant does not refuse, grant, or rank urgency.",
      },
      {
        id: "p4",
        left: "Unclassified content",
        right: "A reason to stop, not a reason to paste.",
      },
      {
        id: "p5",
        left: "Vendor demo",
        right: "A claim. It is not a government ruling. Not legal advice.",
      },
    ],
    explanation:
      "Public FAQ drafting and applicant-file drafting are different jobs. Human review stays on consequential output. Escalate application questions. Not legal advice.",
    nearMiss:
      "Treating unclassified as public because nobody labeled it still pastes before classification. Not legal advice.",
    teach: {
      do: "Keep the jobs apart. Name the reviewer. Escalate unclear duties.",
      refuse: "Refuse a pilot that silently moves from leaflets to applicant files.",
      evidence:
        "A written ruling, a classification, and a disclosure rule the client treats as in force would change the note.",
      weak: "A weak engineer lets a fluent draft become an issued act.",
    },
  }),
  gateCard({
    cardId: "c03-gate-01",
    topicSlug: "c03",
    clusterId: "context",
    title: "Issue the refusal draft today",
    prompt:
      "The fictional authority asks to issue model-drafted refusal letters today. Choose the gate. Not legal advice.",
    situation:
      "Applicant files would go to a public model. Classification is missing. No named officer has reviewed the drafts. The model would also rank urgency. A vendor demo is offered as proof. Not legal advice.",
    gates: ["go", "pause", "refuse"],
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Issuing the drafts lets a model take a critical individual outcome and sends non-public files to a public tool.",
      pause:
        "A pause can wait for classification. The issue-today path is still refused while the officer is not the issuer.",
      refuse:
        "Refuse the path. Keep applicant files off the public model until a written ruling exists. Keep the named officer as issuer. Escalate. Not legal advice.",
    },
    explanation:
      "Human review stays on consequential output. Critical decisions stay with a person. A vendor demo is not a ruling. Not legal advice.",
    nearMiss:
      "Pausing issue while still ranking urgency in the draft leaves a critical decision with the model. Not legal advice.",
    teach: {
      do: "Classify, name the zone, name the reviewer, and keep the issued act with the officer.",
      refuse: "Refuse AI as the decision-maker on refusal, eligibility, or urgency.",
      evidence:
        "A written ruling, a classification, and a staffed review queue would change whether any drafting path can proceed.",
      weak: "A weak engineer issues the draft because the letter reads well.",
    },
  }),
];
