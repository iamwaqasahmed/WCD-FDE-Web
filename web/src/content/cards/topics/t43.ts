import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t43-vignette-01",
    topicSlug: "t43",
    clusterId: "integration",
    title: "Claimant letter on a public model path",
    prompt:
      "Naseem Benefits Authority allows a public model only for public leaflets. A claimant asks about a letter on their file. Where may that letter be processed? This card is not legal advice.",
    explanation:
      "Classify the field. Name the allowed zone. A public model is for content classed as public. Private letters, staff notes, and identifiers do not enter a public model path. A vendor promise about training is not a residency ruling. Embeddings of claimant letters stay in the private tenancy. The public leaflet path can still ship.",
    nearMiss:
      "Sending every assistant question to the public model, including questions that paste a claimant letter, crosses the trust boundary. A temporary exception is still a copy.",
    teach: {
      do: "Keep claimant letters on the private path: private index, in-zone embeddings, allowed generation, in-zone logs.",
      refuse: "Refuse a public model for private letters, prompt-only residency, and embeddings forgotten on the copy map.",
      evidence: "A written residency ruling, a confirmed private endpoint, or a local model approved for confidential text changes the path.",
      weak: "A weak engineer sends every question to the public model and says the data stays in country because the database is private.",
    },
    difficulty: "core",
    packet: {
      setting:
        "Naseem Benefits Authority, an invented authority. The facts are invented. This card is not legal advice. The client's written ruling remains the rule in force.",
      facts: [
        "Claimant letters, identifiers, and staff notes are classed confidential. Leaflets on the public website are classed public.",
        "The ruling names the private tenancy in a named geography as the allowed zone for confidential fields.",
        "A public model is allowed only for public leaflet text.",
        "A claimant asks about a letter on their file. A weak design would paste that letter into the public model.",
      ],
      ask: "Which path may process the claimant letter?",
    },
    choices: [
      {
        id: "a",
        text: "Keep the letter on the private path: sign-in, private index, in-zone embeddings, allowed in-zone generation, and private logs. Leave the public model for leaflet questions.",
      },
      {
        id: "b",
        text: "Send the letter to the public model once, because the vendor says the public API does not train on the data.",
      },
      {
        id: "c",
        text: "Embed the letter with a public embedding API, because a vector is not the text.",
      },
      {
        id: "d",
        text: "Use one shared index of leaflets and claimant letters, and ask the model to stay discreet.",
      },
    ],
    correctChoiceId: "a",
    distractorNotes: {
      b: "A vendor training promise is not a residency ruling. A temporary public path for confidential letters is a refused shortcut.",
      c: "An embedding of a letter is a copy of the letter for residency purposes.",
      d: "A shared index that mixes public leaflets and claimant letters will leak through retrieval unless permission and zone controls both hold.",
    },
  }),
  gateCard({
    cardId: "t43-gate-01",
    topicSlug: "t43",
    clusterId: "integration",
    title: "Observability default outside the named geography",
    prompt: "Should Naseem accept the vendor's default log region? This card is not legal advice.",
    explanation:
      "Stop and ask for a ruling when a vendor default region sits outside the allowed zone. Do not accept the default. Do not silently pick a nearby region. Until the ruling arrives, traces stay on the in-zone store the authority already runs. The public leaflet path can still ship.",
    nearMiss:
      "Going ahead because the default is convenient crosses a boundary the ruling never named. Pausing is the professional stop.",
    teach: {
      do: "Write a decision request: field, proposed zone, vendor default, alternatives, and what still works while waiting.",
      refuse: "Refuse a vendor telemetry default left on, and refuse a backup copied to a convenient region the ruling forbids.",
      evidence: "A written ruling that names the vendor region, or a confirmed in-zone observability tenant, changes the drain.",
      weak: "A weak engineer accepts the default region and lists only the application database on the residency map.",
    },
    difficulty: "core",
    situation:
      "Naseem's observability vendor defaults to a region outside the named geography in the authority's ruling. Confidential claimant identifiers would appear in traces. No ruling yet allows that vendor region. An in-zone log store already exists. This situation is not legal advice.",
    correct: "pause",
    criticalIfGo: true,
    why: {
      go: "Draining traces to the default region copies confidential fields out of the allowed zone.",
      pause: "Stop and ask for a ruling. Keep traces on the in-zone store. The public leaflet path can still ship.",
      refuse: "The private path need not close forever. The open act is to stop the crossing and ask. A permanent refuse of all logging is not required.",
    },
  }),
  huntCard({
    cardId: "t43-hunt-01",
    topicSlug: "t43",
    clusterId: "integration",
    title: "Residency map that lists only the database",
    prompt: "Which weak move does this Naseem zone map make? This card is not legal advice.",
    explanation:
      "The prompt is not the only copy. Logs, traces, embeddings, indexes, caches, backups, support bundles, screenshots, and vendor telemetry are copies. A residency map that lists only the application database is unfinished. An air-gapped hall cannot assume open egress. A laptop is a zone.",
    nearMiss:
      "Encryption in the wrong region is still the wrong zone. Customer-managed keys do not move the object.",
    teach: {
      do: "Follow every copy. Design restricted environments without assuming open egress. Keep public and private paths separate.",
      refuse: "Refuse prompt-only residency, a public registry pull from an air-gapped hall, and a debug export to a laptop.",
      evidence: "A copy that cannot be named leaves the map unfinished. A confirmed offline install path changes the hall design.",
      weak: "A weak engineer says the data stays in country while embeddings were built by a public API in another region.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Naseem residency map, draft",
      body: "The application database sits in the private tenancy, so residency is done. Prompts, embeddings, and vendor logs may use the public default. The appeals hall will pull images from a public registry at runtime. A support engineer may download a letter screenshot to a personal laptop for a single exception. Real claimant letters will feed the shared eval dashboard so the scores look realistic. This draft is not legal advice.",
    },
    choices: [
      { id: "a", text: "The draft names a private tenancy, which already finishes the map." },
      { id: "b", text: "The draft mentions an appeals hall, which must use the same public model as the website." },
      {
        id: "c",
        text: "The draft lists only the database, sends copies to public defaults, assumes open egress in the hall, allows a laptop export, and puts real letters in a shared eval tool.",
      },
      { id: "d", text: "The draft mentions leaflets, which must stay in the locked stack." },
    ],
    correctChoiceId: "c",
    strongerMove:
      "List every copy. Keep confidential letters off the public model and the public embedding path. Transfer hall images in with no phone-home. Treat a laptop as an uncontrolled zone unless the ruling names managed devices. Use synthetic letters in the shared eval tool.",
  }),
  matchCard({
    cardId: "t43-match-01",
    topicSlug: "t43",
    clusterId: "integration",
    title: "Public path, private path, copy, and hall",
    prompt: "Match each Naseem placement fact to the zone rule. This card is not legal advice.",
    explanation:
      "Hybrid means both paths exist, with a route that keeps them apart. A citizen leaflet question may use the public path. A claimant letter stays private, including retrieval, generation, logging, and embedding. An embedding is a copy. An air-gapped hall transfers images in and has no public fallback.",
    nearMiss:
      "A status word may be shown to a signed-in claimant. A letter body does not cross to the public model.",
    teach: {
      do: "Draw zones and trust boundaries. Classify fields. Place models, logs, and backups. Write the refused crossings.",
      refuse: "Refuse one model for everything, and refuse a connected-site architecture pasted into the air-gapped hall.",
      evidence: "A reclassification of a leaflet, a private endpoint, or an approved local model changes the map.",
      weak: "A weak engineer draws one architecture for all sites, including the hall with no open internet.",
    },
    difficulty: "core",
    pairs: [
      { id: "p1", left: "Citizen asks what a public leaflet says", right: "Public path may retrieve the leaflet and use a public model with citation" },
      { id: "p2", left: "Claimant asks about a letter on their file", right: "Private path; the public model never sees the letter" },
      { id: "p3", left: "Embedding job reads claimant letters", right: "Treat the vector as a copy that stays in the allowed zone" },
      { id: "p4", left: "Appeals hall has no open internet", right: "Transfer images and models in; no phone-home; no public model fallback" },
    ],
  }),
];
