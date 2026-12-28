import { gateCard, huntCard, recallCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t09-vignette-01",
    topicSlug: "t09",
    clusterId: "engineering",
    title: "North Quay console on Tuesday",
    prompt: "The North Quay sponsor wants a new dashboard before Thursday. What should happen to the page the dispatcher already opens?",
    explanation:
      "The current console still paints tiles, and the operations zone already serves it. Monday's contract renamed the wait field. The honest first job is to repair the lying tiles against that contract, show the clock and source, and leave the rewrite as a non-goal unless the current page cannot be served.",
    nearMiss:
      "A thin new page is allowed when no page exists and the contract already exists. Here a named dispatcher already uses the console, so repair beats a Thursday rewrite that leaves the invented waits in place.",
    teach: {
      do: "Repair the page the operator already opens. Read the contract in force, parse JSON as unknown, and show the observation clock on every wait.",
      refuse: "Refuse a rewrite that leaves a lying clock in place, and refuse a guessed wait when the contract field is missing.",
      evidence:
        "A zone that cannot serve the current console, or a supported stack the three-file page cannot join, would reopen a rewrite. Drivers acting on a guessed wait would raise the status page above the sponsor's dashboard request.",
      weak: "A weak engineer starts a new React dashboard and leaves Quay and Rail showing hard-coded typical waits.",
    },
    packet: {
      setting:
        "North Quay Port Authority, an invented port with gates Quay, East, and Rail. Dispatcher Samira opens the existing gate console each morning.",
      facts: [
        "The sponsor asked for a new React dashboard before Thursday's shipping meeting. The operations lead said the console is fine because it still paints three tiles.",
        "Samira said the East tile has been blank since Sunday, the clock on the page is the laptop clock, and Hold sometimes does nothing.",
        "Monday's contract GET /v1/gates returns observed_at, source, and estimated_wait_minutes. The old script still reads wait_minutes.",
        "Quay and Rail still show 15 and 10 because a demo last spring hard-coded typical waits. The watch dashboard labels last night's spreadsheet as a live queue.",
      ],
      ask: "What should happen before Thursday, and what should the page refuse to invent?",
    },
    choices: [
      {
        id: "a",
        text: "Start the React rewrite now, keep the current tiles until Thursday, and treat the sponsor meeting as the acceptance test.",
      },
      {
        id: "b",
        text: "Keep the hard-coded Quay and Rail waits, because those tiles still show numbers and only East is blank.",
      },
      {
        id: "c",
        text: "Copy last night's spreadsheet onto the watch dashboard and keep the label live, because the shift lead already trusts that export.",
      },
      {
        id: "d",
        text: "Repair the current console against Monday's contract, show observed_at and source, and refuse invented waits and a rewrite that leaves the lie in place.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "A Thursday rewrite that leaves invented waits in place spends the week on a new frame and misses the first harm.",
      b: "A hard-coded typical wait is a figure the page manufactured. East is the only honest failure, and it fails silently.",
      c: "Last night's export is a claim about last night. A live queue label requires the live contract and a named clock.",
    },
  }),
  huntCard({
    cardId: "t09-hunt-01",
    topicSlug: "t09",
    clusterId: "engineering",
    title: "A fetch that trusts every body",
    prompt: "This loader is offered as the repaired gate console. Which weakness does the code actually contain?",
    explanation:
      "fetch fulfils on HTTP 404 and 500. response.ok is the first gate. Parsing JSON as a typed list with an assertion skips the runtime check. A renamed field then paints undefined, and a failed fetch can look like an empty yard.",
    nearMiss:
      "The missing clock is a real gap. Trusting the body before status and before a runtime narrow is the defect that lets a renamed field paint as empty.",
    teach: {
      do: "Check response.ok, parse JSON as unknown, narrow against the contract, and enter failed with a readable sentence when the check fails.",
      refuse: "Refuse a type assertion on raw JSON, and refuse a blank table that stands for both an empty list and a down service.",
      evidence:
        "A renamed field that drives the page into failed, and a 502 that shows a failed sentence rather than an empty table, would show the repair held.",
      weak: "A weak engineer asserts the JSON as GateList, paints whatever arrived, and treats a blank tile as no wait.",
    },
    artifact: {
      kind: "note",
      title: "North Quay loadGates.ts, offered as repaired",
      body: "const response = await fetch(\"/v1/gates\");\nconst data = (await response.json()) as GateList;\nrender(data.gates);\n\nNo response.ok check. No unknown parse. Empty and failed both render an empty table. observed_at is not shown.",
    },
    choices: [
      {
        id: "a",
        text: "The loader trusts the body without response.ok, asserts a type on raw JSON, and collapses empty and failed into one blank table.",
      },
      {
        id: "b",
        text: "The loader uses fetch, which an internal console may not call because only a SQL console is allowed.",
      },
      {
        id: "c",
        text: "The loader reads /v1/gates, and a console is allowed to read only last night's spreadsheet.",
      },
      {
        id: "d",
        text: "The loader is TypeScript, and a client page must remain untyped JavaScript so operators can edit it.",
      },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Check response.ok, parse as unknown, narrow with parseGateList, map the result onto loading, ready, empty, stale, or failed, and print observed_at and source beside every wait.",
  }),
  gateCard({
    cardId: "t09-gate-01",
    topicSlug: "t09",
    clusterId: "engineering",
    title: "Service token in the browser bundle",
    prompt: "A developer wants the console to call the yard API directly. Decide whether that credential path may ship.",
    explanation:
      "A browser bundle is readable. A long-lived service token in front-end code is a leaked machine identity. The page sends the user's session. A server proxy holds the service credential and still authorises the write.",
    nearMiss:
      "Hiding the token behind a build flag still ships it to every dispatcher laptop. The repair is to keep the secret on the server.",
    teach: {
      do: "Keep secrets on the server. Let the page send the session. Let the server attach the service credential and check the role.",
      refuse: "Refuse a service token, API key, or database password in front-end source or in the browser bundle.",
      evidence:
        "A proxy inside the allowed zone that holds the credential, plus a rotated token, would reopen the live call. A hidden Hold button still does not authorise the write.",
      weak: "A weak engineer pastes the token into the script so the page can call the API before lunch.",
    },
    situation:
      "North Quay's yard API expects a service token. A developer proposes to place that token in the console bundle so the browser can call GET /v1/gates and POST hold without a proxy. The token is long-lived. Dispatchers' laptops can open the shipped script. No rotation has been scheduled.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "Anyone who can read the bundle can present the service identity. The token has left the store.",
      pause: "Waiting for the Thursday meeting does not make a secret in the bundle acceptable.",
      refuse: "The token stays on the server. The page uses the dispatcher session, and the write remains a server check.",
    },
  }),
  recallCard({
    cardId: "t09-recall-01",
    topicSlug: "t09",
    clusterId: "engineering",
    title: "Types erase, JSON stays untrusted",
    prompt:
      "Why can a TypeScript compile succeed while the live console still reads a missing field, and which five page states keep the surface honest?",
    explanation:
      "TypeScript checks the source you wrote. Types erase at compile time. response.json() returns a value the compiler did not see. The boundary takes unknown and either returns a typed contract object or fails closed. Loading, ready, empty, stale, and failed are the minimum honest machine.",
    nearMiss:
      "Turning strict checks on is necessary and still insufficient. A green compile is evidence about the source. This morning's payload still needs a runtime check and a named clock.",
    teach: {
      do: "Parse JSON as unknown, narrow against the contract, and render one of the five states with words, clock, and source.",
      refuse: "Refuse a compiled type as proof that live JSON still matches, and refuse an unlabelled cache of yesterday's row.",
      evidence:
        "A payload that renamed estimated_wait_minutes, and a feed older than the freshness rule, would show whether the page fails closed and marks stale.",
      weak: "A weak engineer treats a green compile as the repair and leaves the East tile blank.",
    },
    answer:
      "Types erase, so a compile proves only that the source agreed with itself. Live JSON remains unknown until a runtime check confirms the contract fields. The page then shows loading, ready, empty, stale, or failed, with the observation clock named or marked missing.",
    difficulty: "intro",
  }),
];
