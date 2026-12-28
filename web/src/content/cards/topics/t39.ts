import { huntCard, recallCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t39-vignette-01",
    topicSlug: "t39",
    clusterId: "integration",
    title: "Live slots from a nightly inspections file",
    prompt:
      "Qasr District steering asks for live permit tracking, including inspection slots. The inspections system drops a nightly CSV and publishes no live booking API. What promise may the desk make?",
    explanation:
      "Match the promise to the interface clock. Permit status can be a live read from the register API. Inspection outcomes can be applied after the nightly drop. Inspection slot booking has no live interface. The honest first slice is no new software: the clerk submits the request on the inspections system's own form. The assistant may say the request is queued. It may not say the slot is booked.",
    nearMiss:
      "A blended sentence that says live tracking for every fact hides the file clock. A scraper against the clerk's screen is a refused shortcut.",
    teach: {
      do: "Name the system of record, the interface, the clock, and the owner. Write the promise each interface can confirm.",
      refuse: "Refuse a live capability the interface cannot confirm, a demo that assumes one clean REST API, and a scraper against a clerk screen.",
      evidence: "A published live inspections interface, or a product feature the vendor already ships, would change the booking promise.",
      weak: "A weak engineer draws one box labelled Integrations and promises a live slot from a nightly file.",
    },
    difficulty: "core",
    packet: {
      setting: "Qasr District permit desk, an invented municipality. The facts are invented for this parallel case.",
      facts: [
        "The permit register publishes a status API: status, site, applicant display name, and last-updated event time.",
        "The inspections system drops a nightly CSV of outcomes, with a checksum sidecar, due by 02:30. It publishes no live booking API.",
        "Steering asks for live permit tracking, including inspection slots.",
        "IT forbids a new inbound port. A vendor webhook from a third-party inspector app is therefore closed.",
      ],
      ask: "What should the first slice promise for inspection slots?",
    },
    choices: [
      {
        id: "a",
        text: "Promise a live booked slot, because steering asked for live tracking and a laptop already called a mock.",
      },
      {
        id: "b",
        text: "Build a scraper against the inspections clerk's screen, because the screen looks live.",
      },
      {
        id: "c",
        text: "Ship live status from the register API. Apply inspection outcomes after the nightly file. Queue slot requests with the inspections desk, and say queued until a live interface exists.",
      },
      {
        id: "d",
        text: "Open an inbound webhook for the inspector app, because IT's port rule is a preference.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "A mock is a claim about the mock. A nightly file cannot confirm a live slot.",
      b: "A scraper is an unpublished interface without a contract. Ask for the supported extract.",
      d: "IT's inbound-port rule is a fact. Redesign to a poll or a file the network already allows.",
    },
  }),
  huntCard({
    cardId: "t39-hunt-01",
    topicSlug: "t39",
    clusterId: "integration",
    title: "Integrated because a laptop called a mock",
    prompt: "Which weak move does this Qasr integration slide make?",
    explanation:
      "A slide that says integrated because a laptop called a mock is weak work. The connector that works on the FDE laptop and fails in the client network is unfinished. Diagnosis names a correlation identifier, a contract version, and the side of the boundary. A silent drop of a field the clerk still uses sends the desk back to the spreadsheet.",
    nearMiss:
      "Guessing about the API without a trace is not a diagnosis. The night is spent in chat.",
    teach: {
      do: "Name owner, credential, network path, contract version, and the identifiers a later failure can use.",
      refuse: "Refuse a mock treated as production, a silent field drop, and a ticket that names no side of the boundary.",
      evidence: "A trace that places the fault on the far side, or a production credential the owner grants, changes the go-live call.",
      weak: "A weak engineer marks the estate integrated after a sandbox call and never names the night file.",
    },
    difficulty: "core",
    artifact: {
      kind: "plan",
      title: "Qasr steering slide",
      body: "Integrations: done. The laptop called the vendor sandbox and received a dictionary. Inspection slots are live. The CSV column the clerk uses for site was omitted so the screen stays clean. If status fails, the ticket will say API down. No correlation identifier. The connector image holds the service secret so the laptop demo keeps working.",
    },
    choices: [
      {
        id: "a",
        text: "The slide treats a sandbox mock as production, promises a live slot, drops a clerk field, diagnoses without identifiers, and bakes the secret into the image.",
      },
      { id: "b", text: "The slide mentions a permit register, which integration should replace with a new database." },
      { id: "c", text: "The slide names a nightly CSV, which a modern desk should never consume." },
      { id: "d", text: "The slide asks for live tracking, which is always the refused request." },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Write the mixed decision: configure the status read, build the file consumer, keep slot booking as a queued clerk step. Keep the clerk's site column. Instrument correlation identifiers. Store the secret outside the image. Say what still works.",
  }),
  sequenceCard({
    cardId: "t39-sequence-01",
    topicSlug: "t39",
    clusterId: "integration",
    title: "Stand on the Qasr boundary in order",
    prompt: "Put the Qasr integration path in the order a later owner can follow.",
    explanation:
      "Name the fact. Name the system of record. Name the interface and the owner. Name the clock. Read the contract. Choose build, configure, extend, or no new software. Write the promise the interface can confirm. Instrument the boundary so a later failure can be placed.",
    nearMiss:
      "Naming the connector before the system of record makes the carrier look like the owner.",
    teach: {
      do: "Map facts, clocks, and owners, then choose the smallest path and write the honest promise.",
      refuse: "Refuse building because building feels like engineering, and refuse a blended live sentence.",
      evidence: "A live interface the owner now publishes, or a network rule that closes the planned path, changes the choice.",
      weak: "A weak engineer starts with a connector sketch and never names the inspections supervisor.",
    },
    difficulty: "core",
    items: [
      { id: "fact", text: "Name each fact that must cross: permit status, inspection outcome, and whether a slot is booked." },
      { id: "record", text: "Name the system of record, the interface, the clock, and the owner for each fact." },
      { id: "choose", text: "Choose configure, build, extend, or no new software, and write why the smaller path cannot carry the fact." },
      { id: "promise", text: "Write the promise each interface can confirm, the closed inbound path, and the diagnosis identifiers." },
    ],
    correctOrder: ["fact", "record", "choose", "promise"],
    dependencies: [
      ["fact", "record"],
      ["record", "choose"],
      ["choose", "promise"],
    ],
  }),
  recallCard({
    cardId: "t39-recall-01",
    topicSlug: "t39",
    clusterId: "integration",
    title: "What the interface clock can promise",
    prompt:
      "When two systems must exchange a fact, what must the promise match, and which four paths may the engineer choose?",
    explanation:
      "Integration is exchange of a fact across a boundary without losing identity, clock, or meaning. A live API can support a live confirmation, subject to the contract. A nightly file can support a queued update and a next-morning confirmation. Prefer configure or extend when a product the client already runs can do the job. Build only when the boundary requires it. Change the process with no new software when the harm of delay is acceptable.",
    nearMiss:
      "Do not promise a live capability the interface cannot confirm. A partial honest system is a professional outcome.",
    teach: {
      do: "Match the promise to the clock. Choose the smallest path that can confirm the fact. Leave an integration note with a named owner.",
      refuse: "Refuse a live promise from a file, a connector built by default, and a diagnosis that guesses about the API.",
      evidence: "A published live interface, a vendor feature, a closed port, or a trace on the far side changes the decision.",
      weak: "A weak engineer promises live slots from a nightly file and calls the laptop mock production.",
    },
    difficulty: "core",
    answer:
      "The promise must match the interface clock: live read, poll lag, or nightly file. The engineer chooses configure, extend, build, or no new software, and writes the reason. A live capability the interface cannot confirm is refused.",
  }),
];
