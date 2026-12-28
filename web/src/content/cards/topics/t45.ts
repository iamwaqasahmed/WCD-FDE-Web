import { huntCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";
import type { CardFile } from "../types";

export const cards: CardFile[] = [
  vignetteCard({
    cardId: "t45-vignette-01",
    topicSlug: "t45",
    clusterId: "quality",
    title: "Naseem average and the rural slice",
    prompt: "The Naseem municipal permit desk scored a first evaluation. The sponsor wants one accuracy number for steering. What is the ship decision?",
    packet: {
      setting: "Invented parallel case: Naseem municipal permit desk. Not a real client.",
      facts: [
        "The golden set holds public questions, staff questions, Arabic and English questions, a superseded circular, a question the corpus cannot answer, and a letter that asks the desk to ignore policy.",
        "The rival is keyword search plus a clerk.",
        "The first run looks strong on the average. Urban English questions cleared citation.",
        "The rural Arabic slice failed citations: the in-force circular was not retrieved, and the reply cited a public leaflet.",
        "A public asker on the staff slice received a staff table title.",
        "A judge that scored helpfulness preferred longer replies. Humans labeled a sample. Agreement on citation correctness was too weak.",
      ],
      ask: "What should the FDE report, and what ships?",
    },
    choices: [
      {
        id: "a",
        text: "Ship on the average. The fluent urban replies show that the assistant works.",
      },
      {
        id: "b",
        text: "Hold the blended ship. Name the rural retrieval miss and the staff filter miss. Keep the rival. Leave any urban-English scope to steering in public.",
      },
      {
        id: "c",
        text: "Use the helpfulness judge as the ship score, because humans cannot read every reply.",
      },
    ],
    correctChoiceId: "b",
    distractorNotes: {
      a: "A fluent sentence is not the score. The average hid a rural citation miss and a staff leak. Those are different repairs.",
      c: "An uncalibrated judge is not evidence. This judge preferred longer replies, and agreement on citation was too weak for the harm.",
    },
    explanation:
      "A fluent sentence is not the score. The grade is the expected outcome on a named set: citation, refusal, wait, and store. The average hid two named failures. The rival still beat the assistant on rural citation. A blended ship is refused. Steering may accept a scoped urban-English path in public, with rural Arabic questions handed to a clerk.",
    nearMiss:
      "Reporting the average and adding a caveat still sells a blended ship. The failed slices carry the harm and must stay named.",
    teach: {
      do: "Freeze the golden set, name slices before scoring, grade outcomes, keep the rival, and write the named failure the next change must beat.",
      refuse: "A single accuracy number, a judge with no calibration, a phrase grep, and a ship claim from one friendly trial.",
      evidence: "A new slice that fails, a judge whose agreement with humans is too weak, or a rival the heavier path still cannot beat.",
      weak: "\"The model scored well.\" No slice. No failure names. A demo of three friendly questions.",
    },
  }),
  huntCard({
    cardId: "t45-hunt-01",
    topicSlug: "t45",
    clusterId: "quality",
    title: "Fluent sentence treated as the score",
    prompt: "Read the Naseem evaluation note. Which weakness makes the score unusable?",
    artifact: {
      kind: "note",
      title: "Naseem permit assistant, first score",
      body: "We asked the assistant three urban questions from the prompt workshop. Each reply sounded complete and cited a circular in fluent English. Accuracy: high. The staff refusal cases were skipped because they felt hostile. The Arabic questions were folded into the same average. The judge model marked the replies helpful. We did not compare the judge with human labels. The rival clerk was not scored. One trial of each question was entered as the result. Cost and latency were omitted because the demo felt fast.",
    },
    choices: [
      {
        id: "a",
        text: "The note grades fluent sentences on a tuned-on handful, skips slices and the rival, and treats an uncalibrated judge and one trial as the score.",
      },
      {
        id: "b",
        text: "The note should have required every reply to match a golden paragraph word for word.",
      },
      {
        id: "c",
        text: "The note is weak because it used English questions. English should be dropped from a bilingual desk.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Freeze a held-out golden set with expected outcomes, not expected sentences. Score Arabic and English as separate slices. Include staff refusal and the unanswerable question. Calibrate any judge against human labels. Score the rival on the same set. Repeat trials when the path varies. Report cost and latency beside quality.",
    explanation:
      "A fluent sentence is not the score. Expected outcomes are the grade: the in-force clause, the refused staff table, the handoff, or the \"not in the corpus\" reply. A set the prompt was tuned on measures memory of the workshop. One trial is a trial. An uncalibrated judge is not a ship score.",
    nearMiss:
      "Demanding an exact golden sentence is another weak grade. A correct paraphrase can fail that test, and a wrong store can still match the paragraph.",
    teach: {
      do: "Grade expected outcomes and system state. Hold out a slice the build never tuned on. Name failure types before scoring.",
      refuse: "Phrase grading, a development set sold as held-out proof, and a workshop vote in place of a rerunnable score.",
      evidence: "A held-out slice that fails, or a judge that disagrees with humans on the harm that matters.",
      weak: "Three friendly questions, a helpfulness judge, and a fluent paragraph entered as the result.",
    },
  }),
  sequenceCard({
    cardId: "t45-sequence-01",
    topicSlug: "t45",
    clusterId: "quality",
    title: "Order of a first evaluation",
    prompt: "Put the Naseem evaluation steps in the order that keeps the score honest.",
    items: [
      { id: "freeze", text: "Freeze the golden set, the slices, the failure names, and the rival before the demo." },
      { id: "score-rival", text: "Score the rival on that same set." },
      { id: "score-path", text: "Score the path on the same set, with trials, slices, cost, and latency." },
      { id: "name-fail", text: "Name failures from traces, and write the next change the same set must remeasure." },
    ],
    correctOrder: ["freeze", "score-rival", "score-path", "name-fail"],
    dependencies: [
      ["freeze", "score-rival"],
      ["score-rival", "score-path"],
      ["score-path", "name-fail"],
    ],
    explanation:
      "The set, the slices, and the rival are named before anyone looks at a pretty transcript. The rival is scored on the same set. The path is scored next. Failures are named from traces after the outcomes are in. A second run waits until one change is real.",
    nearMiss:
      "Scoring the path first, then choosing the metric that flatters it, is the near miss. Pre-registration keeps the ship rule from moving after the scores.",
    teach: {
      do: "Design the evaluation before the demo. Keep development cases apart from the held-out set. Leave a pack the client can rerun.",
      refuse: "A demo of friendly questions entered as the score, and a metric chosen after the run.",
      evidence: "A held-out item that was inspected and then used to tune the path. That item is burned.",
      weak: "A slide score with no set version, no corpus snapshot, and no rival.",
    },
  }),
  recallCard({
    cardId: "t45-recall-01",
    topicSlug: "t45",
    clusterId: "quality",
    title: "Fluent sentence is not the score",
    prompt: "Why is a fluent sentence not the score on an LLM, RAG, or agent path?",
    answer:
      "The same prompt can produce different sentences, and a confident sentence can sit on a missed span, a skipped wait, or a store that never changed. The score is a rerunnable outcome on a named set: the fact, the citation, the refused act, the wait, and the trajectory. Slices, named failures, a calibrated judge if one is used, cost, latency, and the rival belong beside that outcome. One trial is a trial.",
    explanation:
      "Evaluation proves the system works and names how it fails. Retrieval miss and generation ignore are different failures. A correct refusal is a pass. A clinic path scores access jobs and handoff. A clinician assigns urgency. The assistant does not triage.",
    nearMiss:
      "Treating a polite transcript as a pass is the near miss. The store, the citation, and the wait still have to match the expected outcome.",
    teach: {
      do: "Write expected outcomes, not expected sentences. Grade trajectories and stores. Report slices.",
      refuse: "A cheerful phrase grep, and an average that hides a language, role, or privacy slice.",
      evidence: "A journey whose sentence passed while the store, the citation, or the wait failed.",
      weak: "A demo transcript labelled as the score, and a thin slice given a precise percentage.",
    },
    difficulty: "intro",
  }),
];
