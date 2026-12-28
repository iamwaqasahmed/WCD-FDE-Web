import { gateCard, huntCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "p03-vignette-01",
    topicSlug: "p03",
    clusterId: "prep",
    title: "Four hundred open files",
    prompt: "A leader asks how many applicants are waiting. What decision should you make about the sheet total?",
    explanation:
      "A spreadsheet total is a claim until the grain, the clock, the filter, and the duplicate rule are named. One row is not always a person. If the question is how many applicants are waiting, counting applications answers a different question. Distinct applicants are a second count. The sheet total stays a claim until a query reruns the question.",
    nearMiss:
      "Thanking the sender and copying 400 into the applicant cell still answers the wrong grain. Naming the missing clock without rerunning still leaves the total as a claim.",
    teach: {
      do: "Name the grain, name the clock, count duplicates, and rerun applications and distinct applicants as two questions.",
      refuse: "Refuse to count rows as people, and refuse a pasted total as a measurement.",
      evidence: "A query printout with a distinct count, a clock column, and a duplicate list would change the reading.",
      weak: "A weak reader pastes the sheet total into the slide and calls it the baseline.",
    },
    difficulty: "core",
    packet: {
      setting: "An invented permit office. Parallel case for grain and clock. The sheet is what a person can see.",
      facts: [
        "A leader's sheet says 400 open files. The speaker and the date are known. The sheet does not say whether one row is an application or an applicant.",
        "The table behind the sheet has 400 rows and 310 distinct applicants. Twelve application identifiers appear twice, once from a morning export and once from an afternoon correction.",
        "Open on the sheet meant no certificate date. Some rows were waiting on inspection. Some were waiting on the applicant. The export time is unnamed on the sheet.",
        "The leader wants the 400 copied into the measurement cell today.",
      ],
      ask: "How should the waiting-applicant question be answered?",
    },
    choices: [
      {
        id: "a",
        text: "Keep 400 as a claim, name grain and clock, apply the duplicate rule, and rerun application count and distinct-applicant count as two questions.",
      },
      {
        id: "b",
        text: "Copy 400 into the measurement cell, because the sheet is official and the leader asked for a number today.",
      },
      {
        id: "c",
        text: "Report 310 applicants from memory of a similar office, without holding this table.",
      },
      {
        id: "d",
        text: "Join applications to inspections, count the joined rows, and call that count the waiting applicants.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A sheet total is a claim. The leader's ask does not name the grain.",
      c: "A figure you cannot point at in a held table remains a claim. Invent no count the file does not hold.",
      d: "A join can multiply rows. Counting after that join answers inspections, not applicants.",
    },
  }),
  gateCard({
    cardId: "p03-gate-01",
    topicSlug: "p03",
    clusterId: "prep",
    title: "Paste the sheet total as the baseline",
    prompt: "The only file granted today is the sheet. Choose go, pause, or refuse for using 400 as the measured baseline.",
    explanation:
      "When the sheet is the only file granted, name the missing clock, name the missing grain, and ask for the table. Do not invent a query against a table you do not hold. The grain and clock note can still be written: what the sheet appears to count, and what is missing. A second sheet that repeats the first total leaves the claim as a claim.",
    nearMiss:
      "Pausing only until a second copy of the same sheet arrives still treats a repeated claim as a measurement.",
    teach: {
      do: "Write the grain and clock note, mark 400 as a claim, and request the table.",
      refuse: "Refuse a total with no clock, and refuse a pasted total as a baseline.",
      evidence: "A held table, a named clock column, and a query that prints the same question would let a counted fact replace the claim.",
      weak: "A weak reader treats a leader's sheet as the system of record.",
    },
    difficulty: "intro",
    situation:
      "Measurement morning. The only granted file is a permit-office sheet that prints 400 open files. The filter is hidden. The clock is unnamed. The grain is unnamed. The leader asks you to enter 400 as the baseline so the approach memo can start. The table has not been granted.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Going would paste a claim into a measured cell and start an approach from an unnamed question.",
      pause:
        "A pause that still writes 400 as the baseline, hoping the table will confirm it later, leaves the claim in the measured cell.",
      refuse: "Refuse the pasted baseline. Name what is missing. Ask for the table. Keep 400 visible as a claim.",
    },
  }),
  huntCard({
    cardId: "p03-hunt-01",
    topicSlug: "p03",
    clusterId: "prep",
    title: "The join-then-count note",
    prompt: "Read the measurement note. Which weakness is the grain failure?",
    explanation:
      "If one application joins to many inspections, counting rows after the join counts inspection-rows. If the question was how many applications, the grain broke. Count distinct application identifiers, or aggregate before the join. The sentence beside the query says what was counted, on which clock, and which duplicate rule applied.",
    nearMiss:
      "A missing YAML export is irrelevant here. The first failure is a join that silently multiplies rows, then a count treated as applications.",
    teach: {
      do: "Name the grain, check the join for fan-out, and write the sentence that says what the query counted.",
      refuse: "Refuse a join-then-count when the question is about applications, and refuse a query with no grain sentence.",
      evidence: "A distinct application count, or an aggregate before the join, would repair the figure.",
      weak: "A weak reader joins, counts, and pastes the larger number because it looks more complete.",
    },
    difficulty: "stretch",
    artifact: {
      kind: "query",
      title: "Open applications count, draft",
      body: "Joined applications to inspections on application_id. Then counted every row of the join and wrote 1,140 open applications. The sheet had said 400. The note says the query is therefore more complete. No distinct application count was printed. No clock was named. Duplicate application identifiers from the morning and afternoon exports were left in place. The question on the request was how many applications are open.",
    },
    choices: [
      {
        id: "a",
        text: "The query should have used a spreadsheet pivot, because leaders trust sheets more than tables.",
      },
      {
        id: "b",
        text: "The note is weak mainly because it does not yet train a language model on the inspection comments.",
      },
      {
        id: "c",
        text: "The join multiplied rows, the count answered inspection-rows, duplicates remained, and the note never named grain or clock for the application question.",
      },
      {
        id: "d",
        text: "The larger number should be kept, because a bigger count is a safer baseline.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Filter open applications on a named clock, apply the duplicate rule, count applications, count distinct applicants as a second question, and write the grain sentence beside the query. Join to inspections only when the question is about inspections.",
  }),
  sequenceCard({
    cardId: "p03-sequence-01",
    topicSlug: "p03",
    clusterId: "prep",
    title: "From sheet claim to rerunnable question",
    prompt: "Place these moves in order when a sheet total arrives as the numbers.",
    explanation:
      "Name the grain. Name the clock and the filter. Count duplicates. Rerun the question as a query. Mark the sheet total as a claim until then. A query without a sentence that says what it counts is unfinished.",
    nearMiss:
      "Rerunning a query before the grain is named can print a precise answer to the wrong question. Counting duplicates after the total is pasted leaves the claim in the measured cell.",
    teach: {
      do: "Name grain, clock, and filter, count duplicates, then rerun, and keep the sheet total marked as a claim until the query prints.",
      refuse: "Refuse a total with no clock, and refuse counting rows as people when the grain is applications.",
      evidence: "A distinct count, a clock column, a duplicate list, and a query printout change the claim into a counted fact.",
      weak: "A weak reader copies the total first and names the grain afterwards to match the slide.",
    },
    difficulty: "core",
    items: [
      { id: "grain", text: "Name the grain: write what one row stands for, and write the question the leader actually asked." },
      { id: "clock", text: "Name the clock, the filter, and the as-of moment. Keep a total with no date marked unfinished." },
      { id: "dupes", text: "Count duplicates and write the rule that decides when two rows are the same event." },
      { id: "query", text: "Rerun the question as a query, print the denominator, and keep the sheet total marked as a claim until that printout exists." },
    ],
    correctOrder: ["grain", "clock", "dupes", "query"],
    dependencies: [
      ["grain", "clock"],
      ["clock", "dupes"],
      ["dupes", "query"],
    ],
  }),
];
