import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t05-vignette-01",
    topicSlug: "t05",
    clusterId: "engineering",
    title: "Harborview overnight batch",
    prompt: "The Harborview permit desk supervisor asks you to repair the portal feed this morning. What should happen before any cause is named or any file is changed?",
    explanation:
      "The supervisor's sentences are claims. The log already names desk-live, a KeyError on district_code, and last night's drop. The professional next step is to preserve those originals, confirm the running revision, and reproduce on a copy before any cause or live edit.",
    nearMiss:
      "Opening main and reading the README feels like starting at the source of truth. The log named a different pointer, so that reading studies a revision the clerks did not run.",
    teach: {
      do: "Preserve the original log and drop, identify the revision the log named, and reproduce the failure on a copy before you name a cause.",
      refuse: "Refuse to treat the supervisor's portal sentence as a diagnosis, and refuse to edit the live checkout in place.",
      evidence:
        "A reproduction on desk-live that matches error class, file, line, and missing key, plus the drop header, would support a fact. A portal contract that now requires district_code would change the next request.",
      weak: "A weak engineer edits the live job until this morning's extract appears and cannot say which revision ran.",
    },
    packet: {
      setting:
        "Harborview municipal permit desk. An overnight job reads a portal CSV and writes a status extract. The contractor who built the job has left.",
      facts: [
        "The supervisor said the overnight batch failed, that the new applicant portal sent bad files, and that the job on main is what the clerks rely on.",
        "The operator said the failure was noticed at 07:40 and that nobody changed the job last week.",
        "The log nightly-2026-11-03.log records revision desk-live@9f3c1a2, a read of portal-2026-11-03.csv, and KeyError: 'district_code' at line 41 of jobs/nightly_status.py, then exit 1.",
        "Your clone this morning is a clean main. You have not yet opened the drop header.",
      ],
      ask: "What should you do before you name a cause or change any file?",
    },
    choices: [
      {
        id: "a",
        text: "Open main, follow the README column names, and patch the job so this morning's extract can run.",
      },
      {
        id: "b",
        text: "Rewrite last night's drop so it contains district_code, then rerun the overnight job on the original file.",
      },
      {
        id: "c",
        text: "Copy the log and last night's drop, identify the revision the log named, and reproduce the failure on a copy before naming a cause.",
      },
      {
        id: "d",
        text: "Tell the supervisor the portal is at fault, because the new feed is the only change the desk mentioned.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "main is a familiar pointer. The log named desk-live, so a patch on main studies the wrong revision and edits before reproduction.",
      b: "Rewriting the original drop destroys the evidence. A copy is the input for any experiment.",
      d: "The portal sentence is still a claim. The drop header and the portal contract have not yet been opened.",
    },
  }),
  gateCard({
    cardId: "t05-gate-01",
    topicSlug: "t05",
    clusterId: "engineering",
    title: "Live checkout on the job host",
    prompt: "The morning clerk queue is waiting. Decide whether you may change the running checkout now.",
    explanation:
      "A live in-place edit can restore this morning's extract and still destroy the ability to explain the failure. Without a named authorization and a rollback path, the live checkout stays unedited. Inspection and a copy remain available.",
    nearMiss:
      "Pausing to ask for a change window is reasonable when a named operator might authorize a recorded hotfix. The request in front of you is an unrecorded edit on the serving folder, which is a refusal, not a wait.",
    teach: {
      do: "Inspect the live revision, experiment on a copy, and prepare any later fix on a branch taken from the live commit.",
      refuse: "Refuse to edit the folder that is serving the clerks unless a named operator has authorized that exact change and a rollback path exists.",
      evidence:
        "A written authorization for that exact live change, plus a recorded rollback revision, would reopen a tightly bounded live edit. A reproduction note still has to exist before a cause is named.",
      weak: "A weak engineer changes the live file until the extract appears and leaves no revision anyone can undo.",
    },
    situation:
      "Harborview clerks need a status extract before the counter opens. The job host holds the desk-live checkout that last night's log named. No named operator has authorized an in-place edit, and no rollback path has been recorded. The supervisor asks you to patch jobs/nightly_status.py on that host now so the extract appears.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "An unrecorded live edit can hide the failure and leave no recoverable snapshot.",
      pause: "Waiting for a window does not make an unauthorized in-place edit acceptable. The missing authorization is a refusal of this request.",
      refuse: "The live checkout stays unedited. You may still inspect, copy, and reproduce on a scratch path.",
    },
  }),
  huntCard({
    cardId: "t05-hunt-01",
    topicSlug: "t05",
    clusterId: "engineering",
    title: "A reproduction that did not match",
    prompt: "This note is offered as proof that last night's failure was reproduced. Which weakness does the note actually contain?",
    explanation:
      "A strong reproduction matches error class, repository file, line, and missing key. A missing module is a fact about the re-run. Treating that different failure as last night's KeyError leaves the reported failure unreproduced.",
    nearMiss:
      "Running from the home folder already explains the missing module. The sharper defect is treating that different error as last night's KeyError.",
    teach: {
      do: "Match error class, file, line, and key. If the re-run fails differently, repair the re-run conditions and try again.",
      refuse: "Refuse to declare last night's failure reproduced when the new error is a missing module or a missing file.",
      evidence:
        "A re-run on desk-live, from the start-script entry point, against a copy of last night's drop, that raises KeyError: 'district_code' at line 41, would support the reproduction.",
      weak: "A weak engineer writes that the job failed again and treats any red traceback as the same failure.",
    },
    artifact: {
      kind: "note",
      title: "Harborview reproduction note, draft",
      body: "Claim: the overnight batch failed. I ran python nightly_status.py from my home folder. The command failed with ModuleNotFoundError. Last night's KeyError is therefore reproduced. I did not copy the drop. The original portal-2026-11-03.csv is still in data/inbox. Revision was not recorded.",
    },
    choices: [
      {
        id: "a",
        text: "The note leaves the original drop in data/inbox, so a later reviewer can still open last night's header.",
      },
      {
        id: "b",
        text: "The note quotes the supervisor's failure claim, which a reproduction note is required to omit.",
      },
      {
        id: "c",
        text: "The note records that the clone this morning was a clean main, which already identifies the revision that ran.",
      },
      {
        id: "d",
        text: "The re-run failed with a missing module, and the note still treats last night's KeyError as reproduced.",
      },
    ],
    correctChoiceId: "d",
    strongerMove:
      "Confirm the working directory, check out the revision the log named, copy the drop, rerun the start-script entry point, and record whether the new traceback matches class, file, line, and key.",
  }),
  recallCard({
    cardId: "t05-recall-01",
    topicSlug: "t05",
    clusterId: "engineering",
    title: "From claim to fact",
    prompt:
      "A client reports that a job failed and names a cause. In order, which objects do you walk before you write a fact, and what do you refuse until that walk is done?",
    explanation:
      "The chain is claim, then log, then revision, then input copy, then reproduction, then fact. A stakeholder sentence stays a claim. A live in-place edit and a diagnosis that rests only on that sentence stay refused.",
    nearMiss:
      "Reading the current files after the claim is incomplete. Without the log's revision and a reproduction on a copy, the files in front of you may not be the files that ran.",
    teach: {
      do: "Start from the claim, open the log, identify the revision and the input, reproduce on a copy, and only then write a fact.",
      refuse: "Refuse to edit the running checkout in place, and refuse to declare a cause before reproduction or a written block.",
      evidence:
        "A matching reproduction, or a written reason reproduction cannot run, is what turns the walk into a fact. A dirty tree or a zip with no history changes what you may honestly claim.",
      weak: "A weak engineer changes files until the symptom disappears and cannot name the revision that ran.",
    },
    answer:
      "Walk the claim, the log, the revision that ran, a copy of the input, and a reproduction that matches the logged failure. Write a fact only after that walk, or after a written reason reproduction is blocked. Refuse a live in-place edit and a cause that rests only on the client's sentence.",
    difficulty: "intro",
  }),
];
