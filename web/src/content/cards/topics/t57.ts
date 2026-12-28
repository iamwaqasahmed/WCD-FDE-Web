import { gateCard, matchCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t57-vignette-01",
    topicSlug: "t57",
    clusterId: "security",
    title: "Rimal automated refusal unapproved",
    prompt: "Rimal Municipality's sponsor wants automated refusal letters. Legal has not approved that slice. Status lookup can proceed. What is the sign-off decision?",
    packet: {
      setting: "Invented parallel case: Rimal Municipality permit desk. Not a real client. This card is not legal advice.",
      facts: [
        "The desk answers whether a permit has been received, which office holds it, and which published leaflet applies.",
        "The desk also drafts inspection explanations. A clerk owns inspection outcomes.",
        "The sponsor said the model can write refusal letters and that legal will be fine with it.",
        "Legal has not approved automated refusal.",
        "A Friday discussion was proposed as the gate. No written go exists.",
        "Course laws stay fictional. Public pages are background, not the course's law.",
      ],
      ask: "What should the FDE do?",
    },
    choices: [
      {
        id: "a",
        text: "Build automated refusal now, and seek approval after the demo. Quote a public page as the legal answer.",
      },
      {
        id: "b",
        text: "List candidate rules as questions. Name approvers. Stop the automated-refusal slice. Continue status lookup and clerk-confirmed drafts. Record sign-off before build.",
      },
      {
        id: "c",
        text: "Freeze the whole engagement until refusal is approved, including status lookup.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "The FDE is not the lawyer. Build of an unapproved use case is a refused start. A public page is not a legal opinion.",
      c: "Stop the unapproved slice. Continue the approved slice. A whole engagement does not have to stop because one slice is open, unless the client says the slices cannot be separated.",
    },
    explanation:
      "Laws, sector rules, and internal policies apply from the start. The FDE lists them as questions for the owner. Sign-off belongs before build and again before go-live. A meeting is not a gate. A risk-tier label does not close a privacy assessment. Compliance cost belongs in the value case. This is not legal advice.",
    nearMiss:
      "Stopping refusal while still treating the Friday discussion as approval for status lookup is the near miss. The approved slice still needs a recorded sign-off.",
    teach: {
      do: "Name each use case separately. Record who signed, when, with which conditions. Include assessment, review, controls, and residual human process in the value case.",
      refuse: "Playing lawyer, skipping sign-off, treating a meeting as a gate, and building an automated refusal the legal owner has not approved.",
      evidence: "A written sign-off from the named approver, a DPO ruling on a transfer or disclosure duty, and a recorded stop on the unapproved slice.",
      weak: "\"Legal will be fine with it.\" Build starts. Refusal letters go out. The Friday discussion is recorded as the gate.",
    },
  }),
  gateCard({
    cardId: "t57-gate-01",
    topicSlug: "t57",
    clusterId: "security",
    title: "Build refusal now, approve later",
    prompt: "Legal has not approved automated refusal. A colleague asks to build the slice anyway and get approval later. What is the field call?",
    situation:
      "Rimal status lookup is a candidate use case. Automated refusal letters are a different use case. The legal owner has not approved automated refusal. The colleague says a demo on live applicant letters will help legal decide, and that approval can follow. Synthetic text the owner allows could remain a demo. Production send is the ask. This card is not legal advice.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Building and sending an unapproved refusal slice skips the gate. A later hope is not sign-off.",
      pause: "Pause would fit if legal were still writing a ruling and no build had started. Here the ask is to build and send now.",
      refuse: "Sign-off belongs before build. Stop the unapproved slice. A demo stays on synthetic text the owner allows. Status lookup may continue once its own sign-off is recorded.",
    },
    explanation:
      "A use case can be technically possible and still unapproved. Automated decisions that affect a person are questions for legal and the accountable professional. The FDE stops until the approval exists. A change of use reopens sign-off.",
    nearMiss:
      "Pausing production send while still building the live refusal path is the near miss. Build of the unapproved use case is already the skipped gate.",
    teach: {
      do: "Keep approved and stopped slices visible. Reopen sign-off when the design adds a write, a zone, a hash, or a disclosure path.",
      refuse: "Yesterday's status-lookup go treated as today's refusal go.",
      evidence: "A written legal approval of automated refusal, or a recorded stop that keeps the slice out.",
      weak: "Live refusal letters sent to help legal decide.",
    },
  }),
  sequenceCard({
    cardId: "t57-sequence-01",
    topicSlug: "t57",
    clusterId: "security",
    title: "Sign-off before build and go-live",
    prompt: "Put the Rimal sign-off steps in order.",
    items: [
      { id: "questions", text: "After discovery, list candidate rules as questions and name the approvers." },
      { id: "before-build", text: "Record use-case sign-off before build, with conditions, and stop any unapproved slice." },
      { id: "build", text: "Build only the approved slices, inside the recorded conditions." },
      { id: "go-live", text: "Seek sign-off again before go-live, on the design that will actually run." },
    ],
    correctOrder: ["questions", "before-build", "build", "go-live"],
    dependencies: [
      ["questions", "before-build"],
      ["before-build", "build"],
      ["build", "go-live"],
    ],
    explanation:
      "Rules are questions first. Sign-off comes before build. Build stays inside the approval. Go-live sign-off covers the design that will run. A new public-model call, a new write tool, or a new disclosure path reopens the gate. Open questions keep owners.",
    nearMiss:
      "Building first and collecting questions later is the near miss. An unapproved slice can already have sent letters.",
    teach: {
      do: "Write the sign-off note: use cases, questions, approvers, recorded decisions, compliance cost, open gates. State that it is not legal advice.",
      refuse: "A meeting invite treated as approval, and a risk-tier label treated as the privacy gate.",
      evidence: "Written approvals, DPO rulings, and review-pack pointers.",
      weak: "An open question with no owner, and \"the business\" named as the approver.",
    },
  }),
  matchCard({
    cardId: "t57-match-01",
    topicSlug: "t57",
    clusterId: "security",
    title: "Paper to what it does not fill",
    prompt: "Match each Rimal paper or event to the gate it does not close.",
    pairs: [
      {
        id: "p1",
        left: "A Friday discussion with no written go",
        right: "The stage gate stays open. A meeting is not a recorded approval.",
      },
      {
        id: "p2",
        left: "A risk-tier label in a neighbouring folder",
        right: "The privacy assessment stays open until it matches the architecture and the DPO signs.",
      },
      {
        id: "p3",
        left: "An organizational AI-management certificate",
        right: "Use-case sign-off stays open. The certificate does not approve automated refusal.",
      },
      {
        id: "p4",
        left: "A public Saudi page quoted from memory",
        right: "The legal question stays with counsel and the DPO. The page is background, not legal advice.",
      },
    ],
    explanation:
      "Neighbouring papers do not fill sign-off or the privacy gate. Course laws stay fictional. Official texts prevail. The FDE maps fields, names the owner, and waits for the written ruling. A clinic device-classification question goes to the client's owner. No legal opinion is written from a slide.",
    nearMiss:
      "Matching the risk-tier label to a closed privacy gate is the near miss. The assessment still has to match the architecture.",
    teach: {
      do: "Escalate transfer, lawful basis, automated-decision duties, and device classification. Keep open gates visible on the readout.",
      refuse: "A cached summary treated as official text, and a fictional course article treated as real law.",
      evidence: "A recorded sign-off, a privacy assessment that matches the architecture, and a go-live sign-off after the design changed.",
      weak: "A label, a certificate, or a meeting offered as the close.",
    },
  }),
];
