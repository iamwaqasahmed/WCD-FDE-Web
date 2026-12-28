import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t07-vignette-01",
    topicSlug: "t07",
    clusterId: "engineering",
    title: "Tuwair dashboard wait",
    prompt: "The Tuwair operations board prints a median wait. How should that figure be treated on the morning the extracts arrive?",
    explanation:
      "The 6.4 hours is a display. The mart is the table the chart reads. The operational register holds the candidate facts. The figure stays a claim until a query names the system, the clock, the population, and the statistic, and recomputes it. Chart clock and operational clock can both be true of their definitions and still disagree.",
    nearMiss:
      "Recomputing only the chart clock shows that 6.4 matches the mart. If the board's words describe first line ashore, that match still leaves the operational clock unmeasured.",
    teach: {
      do: "Name the display, the mart, and the system of record. Recompute the named statistic on a named clock, and keep open cases beside a median of completed waits.",
      refuse: "Refuse to copy a chart median into a measured cell, and refuse a join that multiplies assignment rows and then counts them as calls.",
      evidence:
        "A written decision that typing time is the official start, or a berth-office close of double-open assignments, would change the figure you defend.",
      weak: "A weak engineer pastes 6.4 hours into the measured cell and never opens the register.",
    },
    packet: {
      setting:
        "Tuwair Port Authority, a fictional port. The operations board prints a waiting-time dashboard for vessel calls.",
      facts: [
        "The board prints: median arrival-to-berth wait 6.4 hours, source Port Wait Dashboard, refreshed 06:00. The footnote names recorded_arrival as the start.",
        "The mart wait_mart is rebuilt nightly and is the table the dashboard reads. Candidate systems of record are tos_vessel_call and berth_assignment.",
        "On ten sampled calls, recorded_arrival matches typing time and first_line_ashore matches the berth log.",
        "A junior query joined calls to every assignment row and averaged wait_hours, producing more joined rows than calls.",
      ],
      ask: "How should the 6.4 hour figure be treated, and what must be named before any wait is defended?",
    },
    choices: [
      {
        id: "a",
        text: "Copy 6.4 hours into the measured cell, because the dashboard refreshed this morning and the footnote already names a column.",
      },
      {
        id: "b",
        text: "Average wait_hours on the assignment-history join, because more rows give a more complete picture of each call.",
      },
      {
        id: "c",
        text: "Ask a language model to restate the dashboard median, and treat the fluent sentence as the recomputed fact.",
      },
      {
        id: "d",
        text: "Keep 6.4 hours as a claim, name display, mart, and system of record, and recompute the wait on a named clock and population.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A refresh time is a fact about the display. The printed wait remains a claim until the system of record is queried on a named clock.",
      b: "Fan-out changes the grain. Assignment rows counted as calls inflate the population and weight calls that changed berth more heavily.",
      c: "A model restatement cannot see grain, current-row rule, or a double load unless those rules are already in the query.",
    },
  }),
  gateCard({
    cardId: "t07-gate-01",
    topicSlug: "t07",
    clusterId: "engineering",
    title: "Reload that inserts again",
    prompt: "The overnight load failed halfway and the operator wants to rerun it. Decide whether this reload may proceed as written.",
    explanation:
      "A blind insert doubles the population and moves the median. An honest reload uses a stable load identity, stages the file, upserts on the business key, and writes a receipt. Until that design exists, the insert rerun is refused.",
    nearMiss:
      "Pausing to recount after a doubled insert still leaves two rows per call. The repair is the load design, not a later DISTINCT.",
    teach: {
      do: "Give the load a stable identity, upsert on the business key, and record a receipt that a second run wrote zero new business rows.",
      refuse: "Refuse a second insert of the same extract, and refuse a reload whose identity includes the clock of the run.",
      evidence:
        "A receipt showing 0 inserted and 0 updated on replay of the same identity would allow the rerun. A later correction file is a new identity under a written correction rule.",
      weak: "A weak engineer reruns the insert, sees the median move, and treats the new median as a change in the operation.",
    },
    situation:
      "Tuwair's first load inserted tos_vessel_call from last night's CSV. The job died after a partial write. The operator proposes to run the same insert again so the morning dashboard can refresh. No load identity, unique business key, or receipt is in place. A previous rehearsal of that insert doubled the call table.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A second insert of the same calls doubles the population and makes the median indefensible.",
      pause: "Waiting for the dashboard refresh does not repair an insert that is unsafe to repeat.",
      refuse: "The insert rerun stays refused until a stable identity, an upsert, and a receipt exist.",
    },
  }),
  huntCard({
    cardId: "t07-hunt-01",
    topicSlug: "t07",
    clusterId: "engineering",
    title: "A wait query at the wrong grain",
    prompt: "This query is offered as the call-level wait. Which weakness does the query actually contain?",
    explanation:
      "Grain is what one row means. Joining calls to assignment history produces one row per assignment. Counting or averaging those rows as calls inflates the population. Current-row logic belongs before the join when the question is about calls.",
    nearMiss:
      "The missing clock is a real gap. The grain change after the join is the defect that makes the average indefensible even after a clock is named.",
    teach: {
      do: "Declare the grain of every table, count before and after the join, and reduce history to the current row before a call-level aggregate.",
      refuse: "Refuse SELECT DISTINCT as a repair for fan-out, and refuse file order as the current-row rule.",
      evidence:
        "Equal counts of calls before and after the join, plus at most one current assignment per call, would show the grain held.",
      weak: "A weak engineer averages the joined rows and reports the result as the call wait.",
    },
    artifact: {
      kind: "query",
      title: "Tuwair wait query offered as call grain",
      body: "SELECT AVG(wait_hours) AS mean_wait\nFROM tos_vessel_call AS c\nJOIN berth_assignment AS a ON a.call_id = c.call_id;\n\n-- vessel_call holds 411 calls.\n-- berth_assignment holds 508 rows, including history.\n-- The join returns 508 rows. The note labels the average as the call wait.",
    },
    choices: [
      {
        id: "a",
        text: "The join multiplies calls by assignment history, and the average then treats assignment rows as calls.",
      },
      {
        id: "b",
        text: "The query uses AVG, and a port wait may be reported only as a median of completed calls.",
      },
      {
        id: "c",
        text: "The query names call_id, which is a surrogate key and must never appear in a join.",
      },
      {
        id: "d",
        text: "The query reads tos_vessel_call, and a dashboard figure may be recomputed only from wait_mart.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Reduce berth_assignment to the current row with a written partition, order, and tie-break, join at call grain, count before and after, and name the clock and the open cases beside the statistic.",
  }),
  matchCard({
    cardId: "t07-match-01",
    topicSlug: "t07",
    clusterId: "engineering",
    title: "Display, mart, record, and load",
    prompt: "Match each Tuwair object to the job it actually does on the measurement morning.",
    explanation:
      "A dashboard number is a display. A mart is a prepared reporting table. The system of record holds the fact. An idempotent load leaves business tables unchanged on replay. Confusing any two of those objects copies a claim into a measured cell or doubles the population.",
    nearMiss:
      "Calling the mart the system of record is tempting because the chart reads it. When the mart and the operational register disagree, both names stay on the page.",
    teach: {
      do: "Name display, mart, and system of record as three objects, and make the load survive a second run.",
      refuse: "Refuse to treat the chart as the holder of the fact, and refuse a replay that inserts the same calls again.",
      evidence:
        "A later extract showing the mart clock is the business clock, or a receipt showing zero new business rows on replay, would change the morning's write-up.",
      weak: "A weak engineer quotes the dashboard, ignores the mart, and reruns a blind insert.",
    },
    pairs: [
      {
        id: "display",
        left: "Port Wait Dashboard printing 6.4 hours",
        right: "A display whose figure stays a claim until a named query recomputes it",
      },
      {
        id: "mart",
        left: "wait_mart rebuilt at 02:00",
        right: "A reporting table the chart may read, which can still disagree with the operational register",
      },
      {
        id: "record",
        left: "tos_vessel_call and berth_assignment",
        right: "Candidate systems of record an auditor would open if the wait were disputed",
      },
      {
        id: "load",
        left: "Replay of the same file identity",
        right: "A second run that writes zero new business rows and returns the first receipt",
      },
    ],
  }),
];
