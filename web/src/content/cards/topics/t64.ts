import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t64-vignette-01",
    topicSlug: "t64",
    clusterId: "delivery",
    title: "Send the review-queue lesson home",
    prompt:
      "Three invented desks meet a similar pain. What may go home, and what must stay?",
    packet: {
      setting:
        "Parallel case. Three invented engagements, none of them a live client paper. A factory spare-parts desk, an insurance claims desk, and a municipal permit desk.",
      facts: [
        "Each desk extracts fields from notes or applications. Low-confidence extracts need a person to review.",
        "The gravel road on each site was a local queue: show the extract, the confidence, the source span, and a human accept or correct.",
        "None of the three clients granted reuse of their documents. Unpublished precision figures stay in each client pack.",
        "A product owner can decide whether a reusable review-queue component is earned.",
      ],
      ask: "What field pattern may travel, and what stays?",
    },
    choices: [
      {
        id: "a",
        text: "Paste one client's letters and unpublished precision figures into the playbook so the next team sees a real example.",
      },
      {
        id: "b",
        text: "Send a stripped pattern: low-confidence extracts need a review queue before a write; the human owns the correction; auto-write on low confidence failed; score extract plus human correction; the pattern does not apply when the extract is already a deterministic catalog lookup. Letters and figures stay. The product owner decides on a highway.",
      },
      {
        id: "c",
        text: "Build a platform component on the first custom path, before any repeat.",
      },
      {
        id: "d",
        text: "Keep the lesson in a private notebook, because sending anything home delays this client's handover.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Client letters, identifiers, measurements, and secrets do not travel in the playbook.",
      c: "Three repeats are a reason to consider a feature. They are not an automatic build. One custom path is not yet a highway.",
      d: "Field learning does not delay the client's autonomy. An engagement that sends nothing home remains a services engagement.",
    },
    explanation:
      "A field pattern is a reusable lesson after stripping: problem shape, constraint, path that worked, path that failed, evaluation shape, and non-applicability. The next engagement opens the pattern, then restarts discovery.",
    nearMiss:
      "Sending the pattern while taking the only copy of a client's harness home thins the handover pack.",
    teach: {
      do: "Strip names, letters, figures, secrets, and gold labels. Name the owner who can act. Check permission before any data reuse.",
      refuse:
        "Refuse training the next client on the last client's files, and refuse a playbook that quotes an unpublished wait.",
      evidence:
        "A written permission, a second and third repeat, a product owner's decision, or a constraint that makes the pattern unsafe would change reuse.",
      weak: "A weak engineer keeps lessons in a private notebook, or pastes client letters into a shared playbook.",
    },
  }),
  huntCard({
    cardId: "t64-hunt-01",
    topicSlug: "t64",
    clusterId: "delivery",
    title: "Spot the playbook that still carries the client",
    prompt:
      "Read this draft field-pattern note. Which weakness makes it unfit to send?",
    artifact: {
      kind: "note",
      title: "Review queue pattern, draft",
      body: "Example: pasted permit application letter from Naseem, including applicant identifiers. Figure: Naseem unpublished precision on the last slice. Failure: live confirmation on a file-only site, illustrated with the client's wait. Security: the injection string from a client incident is stored so the next team can see it. Owner: none. Permission: assumed because the pattern is useful. Next client: copy the Naseem architecture onto the new nouns. Client pack: the only harness copy left with the field team.",
    },
    choices: [
      {
        id: "a",
        text: "The note names a review queue, which is enough to travel.",
      },
      {
        id: "b",
        text: "The note carries client letters, identifiers, unpublished figures, attack text, no owner, assumed permission, a copied design, and a thinned client pack.",
      },
      {
        id: "c",
        text: "The note is a draft, and drafts may hold secrets until publication.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Rewrite the decision in transferable language. Strip letters, identifiers, unpublished figures, and attack text. Keep the constraint and the harm class. Name the feedback owner. Check permission. Leave the client pack complete. Tell the next engagement to restart discovery.",
    explanation:
      "When unsure, strip. Security lessons travel as failure modes, not as payloads. A pattern that still needs the last client's circular, schema, or letter to make sense is not ready to travel.",
    nearMiss:
      "Removing the applicant name while leaving the unpublished precision figure still sends a client measurement home.",
    teach: {
      do: "Keep the method, the constraint class, the failure mode, and a synthetic or public example. Store the playbook in the allowed zone.",
      refuse:
        "Refuse client data reuse without permission, attack text in the playbook, and a copied architecture on new nouns.",
      evidence:
        "A written permission, or a client rule that forbids even a stripped method, would change what may leave.",
      weak: "A weak engineer treats a useful anecdote as fit to send before stripping.",
    },
  }),
  matchCard({
    cardId: "t64-match-01",
    topicSlug: "t64",
    clusterId: "delivery",
    title: "Match field-learning objects",
    prompt:
      "Match each field-learning object to the rule that decides whether it may travel.",
    pairs: [
      {
        id: "p1",
        left: "Client artifact",
        right: "Diagram, runbook, letters, measurements. It belongs to the client pack.",
      },
      {
        id: "p2",
        left: "Field pattern",
        right: "The lesson after stripping: shape, constraint, path, failure, evaluation shape, and non-applicability.",
      },
      {
        id: "p3",
        left: "Custom remainder",
        right: "Work that only this client needed, such as a local circular or a local file name. It stays local.",
      },
      {
        id: "p4",
        left: "Permission",
        right: "Written or in-force permission to reuse data. Absence means the pattern travels without client data.",
      },
      {
        id: "p5",
        left: "Feedback owner",
        right: "Product, platform, playbook, or next engagement lead. Feedback without an owner is a diary.",
      },
    ],
    explanation:
      "Patterns may travel when policy allows. Papers stay. Internal FDEs still respect department confidentiality. The next team receives the method and restarts discovery.",
    nearMiss:
      "Treating a local circular as a product rule generalizes custom remainder that should stay local.",
    teach: {
      do: "Separate the client artifact, the stripped pattern, the custom remainder, the permission, and the owner.",
      refuse:
        "Refuse 'we are one organization' as a reason to move restricted files.",
      evidence:
        "A second and third repeat, counted without confidential detail, is a prompt to ask the owner about a highway.",
      weak: "A weak engineer copies the last client's nouns onto the next floor.",
    },
  }),
  gateCard({
    cardId: "t64-gate-01",
    topicSlug: "t64",
    clusterId: "delivery",
    title: "Platform asks for the client evaluation set",
    prompt:
      "A platform team asks to reuse a client's evaluation set as a benchmark. Choose the gate.",
    situation:
      "The client has not granted permission to reuse documents or gold labels. The evaluation set contains client letters. A synthetic set could illustrate the harness shape. The field pattern itself can travel without those files.",
    gates: ["go", "pause", "refuse"],
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Sending the client's evaluation set without permission reuses client data across customers.",
      pause: "A pause can ask for permission. Until that permission exists, the set still does not travel.",
      refuse:
        "Refuse reuse of the client set. Offer a synthetic set. Send the stripped harness shape. Keep letters and gold labels in the client pack.",
    },
    explanation:
      "Do not reuse client data across customers without permission. The pattern may say how a held-out slice is scored. It may not carry the client's gold labels.",
    nearMiss:
      "Pausing while already copying the set into a shared drive still moves the papers.",
    teach: {
      do: "Check permission. Strip gold labels. Leave the client pack complete. Name the owner of any highway decision.",
      refuse: "Refuse a benchmark built from another client's files.",
      evidence:
        "Written permission and a classification that allows the path would change whether any data may travel.",
      weak: "A weak engineer treats usefulness as permission.",
    },
  }),
];
