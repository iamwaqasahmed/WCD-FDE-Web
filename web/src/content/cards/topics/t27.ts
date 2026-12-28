import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const t27Cards: CardFile[] = [
  vignetteCard({
    cardId: "t27-vignette-01",
    topicSlug: "t27",
    clusterId: "approach",
    title: "Rimal's leaking row split",
    prompt: "Which score should enter the table-score note?",
    packet: {
      setting:
        "Rimal Mutual is an invented regulated insurer. The leftover job is an estimate, at intake, of which claims are likely to be returned for a missing required paper.",
      facts: [
        "The honest split holds out policies: every claim of a held-out policy stays on one side. Scoring uses later intakes of held-out policies.",
        "The missing-paper heuristic on that honest split scores accuracy 0.75 and return-recall 0.67.",
        "The same heuristic on a row split prints accuracy 0.86.",
        "Dummy majority accuracy is 0.70, with return-recall 0.00.",
        "A first draft of a tree that read return_reason_code printed accuracy 0.97. That column is filled after the return.",
      ],
      ask: "A data scientist wants the memo to use 0.86 because it is the stronger printed accuracy.",
    },
    choices: [
      {
        id: "a",
        text: "Use 0.86, because a higher accuracy is the professional score and the row split used more rows.",
      },
      {
        id: "b",
        text: "Use dummy accuracy 0.70 as the shipped score, because majority-class accuracy already looks calm.",
      },
      {
        id: "c",
        text: "Ask a language model to read the packet and invent a return chance, because the columns have already produced disagreeing scores.",
      },
      {
        id: "d",
        text: "Use the honest policy-hold-out line. Keep 0.86 in the notes as the leaking comparison. Refuse 0.97, because return_reason_code is absent at intake.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A row split can place the same policy on both sides. The memo uses the group line. A lower honest score beats a higher leaking score.",
      b: "Dummy accuracy 0.70 looks calm and catches no return. Recall of the harm class belongs beside accuracy.",
      c: "The leftover job is a table score from columns that exist at intake. A language model asked to invent a score from prose is the wrong family.",
    },
    explanation:
      "Hold out the unit the desk will see. If the same identity can appear on several rows, a row split measures recognition of known identities. Post-outcome columns stay unread. Dummy majority and the one-feature heuristic print on the same honest split. The leaking line stays in the notes as a warning.",
    nearMiss:
      "Preferring the heuristic over a later tree can be right if the tree fails to beat the rival. Preferring the row-split 0.86 is the leak.",
    teach: {
      do: "Write the label rule, the prediction moment, the group split, the leakage checklist, and the rival lines on the honest split.",
      refuse: "Refuse a leaking split, a post-outcome column, dummy accuracy as a miss detector, and a language model on a labeled-column job.",
      evidence: "A later file that shows the same policy on both sides of the split would send the score back to the notes.",
      weak: "A weak engineer reports the highest printed accuracy and ships it.",
    },
  }),
  gateCard({
    cardId: "t27-gate-01",
    topicSlug: "t27",
    clusterId: "approach",
    title: "A post-outcome column in the feature list",
    prompt: "May the intake score read return_reason_code?",
    situation:
      "Rimal's prediction moment is the moment the intake packet is first saved, before intake review. return_reason_code is filled after a return. A first draft of the tree, trained with that column included, printed accuracy 0.97. The intake supervisor wants that tree served on Monday because the number is strong. Legitimate features include product line, channel, broker tier, count of required papers present at first save, and prior returns on the same policy.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "return_reason_code would be absent at prediction time. A 0.97 score that reads a post-outcome column is leakage. Serving it would fail on Monday's packets.",
      pause: "A pause would fit if the fill time of the column were still unknown. The column is filled after the return, which is after the prediction moment.",
      refuse: "Refuse the leaking tree. Leave post-outcome columns unread. Fit on features that exist, in that form, when the desk must decide.",
    },
    explanation:
      "The prediction moment is a clock. Every feature is timed against that clock. A column filled after the outcome is a description of the past, even when it sits in the same extract as the features. Ask of every column whether the value would exist, in this form, when the desk must decide.",
    nearMiss:
      "Keeping the column for error analysis after labels arrive can be useful. Reading it at intake is the leak.",
    teach: {
      do: "Time every feature against the prediction moment, and keep a feature table with source, event time, and availability.",
      refuse: "Refuse settlement amount, return-reason code, final status, and adjuster notes written after review as intake features.",
      evidence: "A portal change that wrote a required-paper flag at first save would add a legitimate feature. A post-outcome code would still stay unread.",
      weak: "A weak engineer includes every column in the extract because the extract is convenient.",
    },
  }),
  huntCard({
    cardId: "t27-hunt-01",
    topicSlug: "t27",
    clusterId: "approach",
    title: "An uncalibrated chance on the clerk screen",
    prompt: "Which defect in this serving note would mislead a clerk who hears a percent?",
    artifact: {
      kind: "note",
      title: "Rimal intake score, clerk screen draft",
      body: "The desk wants to tell a clerk that a packet is about 70 percent likely to bounce, and wants to combine that chance with a rework cost. The uncalibrated tree's 0.70 to 0.80 bin had a mean predicted probability of 0.76 and an observed return rate of 0.51. The screen shows 76 percent. Ranking metrics look strong. The calibrator was fitted on training scores. Fallback: none. Threshold owner: unnamed.",
    },
    choices: [
      {
        id: "a",
        text: "The screen quotes an uncalibrated 0.76 as a 76 percent chance, the calibrator used training scores, and the path has no fallback or threshold owner.",
      },
      {
        id: "b",
        text: "The note mentioned rework cost, which is a finance topic and should have been omitted from a model note.",
      },
      {
        id: "c",
        text: "The note reported ranking metrics, which are forbidden once a probability is requested.",
      },
      {
        id: "d",
        text: "The note used a tree, which is always weaker than a custom network on a claims table.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Draw a reliability picture. Fit Platt scaling on a calibration slice the classifier did not train on. Show the calibrated number if the screen shows a percent. Keep the uncalibrated score for ranking if needed. Name the intake supervisor as threshold owner. Fall back to the missing-paper heuristic when a required feature cannot be fetched.",
    explanation:
      "A rank and a probability are different products. A model can order today's claims and still emit 0.76 on files that bounce about half the time. Calibration is part of the family when the desk will read the number as a chance. The calibrator is fitted on held-out scores. Training scores are too confident. The desk owner sets the threshold. A fallback keeps Monday running when a feature feed fails.",
    nearMiss:
      "Keeping ranking metrics is correct. The failure is quoting an uncalibrated chance and skipping calibration discipline.",
    teach: {
      do: "Separate rank from probability, calibrate on a held-out slice when chances will be quoted, name the threshold owner, and ship a fallback.",
      refuse: "Refuse an uncalibrated number shown as a percent chance, a calibrator fitted on training scores, and a serving path with no fallback.",
      evidence: "A desk that needs only a rank would let calibration wait, with the percent sign left off.",
      weak: "A weak engineer shows the raw score as a probability because the ranking looked strong.",
    },
  }),
  sequenceCard({
    cardId: "t27-sequence-01",
    topicSlug: "t27",
    clusterId: "approach",
    title: "From family test to a Monday path",
    prompt: "Order the table-score work so a later engineer can rerun the score.",
    items: [
      { id: "family", text: "Confirm the family: blocked, query, rule, workflow, forecast, extraction, retrieval, or tool call close the job when they fit." },
      { id: "label", text: "Write the label rule, the prediction moment, and a feature list timed against that moment." },
      { id: "split", text: "Hold out the unit the desk will see, fit preprocessing on training identities only, and run the leakage checklist." },
      { id: "rivals", text: "Print dummy majority and the one-feature heuristic on the same honest split, then fit a simple known model." },
      { id: "serve", text: "Calibrate if chances will be quoted, name the threshold owner, deploy with the same features, a fallback, and a remeasurement clock." },
    ],
    correctOrder: ["family", "label", "split", "rivals", "serve"],
    dependencies: [
      ["family", "label"],
      ["label", "split"],
      ["split", "rivals"],
      ["rivals", "serve"],
    ],
    explanation:
      "A table score opens only after cheaper families and a blocked owner have been checked. The label and the prediction moment come before the split. The leakage checklist comes before any classical score enters a memo. Rivals print before a heavier classifier ships. Serving uses the same features training used.",
    nearMiss:
      "Fitting first and writing the label rule later treats the outcome column as given. Two clerks who mark return by different clocks have produced two labels under one name.",
    teach: {
      do: "Run family test, label rule, timed features, honest split, leakage checklist, rivals, simple model, calibration if needed, and a Monday path.",
      refuse: "Refuse an algorithm name as the first act, a custom network before known methods, and a notebook score with no serving path.",
      evidence: "A written rule that already specifies the action, or a workflow that prevents the harm, would close the table-score family.",
      weak: "A weak engineer starts from an algorithm, reports a leaking accuracy, and leaves no fallback.",
    },
  }),
];

export const cards = t27Cards;

