import { huntCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t06-vignette-01",
    topicSlug: "t06",
    clusterId: "engineering",
    title: "Halden nightly load and live lookup",
    prompt: "Halden Works still has one operator for the nightly file, and clerks now need a live stock figure. Which shape should each job take?",
    explanation:
      "One operator, one file, and one morning keep the catalog load as a script, provided the script becomes operable: typed boundary, reject file, replace-on-rerun, exit codes, and JSONL. A live figure that a clerk must ask for while the job is still needed is a small service, with timeouts, a retry budget, and a named fault.",
    nearMiss:
      "Promoting both jobs to services looks consistent. The nightly file is still a batch one operator reruns, so a service would add a request loop the morning does not need.",
    teach: {
      do: "Keep a batch job as a script while one operator can start it and read the exit code. Promote a live lookup when another person must ask for a fact that lives now.",
      refuse: "Refuse a printed done as proof, an append-on-rerun, and a live lookup that invents a stock figure after a timeout.",
      evidence:
        "Three teams calling the nightly path every hour would reopen promotion. A partner contract that publishes different timeouts would change the lookup numbers, not the shape.",
      weak: "A weak engineer ships the contractor script because it printed done, then retries a timed-out write until a figure appears.",
    },
    packet: {
      setting:
        "Halden Works, a fictional two-site manufacturer. Stores clerks look up spare parts. Last night's supplier file arrives as CSV. A partner warehouse answers a live stock lookup.",
      facts: [
        "A contractor script opened the CSV, wrote catalog_extract.csv, printed done, and exited 0. A rerun appended and doubled the extract.",
        "Halden's operating note says a catalog row requires part_code, site, and quantity, and that a nightly rerun replaces the extract.",
        "Clerks now ask for a live quantity_on_hand before they raise a pick. The nightly extract cannot answer a live figure.",
        "The live lookup is a GET. Halden published a connect timeout, a read timeout, a request deadline, and a three-attempt budget for timeout or 503.",
      ],
      ask: "Which shape should each job take, and what must both paths still leave as evidence?",
    },
    choices: [
      {
        id: "a",
        text: "Keep the nightly load as an operable script, and promote the live lookup to a small service with timeouts, a retry budget, and named faults.",
      },
      {
        id: "b",
        text: "Keep both jobs as notebook cells, because the contractor path already printed done and the clerks can read the same notebook.",
      },
      {
        id: "c",
        text: "Promote both jobs to small services immediately, because any Python path a client will rerun must stay up and answer requests.",
      },
      {
        id: "d",
        text: "Leave the nightly script unchanged, and have the clerk treat a timed-out lookup as quantity zero so the pick ticket can proceed.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A notebook with hidden state is not a path another person can operate. The printed done is a claim.",
      c: "A script remains the smaller honest path while one operator runs one file and can read the exit code.",
      d: "A guessed zero is a false fact on the pick ticket. A spent retry budget returns a named fault and leaves the quantity unset.",
    },
  }),
  huntCard({
    cardId: "t06-hunt-01",
    topicSlug: "t06",
    clusterId: "engineering",
    title: "A lookup helper that hides the fault",
    prompt: "This helper is offered as the production stock lookup. Which weakness does the code actually contain?",
    explanation:
      "A GET lookup may retry a transient timeout inside a named budget. A bare except that returns zero invents a stock figure. The clerk then raises a pick against a false fact.",
    nearMiss:
      "A missing timeout is already a defect. The invented zero is the harm the clerk would act on.",
    teach: {
      do: "Set a timeout, classify the fault, retry only a transient GET inside the budget, and return a named fault when the budget is spent.",
      refuse: "Refuse a bare except that continues, and refuse a guessed quantity after a timeout or a spent budget.",
      evidence:
        "A log line with request identity, attempt, and outcome budget_spent, plus a clerk sentence that the lookup is unavailable, would show the honest path.",
      weak: "A weak engineer catches every exception, returns zero, and treats the pick ticket as complete.",
    },
    artifact: {
      kind: "note",
      title: "Halden stock_lookup.py, excerpt offered as production",
      body: "def lookup(part_code, site):\n    try:\n        response = urlopen(partner_url(part_code, site))\n        return json.load(response)[\"quantity_on_hand\"]\n    except:\n        return 0\n\nThe clerk screen prints the returned number. No timeout is passed. No attempt is logged.",
    },
    choices: [
      {
        id: "a",
        text: "The helper returns quantity_on_hand, which Halden's note says must stay off the clerk screen until a nightly extract exists.",
      },
      {
        id: "b",
        text: "The helper is a function rather than a class, so a later engineer cannot attach a retry budget.",
      },
      {
        id: "c",
        text: "The helper waits with no timeout, swallows every exception, and returns zero as if it were a stock figure.",
      },
      {
        id: "d",
        text: "The helper uses a GET, and Halden's note requires every live lookup to be a POST with a new request identity.",
      },
    ],
    correctChoiceId: "c",
    strongerMove:
      "Pass Halden's timeouts, retry a timeout or 503 inside the three-attempt budget, record a 404 as a named absence on the first attempt, and return a named fault with quantity unset when the budget is spent.",
  }),
  sequenceCard({
    cardId: "t06-sequence-01",
    topicSlug: "t06",
    clusterId: "engineering",
    title: "Nightly script operating order",
    prompt: "Place the Halden nightly catalog script in the order a later operator can rerun.",
    explanation:
      "Configuration is read at start. Rows are parsed and checked. Good rows and rejects are collected. Output is written to a temporary name and replaced. JSONL records the counts. The process exits with the agreed code. A later rerun then replaces the same extract.",
    nearMiss:
      "Writing the extract before the boundary check can look faster. A blank part_code then lands in the purchasing file, and a crash can leave a half-written extract.",
    teach: {
      do: "Read configuration, parse and check required fields, write by replace, log JSONL, and exit with the named code.",
      refuse: "Refuse an append-on-rerun, a silent skip of a bad row, and a printed done with exit 0 after a partial write.",
      evidence:
        "A reject file, exit 2 on a completed load with rejects, and a second run that leaves the same extract would confirm the order held.",
      weak: "A weak engineer prints done, exits 0, and discovers the doubled extract only when purchasing reads two copies of each part.",
    },
    items: [
      { id: "parse", text: "Parse each supplier row and fail a missing required field into the reject path." },
      { id: "config", text: "Read configuration at start and fail if a required setting is missing." },
      { id: "replace", text: "Write the extract to a temporary name, then replace the final file." },
      { id: "log", text: "Write JSONL with rows read, written, and rejected, then exit with the agreed code." },
    ],
    correctOrder: ["config", "parse", "replace", "log"],
    dependencies: [
      ["config", "parse"],
      ["parse", "replace"],
      ["replace", "log"],
    ],
  }),
  recallCard({
    cardId: "t06-recall-01",
    topicSlug: "t06",
    clusterId: "engineering",
    title: "Script or small service",
    prompt:
      "When do you keep a Python job as a script, when do you promote it to a small service, and which operating rules travel with either shape?",
    explanation:
      "A script is enough while one operator runs a named batch on a known file and can read the exit code. A small service is the honest shape when another person or process must ask for a live fact. Both shapes type the boundary, name errors, log JSONL, and keep a test that can fail. Waits need timeouts. Retries need a transient fault and a step that is safe to repeat.",
    nearMiss:
      "Saying that every client path must become a service overbuilds a one-file morning. Saying that a printed done is enough underbuilds a path the client must rerun.",
    teach: {
      do: "Choose the shape from who runs the job and whether a live caller needs an answer, then write the operating note before calling the path production.",
      refuse: "Refuse a notebook handover, a wait with no timeout, a retry of an unsafe write, and a suite that stays green when the named fault is present.",
      evidence:
        "A named operator and a dated file keep a script. Many callers and a live fact promote a service. A write that creates a second business object if it runs twice changes the retry rule.",
      weak: "A weak engineer ships a script that prints done after a partial write, or builds a durable service for a one-time cleanup.",
    },
    answer:
      "Keep a script while the job is batch, named, and rerunnable by one operator who can read the exit code. Promote to a small service when a clerk, portal, or later tool must ask for a live fact. In either shape, type and check the boundary, name errors, bound every wait, retry only a transient and safe step, write JSONL with a request identity, and keep a test that goes red when the rule is broken.",
  }),
];
