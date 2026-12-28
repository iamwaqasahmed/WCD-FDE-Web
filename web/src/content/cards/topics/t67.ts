import { gateCard, huntCard, matchCard, vignetteCard } from "../card-helpers";

export const cards = [
  vignetteCard({
    cardId: "t67-vignette-01",
    topicSlug: "t67",
    clusterId: "ai",
    title: "Hosted vector store against the municipal zone",
    prompt:
      "A vendor offers Cedar Quay a hosted vector database in a public region. Applicant-related notes may not leave the municipal private zone. Which store decision holds?",
    explanation:
      "Prefer the store the client can operate, inside the allowed zone. A teaching index in files is enough to learn the idea. A client store must filter, refresh, isolate tenants, survive backup, and honour deletion. Embeddings are copies. A hosted offer in a public region is refused for applicant-related notes.",
    nearMiss:
      "A leaderboard embedding score leaves client filters and residency unchanged. Fashion is not a zone ruling.",
    teach: {
      do: "Use the municipality's existing search cluster and the in-zone store. Keep applicant notes in the private zone. Write the index note.",
      refuse: "Refuse a hosted vector database that would take private notes out of the allowed zone, and refuse shipping the teaching file index.",
      evidence: "A residency ruling, a client operate constraint, or a confirmed private endpoint changes the store choice.",
      weak: "A weak engineer embeds a snapshot once, stores vectors without audience, and calls the index done.",
    },
    difficulty: "core",
    packet: {
      setting: "Cedar Quay, an invented municipality. The facts are invented for this parallel case.",
      facts: [
        "The policy desk answers from heating circulars, public leaflets, and staff operations notes. A program catalog holds which programs are open.",
        "The teaching week used a file index. The client already runs a search cluster with lexical fields, plus pgvector beside the operational database for a smaller staff corpus.",
        "A vendor offers a hosted vector database in a public region.",
        "Applicant-related notes may not leave the municipal private zone.",
      ],
      ask: "Which store should hold the applicant-related notes?",
    },
    choices: [
      {
        id: "a",
        text: "Accept the hosted public-region store, because a vector is not the text and the vendor scored well on a public corpus.",
      },
      {
        id: "b",
        text: "Ship the teaching file index from the laptop used in the proof, because it already returns nearest neighbors.",
      },
      {
        id: "c",
        text: "Replace the existing search cluster even for public leaflets, so the estate has one fashionable store.",
      },
      {
        id: "d",
        text: "Refuse the hosted offer for those notes. Keep them in the allowed zone on a store the municipality can operate, with metadata, filters, refresh, and deletion.",
      },
    ],
    correctChoiceId: "d",
    distractorNotes: {
      a: "An embedding of private text is a copy. Public-region hosting leaves the allowed zone.",
      b: "A teaching index is for learning. A client store needs an owner, a backup, and a deletion drill.",
      c: "A client who already runs a search cluster does not need that system replaced without a reason.",
    },
  }),
  gateCard({
    cardId: "t67-gate-01",
    topicSlug: "t67",
    clusterId: "ai",
    title: "Teaching file index proposed as production",
    prompt: "May Cedar Quay ship the classroom file index as the client store?",
    explanation:
      "Treat a teaching index as a teaching index. A client store must authenticate writers and searchers, filter on metadata, consume a change feed, isolate tenants, back up or rebuild, delete, sit in the allowed zone, and be operable by a named owner. Files on a laptop fail the first circular change or the first deletion request.",
    nearMiss:
      "Keeping the file index for teaching is right. Shipping it as production is not. Pausing to add a README does not make the laptop store operable.",
    teach: {
      do: "Operate the store the client can run. Wipe the teaching file index from the proof laptop. Name who rebuilds, who watches lag, and who runs deletion.",
      refuse: "Refuse a teaching index in production clothes.",
      evidence: "A stale-index incident, a leftover vector after deletion, or a tenant leak shows the teaching store was never a client store.",
      weak: "A weak engineer demos nearest neighbors from files and calls the index done.",
    },
    difficulty: "core",
    situation:
      "Cedar Quay's proof used a file index on a laptop. The policy desk now needs refresh when a circular changes, tenant isolation from a neighboring municipality, and deletion that includes vectors. The team proposes to ship the laptop file index as production because nearest-neighbor search already works.",
    correct: "refuse",
    criticalIfGo: true,
    why: {
      go: "A teaching file index cannot refresh, isolate tenants, or honour deletion as a client store must.",
      pause: "The production requirements are already named. Waiting does not make the laptop operable.",
      refuse: "Keep the file index for teaching. Run the client store the municipality can operate, with metadata, filters, refresh, tenancy, and deletion.",
    },
  }),
  huntCard({
    cardId: "t67-hunt-01",
    topicSlug: "t67",
    clusterId: "ai",
    title: "Vectors stored without metadata",
    prompt: "Which weak move does this Cedar Quay index note make?",
    explanation:
      "Every vector carries document identity, version, status, audience, site, tenant, and window. A vector without metadata cannot be filtered. Filters apply before candidates reach the answer path, to both keyword and vector lists. A query without a tenant fails closed. Deletion includes the index. A catalog question looks up the catalog row.",
    nearMiss:
      "A filter applied after generation is too late. Hoping the model stays discreet is not a store control.",
    teach: {
      do: "Store metadata with every vector. Filter by audience, status, site, and tenant. Refresh status as well as text. Delete from the index.",
      refuse: "Refuse vectors only, a shared tenant pile, a one-time snapshot embed, and a catalog fact taken from the index.",
      evidence: "A staff page that cannot be withheld, a neighbor's note in a resident query, or a leftover vector after deletion fails the store.",
      weak: "A weak engineer stores vectors without audience and filters later in the prompt.",
    },
    difficulty: "core",
    artifact: {
      kind: "note",
      title: "Cedar Quay index note, draft",
      body: "Store vectors only. Filter in the prompt after generation. Share one index with the neighboring municipality and hope ranking will not leak. Embed Sunday's snapshot and leave status unchanged when Monday's circular arrives. Delete the source row and leave the vectors. Answer is this program open from the nearest leaflet. Keep codes on vectors alone.",
    },
    choices: [
      {
        id: "a",
        text: "The note stores vectors without metadata, shares tenants, skips status refresh, leaves vectors after deletion, and misses catalog and code lookups.",
      },
      { id: "b", text: "The note mentions leaflets, which a vector store should never hold." },
      { id: "c", text: "The note names a neighboring municipality, which tenancy should ignore." },
      { id: "d", text: "The note keeps a program catalog, which retrieval should replace." },
    ],
    correctChoiceId: "a",
    strongerMove:
      "Carry metadata on every vector. Filter both lists before the answer path. Isolate tenants and fail closed without a tenant. Refresh status on circular change. Delete chunks and vectors with the letter. Look program-open up as a catalog row. Keep lexical fields when codes matter.",
  }),
  matchCard({
    cardId: "t67-match-01",
    topicSlug: "t67",
    clusterId: "ai",
    title: "Metadata, refresh, tenancy, and deletion",
    prompt: "Match each Cedar Quay store fact to the infrastructure control.",
    explanation:
      "The document store is the system of record. The index holds vectors, lexical fields, and metadata. Filters withhold staff pages and other tenants. Refresh consumes the feed, including status. Deletion includes the index. Presence in the index is not permission to cite.",
    nearMiss:
      "Search of a superseded circular may still find it for history. Citation refuses it for new work. The store may hold drafts. Citation still refuses them.",
    teach: {
      do: "Name store, metadata, filters, refresh lag, tenancy, zone, backup, and deletion.",
      refuse: "Refuse a stale index, a shared tenant pile, and a deletion that clears only the row.",
      evidence: "A stale hit, a tenant leak, a leftover vector, or a code-query miss changes the store design.",
      weak: "A weak engineer names a vendor and never names the metadata or the deletion path.",
    },
    difficulty: "core",
    pairs: [
      { id: "p1", left: "Public asker searches heating circulars and staff notes", right: "Filter to public audience and in-force status before the answer path" },
      { id: "p2", left: "Monday's circular change retires last month's window", right: "Reindex affected clauses and update status, not only text" },
      { id: "p3", left: "A resident query must not see the neighbor's staff note", right: "Separate collections; a query without a tenant fails closed" },
      { id: "p4", left: "A resident's submitted letter must be removed", right: "Clear the letter store, the chunks, the vectors, and the backup rule" },
    ],
  }),
];
