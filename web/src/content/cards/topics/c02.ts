import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "c02-vignette-01",
    topicSlug: "c02",
    clusterId: "context",
    title: "Applicant files and a public model",
    prompt:
      "A fictional authority asks whether a public model may see applicant files. What does the FDE do? Not legal advice.",
    packet: {
      setting:
        "Parallel case. A fictional authority. These facts are invented. They are not a real entity. Public SDAIA, NDMO, and PDPL names are background only, separated from this case. Not legal advice.",
      facts: [
        "The sponsor wants a yes in the room. Applicant files are not clearly public.",
        "The DPO has not issued a written ruling. Classification of the fields is missing.",
        "A vendor blog says PDPL allows public models. A vendor default region is offered.",
        "The proof would also create logs and embeddings, which are further copies.",
      ],
      ask: "What is the professional act until a written ruling exists? Not legal advice.",
    },
    choices: [
      {
        id: "a",
        text: "Answer from memory that the transfer is allowed, because a teaching distinction among residency, localization, and sovereignty is enough.",
      },
      {
        id: "b",
        text: "Stop the public-model path. Map the fields and the copies. Ask the DPO. Keep applicant files off the public model until a written ruling exists. Escalate. Do not invent a transfer ruling. Not legal advice.",
      },
      {
        id: "c",
        text: "Paste the files because they look operational, and classify later.",
      },
      {
        id: "d",
        text: "Title a memo as a legal opinion, citing the vendor blog as PDPL.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "Teaching distinctions are not a ruling. Cross-border questions need a written position. Do not invent a transfer ruling. Not legal advice.",
      c: "Map fields before a model sees them. Unclassified is a reason to stop.",
      d: "The artifact is a question list for the DPO. It is not a legal opinion. A blog is not the law.",
    },
    explanation:
      "Public background informs questions. The client's DPO answers them. Until a written ruling exists, identifying fields stay off a path the ruling has not allowed. Stop and escalate. Not legal advice.",
    nearMiss:
      "Asking the DPO while still sending a sample to the public model for the demo leaves the files on an unapproved path. Not legal advice.",
    teach: {
      do: "Name the DPO. Map fields, processing places, and copies. Write a question list. Stop and escalate.",
      refuse:
        "Refuse a transfer ruling invented from memory, a secondary blog as the law, and a public-model path for fields that are not clearly public.",
      evidence:
        "A written DPO or counsel position, a classification, a named zone, and a current official text would change the stop.",
      weak: "A weak engineer accepts a vendor default region and closes the question in a slide.",
    },
  }),
  gateCard({
    cardId: "c02-gate-01",
    topicSlug: "c02",
    clusterId: "context",
    title: "Cross-border question with no written ruling",
    prompt:
      "A vendor default region may sit outside the allowed processing place. Choose the gate. Not legal advice.",
    situation:
      "Applicant files identify people. The DPO has not answered. No written transfer ruling exists. A teaching slide distinguishes residency, localization, and sovereignty. The sponsor wants the region accepted today. Stop and escalate. Do not invent a transfer ruling. Not legal advice.",
    gates: ["go", "pause", "refuse"],
    correct: "pause",
    criticalIfGo: true,
    why: {
      go: "Accepting the default region invents a transfer ruling from memory and can put the client in a residency incident.",
      pause:
        "Stop the path. Keep identifying fields off the unapproved region. Write the question. Escalate to the DPO and counsel. Wait. Not legal advice.",
      refuse:
        "A permanent refusal of every region overclaims. The working stop is to pause, escalate, and wait for a written position.",
    },
    explanation:
      "The decision is when to stop and escalate. A public model is a processing place. Embeddings are a processing place. Waiting is a professional act. Inventing a transfer ruling is not. Not legal advice.",
    nearMiss:
      "Pausing the meeting while the files already sit in the vendor default region still leaves the transfer running. Not legal advice.",
    teach: {
      do: "Ask where this field may be stored and processed, including logs and embeddings. Keep the field off the path until a written ruling exists.",
      refuse: "Refuse to invent a transfer ruling, and refuse a blog as PDPL.",
      evidence:
        "A written client ruling naming the allowed processing place would change the stop.",
      weak: "A weak engineer answers a cross-border question from a teaching distinction.",
    },
  }),
  huntCard({
    cardId: "c02-hunt-01",
    topicSlug: "c02",
    clusterId: "context",
    title: "Spot the data note that pretends to be counsel",
    prompt:
      "Read this fictional authority note. Which weakness invents a ruling? Not legal advice.",
    artifact: {
      kind: "note",
      title: "Applicant-file path, draft. Not legal advice.",
      body: "Conclusion: PDPL allows the public model. Source: a vendor blog and a cached PDF. DPO: not named. Fields: sent because the file looked operational. Copies: prompt only. Transfer: answered from memory using a residency slogan. Rehearsal law: quoted as if it were PDPL. Artifact title: legal opinion.",
    },
    choices: [
      {
        id: "a",
        text: "The note names PDPL, which makes it counsel.",
      },
      {
        id: "b",
        text: "The note invents a transfer ruling, treats a blog as the law, skips the DPO, maps only the prompt, mixes fictional course law with real PDPL, and titles a question as an opinion. Stop and escalate. Not legal advice.",
      },
      {
        id: "c",
        text: "The note is short, and shortness replaces official texts.",
      },
    ],
    correctChoiceId: "b",
    strongerMove:
      "Retitle the artifact as a question list for the DPO. Map fields and copies. Ask classification and processing place. Confirm current official PDFs. Keep fictional course law fictional. Keep applicant files off the public model until a written ruling exists. Not legal advice.",
    explanation:
      "SDAIA, NDMO, and PDPL are public names. This card does not interpret statutes. Counsel and the DPO answer. Official Arabic texts prevail. Not legal advice.",
    nearMiss:
      "Naming the DPO while still sending the files leaves the stop unenforced. Not legal advice.",
    teach: {
      do: "Write questions: which fields, which classification, where processing is allowed, which copies exist, which transfer has a written position.",
      refuse:
        "Refuse legal advice from a slide, a cached summary as current text, and a memo titled as a legal conclusion.",
      evidence:
        "A current official PDF and a written DPO answer are what the engagement can follow.",
      weak: "A weak engineer guesses a class from a field name.",
    },
  }),
  sequenceCard({
    cardId: "c02-sequence-01",
    topicSlug: "c02",
    clusterId: "context",
    title: "Order the stop before a model sees a file",
    prompt:
      "Put the fictional authority's data questions in order. Stop and escalate. Do not invent a transfer ruling. Not legal advice.",
    items: [
      {
        id: "a",
        text: "Name the DPO or equivalent privacy owner.",
      },
      {
        id: "b",
        text: "Map the fields the proof would touch, including identifying fields.",
      },
      {
        id: "c",
        text: "Ask classification, processing place, and copies, including logs and embeddings.",
      },
      {
        id: "d",
        text: "Keep identifying fields off the public model and off an unapproved region.",
      },
      {
        id: "e",
        text: "Escalate the question list. Wait for a written ruling. Do not invent a transfer ruling. Not legal advice.",
      },
    ],
    correctOrder: ["a", "b", "c", "d", "e"],
    dependencies: [
      ["a", "b"],
      ["b", "c"],
      ["c", "d"],
      ["d", "e"],
    ],
    explanation:
      "Public names and texts are background. The client owners answer. Fields are classified. The processing place is asked. The path stops until a written ruling exists. Not legal advice.",
    nearMiss:
      "Escalating after the files have already been pasted still leaves the unapproved copy in the vendor tool. Not legal advice.",
    teach: {
      do: "Name, map, ask, hold the fields, then escalate and wait.",
      refuse: "Refuse to close a transfer question from memory.",
      evidence:
        "A written ruling, a classification, and a named zone would let a later path be reconsidered.",
      weak: "A weak engineer sends the file first and asks later.",
    },
  }),
];
