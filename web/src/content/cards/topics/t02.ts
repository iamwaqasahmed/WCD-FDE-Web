import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";

export const cards = [
  matchCard({
    cardId: "t02-match-01",
    topicSlug: "t02",
    clusterId: "profession",
    title: "What each seat still owns after the meeting",
    prompt:
      "Match each person in the Wadi Mutual kickoff room to the object that person can honestly own after the visitors stand up.",
    explanation:
      "Nearby roles can be skilled and honest. The reading is the object each person owns, and when that accountability ends. A recommendation, a fit, a proof with a handoff, a specification, a platform capability, and a running batch are different objects. None of those objects is a running claims assistant, because that assistant does not yet exist and arrival morning has not earned the right to build.",
    nearMiss:
      "Giving the product engineer Tuesday ownership of this insurer's desk confuses a multi-customer capability with a local running system. Giving the customer engineer the overnight batch confuses a proof with a system Karim already operates.",
    teach: {
      do: "Name the object each seat owns, when that accountability ends, and who already operates a running system.",
      refuse: "Refuse to treat a title, a demo, a recommendation, or a closed specification as proof that a new running system has an owner.",
      evidence:
        "A named person who can operate, restore, explain, and rerun an evaluation on a path the insurer has actually been given would change a nearby-role reading.",
      weak: "A weak engineer writes that the team owns delivery and leaves every object unnamed.",
    },
    difficulty: "core",
    pairs: [
      {
        id: "p1",
        left: "Maha, consultant, delivered last year's digitize-the-journey recommendation.",
        right: "Owns a document. Accountability ends when the recommendation is delivered, unless a new contract says otherwise.",
      },
      {
        id: "p2",
        left: "Idris, solutions engineer, can demonstrate a claims assistant on sample files.",
        right: "Owns the fit. Accountability for the technical win ends when the insurer decides or the sales cycle closes.",
      },
      {
        id: "p3",
        left: "Lina, customer engineer, offers a two-week proof and describes a handoff of the delivery plan.",
        right: "Owns the proof. Accountability ends when the delivery plan moves to an implementation team.",
      },
      {
        id: "p4",
        left: "Karim, insurer IT operations, already runs the overnight batch that prints the adjuster list.",
        right: "Owns a running system he already operates. He does not yet own a desk he has not been given.",
      },
    ],
  }),
  vignetteCard({
    cardId: "t02-vignette-02",
    topicSlug: "t02",
    clusterId: "profession",
    title: "Tuesday after a successful meeting",
    prompt: "The director asks when the desk will be live. What should you write as the accountability decision?",
    explanation:
      "A demo is a claim about sample files. A proof is a claim about a bounded trial. A recommendation is a document. A specification is intended work. After this meeting several people can leave. Karim already owns the overnight batch. Nobody yet owns a running assistant, because the assistant does not exist and arrival morning has not earned the right to build. The next request is access, interviews with the clerk and the intake scheduler, and a named owner for any later path.",
    nearMiss:
      "Naming Karim as the implied owner of a desk he has not been given, on credentials he does not hold, still leaves Tuesday uncovered. Thanking Idris for the fit work is right. Treating that thanks as go-live is the miss.",
    teach: {
      do: "Answer with named objects and named holes. Ask who will operate, restore, and explain a real booking or a refusal.",
      refuse: "Refuse the demo as go-live, the specification as the floor's constraints, Hana as Tuesday operator, and Karim as owner of a system nobody has handed him.",
      evidence:
        "A path the insurer can run, with credentials, a runbook, and a named owner who can rerun the evaluation, would change the hole.",
      weak: "A weak engineer treats a successful demo as evidence that production now has an owner.",
    },
    difficulty: "core",
    packet: {
      setting:
        "Wadi Mutual, a regulated insurer. Invented parallel case. Central claims intake, two regional counters, and a field-adjuster team. Renewal season is eight weeks away.",
      facts: [
        "Idris's demo answered three sample questions. Lina's proof booked a sample visit. Maha said last year's recommendation already pointed this way. Samir said the specification can be signed this week.",
        "Karim said he can own the current overnight batch. He cannot yet own a desk he has not been given, on credentials he does not hold, with an evaluation he cannot rerun.",
        "Hana said the platform can book a visit if the tenant is configured. She will leave this insurer's page with the insurer.",
        "The in-force claims rule leaves coverage and urgency with a named duty adjuster. You have not yet interviewed the clerk who stamps incomplete files.",
      ],
      ask: "What accountability decision belongs in the note after this meeting?",
    },
    choices: [
      {
        id: "a",
        text: "Write the hole: several people can leave, Karim owns the current batch, and nobody yet owns a running assistant. Request access, floor interviews, and a named later owner.",
      },
      {
        id: "b",
        text: "Record that the technical win is complete, so the customer engineer now owns Tuesday until implementation arrives.",
      },
      {
        id: "c",
        text: "Ask Hana to sit as Wadi Mutual's Tuesday operator, because she already owns visit booking for many insurers.",
      },
      {
        id: "d",
        text: "Treat Samir's specification as the operation, and name acceptance against that specification as the production outcome.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A customer engineer's handoff sentence is a nearby-role marker. A sample booking does not create a Tuesday owner.",
      c: "A product engineer owns a capability used by many customers. Local Tuesday ownership still needs a named client operator.",
      d: "A specification is a claim about intended work. Acceptance is a commercial event. The running system still needs an owner.",
    },
  }),
  gateCard({
    cardId: "t02-gate-01",
    topicSlug: "t02",
    clusterId: "profession",
    title: "A posting titled forward deployed",
    prompt: "A recruiter asks you to treat the posting as this book's forward deployed role. Choose go, pause, or refuse.",
    explanation:
      "A title is a snapshot. Apply the five questions: accountability after the meeting, path, embed, success, and field pattern. This body asks the hire to run demos, complete proofs, support the sales cycle, and hand implementation to a partner team. Accountability sits with the partner team and the customer. The path stops at a proof. Success is a technical win. Nearby roles can be the right hire for the work they describe. The failure is self-describing as a forward deployed engineer when accountability sits elsewhere.",
    nearMiss:
      "Pausing to ask whether the same person also writes prototype code leaves the handoff sentence unread. Prototype code beside a sales-cycle handoff is still nearby work.",
    teach: {
      do: "Date the page, apply the five questions, and mark the posting as a nearby customer-engineer or solutions-engineer role.",
      refuse: "Refuse to treat the two fashionable words as proof of production accountability.",
      evidence:
        "A live posting whose five answers match embed, production path, adoption, a moved outcome, a rerunnable evaluation, and a field pattern would change the reading. The posting would still remain a claim.",
      weak: "A weak engineer hires or self-describes from the title and never asks who remains after the meeting.",
    },
    difficulty: "intro",
    situation:
      "A recruiter forwards a 2026 posting titled Forward Deployed Engineer, Claims Platforms. The body asks the hire to run customer demos, complete proofs, support the sales cycle, and hand implementation to a partner team. Field pattern is unmentioned. The recruiter says the title is enough.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Going would treat the title as the job and skip the accountability test.",
      pause:
        "A pause to collect more fashionable sentences still leaves the handoff unread. The body already names where accountability moves.",
      refuse:
        "Refuse the forward-deployed reading. Name the nearby role honestly. The person may be excellent. The job is a different job.",
    },
  }),
  huntCard({
    cardId: "t02-hunt-01",
    topicSlug: "t02",
    clusterId: "profession",
    title: "The kickoff accountability page",
    prompt: "Read the role page. Which weakness is the nearby-role failure a later reader should catch first?",
    explanation:
      "A role-and-accountability page names seats, objects, when accountability ends, and who owns the running system on an ordinary Tuesday. This page collapses every visitor into the vendor, treats the demo as production, and never asks who is paged. Nearby roles are colleagues. The professional standard is a clear map, written without contempt.",
    nearMiss:
      "Missing Echo language is a real gap if adoption has no owner. The first hole on this page is still the unnamed Tuesday owner after a demo.",
    teach: {
      do: "Rewrite the page with each seat, the object that seat owns, when accountability ends, and the Tuesday duties that still have no name.",
      refuse: "Refuse a title list, a demo treated as go-live, and a page that insults nearby roles.",
      evidence:
        "Named operators, a restore path, and a clerk who knows whom to call would let a later reader close the hole.",
      weak: "A weak engineer leaves the meeting with a warm recap and no ownership sentence.",
    },
    difficulty: "stretch",
    artifact: {
      kind: "note",
      title: "Wadi Mutual kickoff recap",
      body: "The vendor team presented a strong claims assistant. The director was pleased. Delivery is owned by the vendor. Next week we go live on the sample workflow. Maha's recommendation, Idris's demo, Lina's proof, and Samir's specification all point the same way, so the nearby-role question is closed. Karim can be copied on the go-live mail.",
    },
    choices: [
      {
        id: "a",
        text: "The recap never thanks the consultant by name, so the room may feel slighted.",
      },
      {
        id: "b",
        text: "The recap should have asked the product engineer to become the permanent owner of this insurer's desk.",
      },
      {
        id: "c",
        text: "The recap collapses distinct seats into one vendor, treats a sample demo as go-live, and never names who owns the running system on Tuesday.",
      },
      {
        id: "d",
        text: "The recap is weak mainly because it does not paste the posting title beside each visitor.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Write a role-and-accountability page: each seat, the object owned, when accountability ends, Karim as owner of the current batch, the hole that nobody yet owns a running assistant, and the next request for access and a named later owner.",
  }),
];
