import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t26Cards: CardFile[] = [
  vignetteCard({
    cardId: "t26-vignette-01",
    topicSlug: "t26",
    clusterId: "approach",
    title: "On-hand count at Qasr Industrial",
    prompt: "Which family is the smallest method that can work for this ask?",
    packet: {
      setting:
        "Qasr Industrial is an invented two-site manufacturer. Qasr North and Qasr South run maintenance desks and a shared spare-parts catalog.",
      facts: [
        "Technicians ask for the on-hand count of a named catalog item.",
        "Catalog item GS-441 shows 17 units on hand at Qasr North in the catalog extract.",
        "The maintenance director asked for an AI stores copilot that answers every technician.",
        "A language-model path would estimate stock from memory or from a stuffed prompt.",
        "The current rival is the clerk lookup against the spare-parts catalog.",
      ],
      ask: "A junior engineer proposes a language model as the first tool for the on-hand question.",
    },
    choices: [
      {
        id: "a",
        text: "Use a query against the spare-parts catalog. The fact already sits in a named table. The reply matches the query result.",
      },
      {
        id: "b",
        text: "Use a language model, because technicians ask in ordinary language and a copilot was the director's product sentence.",
      },
      {
        id: "c",
        text: "Train a classical model to predict on-hand quantity from technician notes, because labeled history exists.",
      },
      {
        id: "d",
        text: "Retrieve last month's catalog circular and cite it, because stock is a published fact that can change.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A product sentence is a claim about a proposed hire. The job underneath is a count in a table. A query answers it.",
      c: "A table score estimates a historical label. On-hand quantity is a stored fact. Prediction is the wrong family.",
      d: "A circular can hold a policy. Live on-hand sits in the catalog. Retrieval is the wrong first family for a table count.",
    },
    explanation:
      "The smallest method that can work is the cheapest family that can clear a measured gate. A table fact starts with a query, a rule, or a workflow. The on-hand count is a read. A query is the family. A language model remains a later candidate only if leftover phrasing remains after the query has returned the count.",
    nearMiss:
      "Retrieval looks careful because stock changes. The catalog table already holds the current count. The reopener is a catalog that cannot return site-level on-hand.",
    teach: {
      do: "Name the decision, the owner, the fact location, and the harm, then choose the cheapest family that can clear the gate.",
      refuse: "Refuse a language model for a table count the catalog can already return.",
      evidence: "A catalog that cannot return site-level on-hand would reopen the family.",
      weak: "A weak engineer starts from the copilot sentence and assigns a model to a query.",
    },
  }),
  gateCard({
    cardId: "t26-gate-01",
    topicSlug: "t26",
    clusterId: "approach",
    title: "A classifier for a published minimum",
    prompt: "Should Qasr train a classifier to decide when to raise a purchase?",
    situation:
      "The written stores policy in force says to raise a purchase when on-hand is below the published minimum. For GS-441 the minimum is 12. On-hand at Qasr North is 17, so the purchase stays unraised. A data scientist proposes a classifier trained to rediscover the published threshold from historical purchase rows. The current rival is the human application of the same rule.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A written condition already specifies the decision. A classifier that rediscovers a published minimum is a heavier family on a job a rule already holds.",
      pause: "A pause would fit if the policy were a draft or if the minimum were unpublished. The policy in force already names the inputs, the threshold, and the action.",
      refuse: "Refuse the classifier. Write family rule. System of record: the stores policy in force. Reopener: a policy revision.",
    },
    explanation:
      "Prefer a rule when a written condition already specifies the decision. Name the inputs, the threshold or closed list, and the action. A query or a rule comes before a model when the ask is already answerable. The rival is the current human application of the same rule.",
    nearMiss:
      "Scoring historical purchases can help a later audit. It does not make a classifier the family for a published minimum.",
    teach: {
      do: "Apply the written rule, name the policy in force, and keep the current human application as the rival.",
      refuse: "Refuse a classifier, a language model, or an adapter trained to rediscover a published threshold.",
      evidence: "A policy revision that replaces the minimum with a judgment the written rule no longer specifies would reopen the family.",
      weak: "A weak engineer fits a model because purchase history exists as a table.",
    },
  }),
  huntCard({
    cardId: "t26-hunt-01",
    topicSlug: "t26",
    clusterId: "approach",
    title: "A memo that assigned a model to every job",
    prompt: "Which family error is the load-bearing defect in this approach memo?",
    artifact: {
      kind: "plan",
      title: "Qasr stores copilot, first memo",
      body: "Job 1 on-hand count: language model. Job 2 purchase trigger: language model. Job 3 part issue path: agent loop. Job 4 monthly gasket plan: language model asked to predict busy months. Job 5 isolation steps in last month's circular: fine-tune. Job 6 work-order status: prompt from memory. Job 7 machine restart after a stop: language model ranks machines as safe. Metric designed after the model names. Rival: none. Reason cell: the director asked for AI.",
    },
    choices: [
      {
        id: "a",
        text: "The memo listed seven jobs, which is too many for one morning and should have been cut to one model.",
      },
      {
        id: "b",
        text: "The memo named the spare-parts catalog, which is a warehouse and cannot be a system of record.",
      },
      {
        id: "c",
        text: "The memo skipped cheaper families, left blocked work unmarked, stored a changing circular in weights, answered live status from memory, and wrote no rival.",
      },
      {
        id: "d",
        text: "The memo mentioned a safety officer, which is a staffing note and has no place on an approach memo.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Unpack the product sentence into jobs. On-hand is a query. Purchase is a rule. Issue is a workflow. Monthly volume is a seasonal forecast. Isolation steps are retrieval and citation. Status is a tool call. Restart stays blocked with the named safety officer. Design the metric before the family. Name the rival. Write the refused heavier family and the reopener.",
    explanation:
      "Every problem receiving a language model is the failure this topic exists to stop. A known path becoming an agent, a live status answered from memory, a changing circular stored in weights, and a person-owned decision left unmarked are the same family error in different clothes. Blocked is a complete outcome. A family without a rival is a preference.",
    nearMiss:
      "Cutting the memo to one model makes the family error smaller in appearance and larger in harm. The repair is one family per job.",
    teach: {
      do: "Write one memo row per job: decision, owner, fact location, family, rival, refused heavier family, and reopener.",
      refuse: "Refuse a language model for a query, a rule, a workflow, a forecast, a live record, or a person-owned decision.",
      evidence: "A later file that shows a missing table, a structured isolation list, or a written restart class a query can move would reopen the matching row.",
      weak: "A weak engineer copies the sponsor sentence into every reason cell.",
    },
  }),
  recallCard({
    cardId: "t26-recall-01",
    topicSlug: "t26",
    clusterId: "approach",
    title: "Smallest approach that can work",
    prompt:
      "When the ask is already answerable from a named table or a written condition, which family comes before a model, and what four acts does this topic train?",
    answer:
      "A query comes first when the fact already sits in a named table and the decision is a read. A rule comes first when a written condition already specifies the decision. A language model is a later candidate, after cheaper families have been tried against the same gate. The four acts are: name the decision, the owner, the fact, and the harm; choose the cheapest family that can clear the gate, including blocked when a person owns the decision; refuse a heavier family that has not beaten the baseline or that fails a remaining constraint; and write the evidence that would change the family after a later file arrives.",
    explanation:
      "Where the fact lives chooses the first candidate. A table fact starts with a query, a rule, or a workflow. A future count starts with a seasonal baseline. A named field in text starts with extraction. A changing document starts with retrieval. A live record starts with a tool call. A person-owned decision stays blocked. The smallest method that can work includes a language model only when the remaining job is language.",
    nearMiss:
      "Naming the ten families without the procedure leaves a vocabulary list. The decision is the choice, the refusal, and the reopener.",
    teach: {
      do: "Prefer a query or a rule before a model when the ask is already answerable, and mark blocked work when a person owns the decision.",
      refuse: "Refuse a heavier family that has not beaten the baseline on the same split, or that fails cost, latency, privacy, residency, or ownership.",
      evidence: "A measured leftover failure after the cheaper family has been tried would reopen a language-model candidate.",
      weak: "A weak engineer starts from model names and designs the metric after the model.",
    },
  }),
];

export const cards = t26Cards;

