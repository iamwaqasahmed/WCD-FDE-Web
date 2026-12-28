import { gateCard, matchCard, sequenceCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t08-vignette-01",
    topicSlug: "t08",
    clusterId: "engineering",
    title: "Kestrel catalog on Monday morning",
    prompt: "Kestrel published a new catalog contract overnight. What should the portal client do on Monday morning?",
    explanation:
      "The current OpenAPI file, the owner notice, and the identity note are facts. Last week's field list is a claim. The portal generates from the /v2 spec, ignores unknown ordinary fields, fails when a required current field is missing, and presents the named bearer credential.",
    nearMiss:
      "Keeping sku_legacy as an alias feels like compatibility. An alias the schema does not list is a second contract until the owner publishes it.",
    teach: {
      do: "Read the contract in force, generate from that spec, ignore unknown ordinary fields, and fail when a required current field is missing.",
      refuse: "Refuse a call against yesterday's field list, a query-string key, and a generated class that crashes on an additive field the spec allows.",
      evidence:
        "A spec that again lists sku_legacy, or a live /v2 read with the required fields, would change the client. A compiling Friday client is weak evidence.",
      weak: "A weak engineer types sku_legacy back into the portal and treats HTTP 200 as proof the business fact is complete.",
    },
    packet: {
      setting:
        "Kestrel Works, a fictional pump factory. The spare-parts catalog API is the system of record for part identity and on-hand quantity.",
      facts: [
        "On Sunday evening the catalog owner published parts-catalog-v2.yaml. /v2 is in force from Monday 06:00. /v1 remains until Friday 18:00.",
        "The item schema requires part_number, description, and on_hand. sku_legacy is retired. Optional bin_location may appear. Unknown ordinary fields are to be ignored.",
        "Security schemes name bearer tokens from kestrel-iam. The query-string API key is absent from /v2.",
        "The buyer portal still calls GET /v1/parts/{sku_legacy} and still requires sku_legacy. The plant manager wants Monday's screens unchanged.",
      ],
      ask: "What should the portal client do on Monday morning?",
    },
    choices: [
      {
        id: "a",
        text: "Keep the Friday client, type sku_legacy back into the portal, and treat a successful /v1 read as proof the catalog is unchanged.",
      },
      {
        id: "b",
        text: "Hand-edit yesterday's generated client so it accepts both sku_legacy and part_number, and leave the generated files patched.",
      },
      {
        id: "c",
        text: "Generate from the /v2 spec, present the named bearer token, ignore unknown ordinary fields, and fail the read if a required current field is missing.",
      },
      {
        id: "d",
        text: "Point the portal at a stand-in that still returns sku_legacy, and treat that mock response as the live contract.",
      },
    ],
    correctChoiceId: "c",
    distractorNotes: {
      a: "The plant manager's wish is a request. /v1 remains only for the published overlap window, and the portal still has to read the contract in force.",
      b: "Generated code stays unedited. A hand patch is lost or overwritten on the next regeneration, and sku_legacy is no longer listed.",
      d: "A mock response is evidence about the mock. A live /v2 payload is the test of the current contract.",
    },
  }),
  gateCard({
    cardId: "t08-gate-01",
    topicSlug: "t08",
    clusterId: "engineering",
    title: "Timed-out reservation POST",
    prompt: "A planning reservation timed out. Decide whether the proposed retry may be sent.",
    explanation:
      "A timeout on a write is uncertainty. The first POST may have landed. A second POST with a new idempotency key is a new logical reservation. The honest retries are the same key, a lookup of the reservation, or a stop for a person.",
    nearMiss:
      "Retrying because POST failed in the client is the habit used for a GET. A create is neither safe nor idempotent unless the contract's key is reused.",
    teach: {
      do: "Retry a timed-out reservation only with the same Idempotency-Key the contract requires, or look up whether the first attempt landed.",
      refuse: "Refuse a blind second POST, and refuse a retry that mints a new key for the same logical reservation.",
      evidence:
        "A lookup that shows the first reservation absent, or a contract that did not record the first key, would change the next attempt. A new key still creates a new operation.",
      weak: "A weak engineer retries every timeout immediately and later finds two holds on the same part.",
    },
    situation:
      "Kestrel planning sent POST /v2/reservations with Idempotency-Key plan-441. The connection dropped before a response arrived. On-hand may already have moved. The engineer proposes to retry at once with a new key plan-442 so the job can finish before the planning meeting.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A new key is a new reservation. The first attempt may already have created a hold.",
      pause: "Pausing without a lookup or the original key still leaves the write uncertain. The proposed new-key retry is the act to refuse.",
      refuse: "The new-key retry stays refused. Reuse plan-441, look up the reservation, or stop for a person to reconcile.",
    },
  }),
  sequenceCard({
    cardId: "t08-sequence-01",
    topicSlug: "t08",
    clusterId: "engineering",
    title: "After an overnight contract change",
    prompt: "Place the Kestrel client repair in the order that keeps Monday's reads honest.",
    explanation:
      "The notice and the spec in force come first. Generation follows that file. Consumer tests then prove an additive unknown field succeeds and a missing required field fails. Only then does the portal move, and only after a completed collection walk if a total is required.",
    nearMiss:
      "Moving the portal as soon as the generated client compiles skips the two payload tests. Friday's types can compile and still crash on bin_location or invent a missing on_hand.",
    teach: {
      do: "Read the contract in force, generate from it, run the two consumer tests, then walk collections and cut over.",
      refuse: "Refuse a hand-edited generated file, and refuse a first-page sum labelled as the full catalog.",
      evidence:
        "A payload with bin_location that succeeds, a payload missing on_hand that fails, and a cursor walk that reaches the stop condition would support the cutover.",
      weak: "A weak engineer keeps yesterday's field names and treats the first page as the collection.",
    },
    items: [
      { id: "test", text: "Test an additive unknown field and a missing required field against the generated reader." },
      { id: "read", text: "Read the owner notice, the /v2 OpenAPI file, and the identity note in force." },
      { id: "cut", text: "Walk the cursor to completion and move the portal only after those reads succeed." },
      { id: "generate", text: "Generate a client from the current spec and leave the generated files unedited." },
    ],
    correctOrder: ["read", "generate", "test", "cut"],
    dependencies: [
      ["read", "generate"],
      ["generate", "test"],
      ["test", "cut"],
    ],
  }),
  matchCard({
    cardId: "t08-match-01",
    topicSlug: "t08",
    clusterId: "engineering",
    title: "Status, budget, and credential",
    prompt: "Match each Kestrel observation to the next action the contract requires.",
    explanation:
      "A 401 means authentication failed. A 403 means the caller was understood and still refused. A 429 means the budget is spent, and Retry-After is the wait. A 200 can still fail the schema. Mixing those observations retries a refusal or trusts an incomplete record.",
    nearMiss:
      "Treating every 4xx as transient is a common client habit. A 403 retried with the same scanner token spends the budget and still cannot reserve.",
    teach: {
      do: "Branch on status and stable error code. Repair a credential on 401, stop on 403, wait on 429, and fail a 200 that omits a required field.",
      refuse: "Refuse a retry of 403, a credential in a query string, and HTTP success as proof the business fact is complete.",
      evidence:
        "A problem-details body with a stable code, a Retry-After value, and a live payload with the required fields would confirm the branch.",
      weak: "A weak engineer retries every error, logs the bearer token, and displays a retired field because the old screen looked familiar.",
    },
    pairs: [
      {
        id: "unauth",
        left: "Scanner still sends the query-string key and receives 401",
        right: "Authentication failed. Present the credential the /v2 security scheme names.",
      },
      {
        id: "forbid",
        left: "Scanner token posts a reservation and receives 403 with insufficient_scope",
        right: "The caller was understood and refused. Stop. Do not retry the same write.",
      },
      {
        id: "limit",
        left: "Planning job receives 429 and Retry-After: 12",
        right: "The budget is spent. Wait at least twelve seconds, then retry inside the cap.",
      },
      {
        id: "schema",
        left: "GET returns 200 and the body omits on_hand",
        right: "HTTP succeeded and the contract failed. Invent no quantity.",
      },
    ],
  }),
];
