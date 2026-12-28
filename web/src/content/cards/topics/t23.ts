import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t23Cards: CardFile[] = [
  vignetteCard({
    cardId: "t23-vignette-01",
    topicSlug: "t23",
    clusterId: "data",
    title: "Marrowfield labels follow today's circular",
    prompt: "Which labeling decision should the engineer take before any routing model is trained?",
    packet: {
      setting:
        "Marrowfield Mutual is an invented regulated insurer. Claims intake holds two issued circulars. Today is 27 January 2026.",
      facts: [
        "MF-LABEL-2025 allowed a clerk to copy source type from the folder name. A claimant photograph of a repair estimate was source type estimate when the folder was named estimate.",
        "MF-LABEL-2026, issued 12 January 2026 for this desk, requires the writer to read the item. A claimant photograph of a repair estimate is source type photograph.",
        "Last year's clerk file holds 1,840 packet rows, folder-derived source types, and no guideline version stamp.",
        "A data scientist reports that two senior adjusters already agree on last year's file. A vendor offers to train on that labeled history.",
        "A draft MF-LABEL-2026b sits in a comments folder.",
      ],
      ask: "The claims director wants a routing model by Friday and asks whether the existing clerk file is enough.",
    },
    choices: [
      {
        id: "a",
        text: "Name MF-LABEL-2026 as the guideline in force, keep the 2025 file as past practice, relabel under today's source-type rule, stamp every new write, and keep training closed until those labels exist.",
      },
      {
        id: "b",
        text: "Train on the 2025 clerk file, because two senior adjusters already agree and the vendor can start this week.",
      },
      {
        id: "c",
        text: "Apply the draft MF-LABEL-2026b, because a later draft is closer to current practice than an issued circular from January.",
      },
      {
        id: "d",
        text: "Average the 2025 clerk labels with a model proposal, and treat the average as the adjudicated source type.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "High agreement under a superseded rule is a consistent application of past practice. Labels follow the rule in force today.",
      c: "A draft is a proposal. Status, dates, and site put MF-LABEL-2026 in force. The comments-folder draft stays unused.",
      d: "A label is a named value from a closed set. Clerk, model, and adjudicated writes stay three objects. An average is not an adjudicated label.",
    },
    explanation:
      "In force means status, dates, and site make the document the rule today. MF-LABEL-2026 separated photograph from estimate. Last year's folder-name rule collapsed those types. A model trained on the 2025 file would learn yesterday's kinds. An evaluation scored against those labels would punish a system that follows today's rule.",
    nearMiss:
      "Keeping the clerk file as a disagreement map is useful. Treating that file as today's training labels skips the guideline in force.",
    teach: {
      do: "Name the guideline in force, stamp the version on every new write, relabel source type under today's choosing rule, and keep clerk, model, and adjudicated writes apart.",
      refuse: "Refuse a training set, an evaluation set, or a quality claim that rests on a superseded rule or a draft.",
      evidence: "A document-owner confirmation that the older guideline is still in force for this site would change the relabel decision.",
      weak: "A weak engineer treats a clerk file as finished because people wrote it, then trains on yesterday's source types.",
    },
  }),
  gateCard({
    cardId: "t23-gate-01",
    topicSlug: "t23",
    clusterId: "data",
    title: "Train on last year's clerk file",
    prompt: "May the routing model train on the 2025 clerk file this week?",
    situation:
      "Marrowfield's vendor offers to train a routing model on the 1,840-row clerk file from 2025. The file carries folder-derived source types and no guideline version stamp. MF-LABEL-2026 is in force and separates photograph from estimate. Two adjusters agreed with each other on last year's file. The Friday date is on the director's slide. No current-guideline labels exist yet for the training sample.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Training on the 2025 file would teach the superseded source-type rule. Friday does not move the guideline. Agreement on that file is reliability under past practice.",
      pause: "A pause would fit if the document owner had not yet confirmed which circular is in force. Status, dates, and site already put MF-LABEL-2026 in force.",
      refuse: "Refuse the training request. Relabel under MF-LABEL-2026, stamp the version, and keep the 2025 file as past practice.",
    },
    explanation:
      "A label is a claim that a named rule was applied to a named item. The 2025 file cannot show that today's rule was applied. Training waits until the sample carries current-guideline labels. The vendor offer is a request. The Friday date remains a claim until the relabel and the adjudication queue have a booked path.",
    nearMiss:
      "Pausing to compute kappa on the 2025 file measures reliability under the old rule. It does not make that file today's labels.",
    teach: {
      do: "Hold training until current-guideline labels exist, with version stamps and writer types.",
      refuse: "Refuse a vendor train-on-history offer that skips the guideline in force.",
      evidence: "A stored version field proving the clerk file was already labeled under MF-LABEL-2026 would reopen the training request.",
      weak: "A weak engineer ships Friday on yesterday's labels because the file looks complete.",
    },
  }),
  huntCard({
    cardId: "t23-hunt-01",
    topicSlug: "t23",
    clusterId: "data",
    title: "An agreement sentence with no guideline",
    prompt: "Which defect makes this agreement report a weak quality claim for today's labels?",
    artifact: {
      kind: "note",
      title: "Marrowfield source-type agreement, first draft",
      body: "Two senior adjusters agree at 0.90 on last year's clerk file. The file is ready for training. Kappa was not computed because raw agreement is already high. Prevalence was omitted because invoices dominate every month. Guideline version: the labeling circular. Writer type: clerk. Photograph and estimate remain one folder habit on this file.",
    },
    choices: [
      {
        id: "a",
        text: "The report used two raters, which is always too few for a source-type task.",
      },
      {
        id: "b",
        text: "The report mentions invoices, which should never be a source type on a claims desk.",
      },
      {
        id: "c",
        text: "The report treats raw agreement on a superseded file as readiness, omits kappa and prevalence, and never names MF-LABEL-2026 as the rule in force.",
      },
      {
        id: "d",
        text: "The report names writer type clerk, which is forbidden once a model exists.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Name MF-LABEL-2026, double-label a slice under that guideline, and report raw agreement, Cohen's kappa, and prevalence together. Inspect the rare source types the current rule separated. Keep last year's 0.90 as a reliability claim about past practice. Training still waits on current-guideline labels.",
    explanation:
      "Agreement is measured after the guideline is named. Raw agreement can look high while kappa looks low when one label dominates. Two clerks can agree and still follow a superseded guideline. Validity asks whether the label means what the current guideline says it means. A universal readiness slogan is refused. The report names version, rater count, label set, prevalence, and disagreement examples.",
    nearMiss:
      "Asking for more raters can help a later study. This draft's failure is the unnamed guideline and the missing chance-corrected figure beside prevalence.",
    teach: {
      do: "Name the guideline in force, then measure agreement, then report raw agreement, the named coefficient, and prevalence together.",
      refuse: "Refuse raw agreement alone, a kappa figure without version and prevalence, and a readiness slogan in place of a reported slice.",
      evidence: "A double-labeled slice under MF-LABEL-2026 whose remaining disagreements cluster on a hard case would send those rows to adjudication.",
      weak: "A weak engineer quotes 0.90 agreement and starts training.",
    },
  }),
  recallCard({
    cardId: "t23-recall-01",
    topicSlug: "t23",
    clusterId: "data",
    title: "Three writer types",
    prompt:
      "Why are a clerk label, a model label, and an adjudicated label three objects, and what work is adjudication?",
    answer:
      "A clerk label is a write produced under whatever rule the clerk was following, and it may be past practice. A model label is a proposal from a system. An adjudicated label is a write by a person with authority. Adjudication is a person labeling a row. The sprint books time for it. The disagreeing writes stay on the record. A fluent model guess remains a proposal even when it matches a clerk.",
    explanation:
      "Collapsing the three writes hides disagreement and hides authority. A model may propose. A clerk file records past practice. A person adjudicates when writers disagree, or when the guideline says a person labels the row. The engineer can prepare the disagreement packet. Meaning ownership stays with the named adjudicator unless a written delegation says otherwise.",
    nearMiss:
      "Calling a model label adjudicated because a clerk later glanced at it removes the write, the owner, and the date from the record.",
    teach: {
      do: "Store clerk, model, and adjudicated writes as three objects, and book adjudication as a named person's write.",
      refuse: "Refuse a model guess stored as an adjudicated label, and refuse an average of disagreeing labels.",
      evidence: "A written delegation that names the engineer as adjudicator for a stated slice and version would change who may write the adjudicated label.",
      weak: "A weak engineer keeps only the final column and loses the cases the next guideline revision needs.",
    },
  }),
];

export const cards = t23Cards;

