import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t24Cards: CardFile[] = [
  vignetteCard({
    cardId: "t24-vignette-01",
    topicSlug: "t24",
    clusterId: "data",
    title: "Eastquay's public-cloud synthesis offer",
    prompt: "What should the engineer do with the vendor offer and the Monday extract?",
    packet: {
      setting:
        "Eastquay Mutual is a fictional regulated insurer. Developers need invented narratives that resemble this desk's mix. Identifying fields stay in the private zone.",
      facts: [
        "The Monday extract holds claim number, policy number, claimant name, phone, date of birth, product line, desk, channel, narrative text, and a claim-type label.",
        "Vendor Lumenforge Analytics offers to take the extract, de-identify it in the public cloud, and return a synthetic sample.",
        "A university methods seminar has asked for rows so that students can practise writing queries.",
        "The current labeling guideline reads the narrative text. Last year's clerk file allowed a blank claim type.",
        "A privacy reviewer has asked what would actually leave the building.",
      ],
      ask: "The claims operations director wants a Monday extract that developers can use, and asks whether the vendor path is the fastest share.",
    },
    choices: [
      {
        id: "a",
        text: "Send the extract to the public cloud, because de-identification plus a synthetic filename is the sharing control.",
      },
      {
        id: "b",
        text: "Send the history extract to the seminar, because a partner request for the real mix is a fidelity finding that justifies disclosure.",
      },
      {
        id: "c",
        text: "Drop the rare glass-only hail class from any sample, because a rare class is identifying, and then share the remaining invented rows without a scan.",
      },
      {
        id: "d",
        text: "Refuse the public-cloud path. Keep the history extract in the private zone. Classify identifying fields, invent rows inside the allowed zone, judge fidelity, utility, and privacy, scan before any share, and write the datasheet.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "Public-cloud de-identification that begins by exporting identifying fields has already crossed the zone. A synthetic filename is a filename.",
      b: "A partner request for the real mix is a reason to keep the extract in place. An imperfect sample is a fidelity finding.",
      c: "The rare class stays present as invented rows. Outlier risk is named on the datasheet. Sharing still waits for the scan.",
    },
    explanation:
      "A synthetic sample is a set of invented rows. The real extract stays in the zone that may hold identifying fields. Fidelity, utility, and privacy are three tests. Privacy is a property of the generating process, the scan, the classification, and the residual limit. Membership inference remains a question after the filename says synthetic.",
    nearMiss:
      "Building a sample and skipping the scan treats generation as sharing. The scan reads the file that would leave.",
    teach: {
      do: "Name the purpose, keep the extract in its zone, invent the rows, judge the three tests, scan, classify, minimize, and write the datasheet.",
      refuse: "Refuse a synthetic filename as a privacy proof, a zone crossing dressed as synthesis, and an export of the history extract.",
      evidence: "A classification ruling that adds a field, a scan finding, or a generating mechanism with a stated privacy property would change the corresponding decision.",
      weak: "A weak engineer treats the word synthetic as the control and shares on the deadline.",
    },
  }),
  gateCard({
    cardId: "t24-gate-01",
    topicSlug: "t24",
    clusterId: "data",
    title: "Share the file named synthetic",
    prompt: "May Candidate A leave the private zone this afternoon?",
    situation:
      "Eastquay received a vendor file named synthetic_claims.csv. The filename says synthetic. A scan finds a planted marker from the source extract. Developers are waiting. The director wants the file by the afternoon. No datasheet names withheld fields. The seminar has not yet been approved.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A planted marker means a copy of the source happened. Sharing would release the extract under a synthetic name. The deadline leaves the gate in place.",
      pause: "A pause would fit if the scan had not yet run. The scan has run and found the marker. The file is refused.",
      refuse: "Refuse the file. Record the filename as a filename. Keep the marker string in the files that hold the extract. Sharing waits for an invented sample that passes the scan.",
    },
    explanation:
      "The scan refuses a marked file and a file that still carries a history identifier. A canary is a planted marker that makes a copy recognizable. A file can omit the marker and still copy a real narrative, so a missing marker remains a partial check. Copies of the sample inherit the scan requirement.",
    nearMiss:
      "Pausing to write a datasheet is useful after a clean scan. A marked file is already a refuse.",
    teach: {
      do: "Scan before sharing, refuse a planted marker or a history identifier, and keep marker strings out of notes, prompts, and tickets.",
      refuse: "Refuse sharing before a scan, and refuse a synthetic filename as a privacy proof.",
      evidence: "A repaired invented sample whose scan finds no marker, no history identifier, and no copied narrative would reopen the share, still with classification and a datasheet.",
      weak: "A weak engineer shares first and treats a later scan as incident reconstruction.",
    },
  }),
  huntCard({
    cardId: "t24-hunt-01",
    topicSlug: "t24",
    clusterId: "data",
    title: "A mix match that copied a sentence",
    prompt: "Which finding refuses Candidate B even though fidelity on mix looks acceptable?",
    artifact: {
      kind: "note",
      title: "Eastquay candidate B review",
      body: "Candidate B matches the product-line mix on the fidelity card. Developers say the narratives look operational. A privacy check finds a real narrative sentence copied from a property claim, and a reused claim number on another row. The filename says synthetic. Label margins were compared with last year's clerk file. The rare hail class is present. No scan report is attached.",
    },
    choices: [
      {
        id: "a",
        text: "A copied real narrative and a reused claim number fail privacy, even though the mix matches and the narratives look useful.",
      },
      {
        id: "b",
        text: "The rare hail class is present, which fails fidelity because rare classes must be dropped from synthetic samples.",
      },
      {
        id: "c",
        text: "The filename says synthetic, which is enough privacy evidence once the mix matches the card.",
      },
      {
        id: "d",
        text: "Developers found the rows useful, which completes the three tests.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Refuse Candidate B. Record the privacy finding without pasting the copied sentence into the note. Rebuild invented rows. Relabel under the guideline in force before any label-margin comparison. Scan the file that would leave. Judge fidelity, utility, and privacy as three tests. A matching mix with a copied sentence has failed privacy.",
    explanation:
      "Fidelity is resemblance. Utility is usefulness for a named task. Privacy is how little the sample reveals about the people in the source. Candidate B can pass mix and still copy a person. Label margins need current-guideline labels. The scan still has to run. A unique-exact-match pass, if one were later added, would still be a poor privacy certificate.",
    nearMiss:
      "Dropping the rare class is a common privacy panic. The card requires that class to remain present as invented rows. The refuse finding is the copied sentence and the reused claim number.",
    teach: {
      do: "Judge the three tests separately, relabel before label-margin comparison, and scan before sharing.",
      refuse: "Refuse a mix match as a privacy pass, a copied narrative, a reused history identifier, and last year's labels on the card.",
      evidence: "An invented file that keeps the rare class, copies no real sentence, carries no history identifier, and passes the scan would be the candidate to consider.",
      weak: "A weak engineer ships the useful-looking file because the mix matched.",
    },
  }),
  sequenceCard({
    cardId: "t24-sequence-01",
    topicSlug: "t24",
    clusterId: "data",
    title: "Order of work on a sharing morning",
    prompt: "Order the synthetic-sample jobs so the file that would leave has been judged.",
    items: [
      { id: "purpose", text: "Name the purpose, classify identifying fields, and keep the history extract in the zone that may hold them." },
      { id: "labels", text: "Relabel under the guideline in force when the sample or the fidelity card uses labels or label margins." },
      { id: "invent", text: "Invent the rows. Keep history identifiers, planted markers, and real narrative sentences out of the sample." },
      { id: "tests", text: "Judge fidelity on the local card, utility on the named task, and privacy as a separate test." },
      { id: "share", text: "Scan the file that would leave, write the datasheet and residual limit, and share only after those gates." },
    ],
    correctOrder: ["purpose", "labels", "invent", "tests", "share"],
    dependencies: [
      ["purpose", "labels"],
      ["labels", "invent"],
      ["invent", "tests"],
      ["tests", "share"],
    ],
    explanation:
      "Purpose decides the card, the withheld fields, and the forbidden uses. Current labels come before a card that compares label margins. Invention comes before the three tests. The scan runs last among the sample jobs, because it reads the file that would leave. A datasheet that cannot name withheld fields is unfinished.",
    nearMiss:
      "Scanning before the sample exists, or sharing before the scan, either inspects the wrong file or releases an unjudged file.",
    teach: {
      do: "Walk purpose, current labels, invention, three tests, scan, and datasheet before any share.",
      refuse: "Refuse a public-cloud synthesis that exports identifying fields, and refuse a live tool scored only on synthetic rows.",
      evidence: "A card with different comparisons, or a scan finding, would change the share decision.",
      weak: "A weak engineer generates, names the file synthetic, and sends it.",
    },
  }),
];

export const cards = t24Cards;

