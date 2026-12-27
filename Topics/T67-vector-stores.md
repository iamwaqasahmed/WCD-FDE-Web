# T67 — Vector stores and retrieval infrastructure

This topic is about **the store behind retrieval**. The decision it trains is: teaching index versus client store; how metadata, filters, refresh, tenancy, and deletion work; and what evidence would change the store choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **vector store** holds embeddings and metadata so a searcher can propose nearest chunks. An **embedding** is a vector used for nearness. A **teaching index** in files is enough to learn the idea. A **client store** must filter, refresh, isolate tenants, survive backup, and honour deletion. pgvector, a hosted vector database, and a search cluster with vector fields are professional analogs. The FDE uses what the client can operate.

The decision this topic trains has four parts.

1. **Which store.** Teaching files, the client's existing search cluster, pgvector beside the operational database, or a hosted store the residency rule allows.
2. **What travels with the vector.** Metadata: document identity, version, status, audience, site, tenant, window. A vector without metadata cannot be filtered.
3. **How the store stays honest.** Filters before candidates reach the answer path. Refresh when a document changes. Tenant isolation. Deletion that includes the index. Backup of the index or a rebuild plan.
4. **What evidence would change the choice.** A residency ruling. A client operate constraint. A stale-index incident. A tenant leak. A deletion that left vectors behind. A corpus whose codes need lexical search beside vectors.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "We have a vector database" is a claim until filters, refresh, tenancy, and zone can be pointed at. **In force** means a document whose status, dates, and site make it the rule today. The store may hold drafts and superseded pages. Citation still refuses them. [T33](T33-permission-aware-retrieval.md) carries permission and citation. This topic carries the infrastructure those controls need.

The topic is done when a later reader can see the store, the metadata, the filters, the refresh path, the tenancy rule, and the deletion path.

## 2. Why an FDE needs it

A forward deployed engineer leaves a retrieval path the client can run. The syllabus names vector databases. Clients already run pgvector, a hosted store, or a search cluster. An FDE who replaces a working client store with a fashionable hosted database can violate residency, operate burden, or both.

[T32](T32-rag.md) builds the retrieval path: ingest, chunk, embed, search, fuse, cite, refresh. This topic is the store under that path. Without metadata, the filter cannot withhold a staff page. Without refresh, search still ranks yesterday's circular. Without tenancy, one client's vectors sit in another client's candidate list. Without deletion, a person remains in the index after the row is gone. [T54](T54-privacy-deletion.md) carries deletion across stores. The index is one of those stores.

Week 3 Day 03 is citation. Week 4 Day 01 is deletion and security. Both mornings fail if the store is a pile of vectors with no metadata.

A weak engineer embeds a snapshot once, stores vectors without audience, and calls the index done. A professional engineer stores metadata with every vector, filters, refreshes, isolates tenants, and deletes from the index.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Separate embedding, index, metadata, and the document store.
2. Distinguish a teaching index from a client store.
3. Store metadata with every vector.
4. Apply filters for audience, status, site, and tenant.
5. Refresh on document change, including status as well as text.
6. Isolate tenants.
7. Prefer the store the client can run, inside the allowed zone.
8. Include the index in deletion and in backup or rebuild.
9. Keep hybrid search possible: lexical fields beside vectors.
10. Produce an index note a later operator can follow.

## 4. Prerequisites

Read these topics first.

- [T32 — Retrieval-augmented generation](T32-rag.md). The retrieval path. This topic is the store that path searches.
- [T33 — Permission-aware retrieval and citation](T33-permission-aware-retrieval.md). Filters and citation. The store must carry the metadata those filters need.

Useful neighbors: [T25](T25-documents-bilingual.md) for issued text versus search copy; [T19](T19-systems-of-record.md) for the document store as the system of record; [T43](T43-hybrid-environments.md) for zone of embeddings; [T54](T54-privacy-deletion.md) for deletion; [T20](T20-data-quality-pipelines.md) for feeds; [T51](T51-cost-capacity.md) for embedding batch cost.

You should already be able to separate a claim, a request, and a fact, and to treat a document as in force only when status, dates, and site make it the rule today.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **document store**. Bodies, versions, statuses, audiences. The system of record for the rule.

The second object is the **embedding**. A vector copy of a chunk, used for nearness. A vector is also a copy of the source text. Restricted text stays in the required zone.

The third object is the **index**. Vectors plus lexical fields plus metadata. The searcher scores this object. Presence in the index is not permission to cite.

The fourth object is the **metadata**. Identity, version, status, audience, site, tenant, window, and the handle a citation can open.

The fifth object is the **filter**. Audience, in-force status, site, tenant. Applied before candidates reach the answer path. Applied to lexical and vector lists.

The sixth object is the **refresh**. Snapshot, then change feed. Status updates as well as text. Named lag.

The seventh object is the **tenancy and deletion boundary**. One tenant's vectors stay out of another tenant's candidates. Deletion removes the person's chunks from the index, the store, and backups according to the client's rule.

```text
document store (system of record)
        |
chunk + metadata
        |
embed in the allowed zone
        |
index: vector + lexical + metadata
        |
filter by asker, status, tenant
        |
candidates  ->  citation controls (T33)
        |
feed updates status and text
        |
deletion includes the index
```

The store returns candidates. Permission and in-force filters still apply. A high score is a ranking.

## 6. Decision rules

Use these rules when a retrieval design, a vendor, or a deletion request asks which store to run.

**Rule 1. Store metadata with every vector.** Weak move: vectors only, filter later in the prompt.

**Rule 2. Filter by audience, status, and tenant.** Weak move: search the whole pile, then hope the model stays discreet.

**Rule 3. Refresh when a document changes.** Update status as well as text. Weak move: a one-time snapshot embed.

**Rule 4. Prefer the store the client can run.** Weak move: a new hosted database the platform team cannot operate.

**Rule 5. Keep embeddings in the zone the source text requires.** Weak move: embed private letters in a public region.

**Rule 6. Isolate tenants.** Weak move: one shared index with a hope that ranking will not leak.

**Rule 7. Deletion includes the index.** Weak move: delete the row, leave the vectors.

**Rule 8. Keep a rebuild or backup plan.** Weak move: an index nobody can restore.

**Rule 9. Keep lexical fields when codes matter.** Weak move: vectors only, then miss a part code.

**Rule 10. Treat a teaching index as a teaching index.** Weak move: ship the classroom file index as the client store.

**Rule 11. Name the lag.** Weak move: "near real time" with no feed and no clock.

**Rule 12. Write the index note.** Weak move: a vendor name as the design.

Evidence that would change the choice includes a residency ruling, an operate constraint, a stale hit, a tenant leak, a leftover vector after deletion, and a code-query miss. A leaderboard embedding score leaves client filters unchanged.

## 7. Foundations at working depth

### 7.1 Teaching index versus client store

A teaching index in files lets a learner see chunks, vectors, and scores. It is the right object for learning nearness. A client store must also:

- Authenticate writers and searchers.
- Filter on metadata.
- Consume a change feed.
- Isolate tenants or departments.
- Back up or rebuild.
- Delete.
- Sit in the allowed zone.
- Be operable by a named owner.

Shipping the teaching index is a refused production design.

### 7.2 Embedding, index, metadata

Keep three nouns apart.

| Noun | Job |
| --- | --- |
| Embedding | Vector for nearness. A copy of the chunk. |
| Index | Searchable set of vectors, lexical fields, and metadata. |
| Metadata | Fields filters and citations need. |

An embedding model choice is a finding choice. Metadata is a control choice. A better embedding cannot repair missing audience.

### 7.3 Metadata that must survive chunking

Carry at least: document identity, version, chunk handle, status, audience, site, tenant, effective window, and authorization. [T32](T32-rag.md) cuts chunks on structure. If the split drops audience, the store cannot filter. OWASP's public RAG guidance treats access control as travelling with every chunk.

### 7.4 Filters

Filters run on the store query, not after generation. Post-filtering a top-k list can empty a page the asker was allowed to see, because staff pages occupied the top. Prefer filtered search. Apply the same eligibility filter to lexical and vector lists before fusion. [T33](T33-permission-aware-retrieval.md) carries the citation decision after candidates return.

### 7.5 Refresh and freshness

Ingest a snapshot, then consume the change feed. When a circular is superseded, update status. When a clause changes, re-embed the affected chunks. When a document is deleted, delete its chunks. Name the allowed lag. A skipped feed is a silent return to the snapshot.

For bilingual pages, search may use a normalized copy. Citation uses the official issued text. [T25](T25-documents-bilingual.md) carries that split. The index stores both, labeled.

### 7.6 Tenancy

A **tenant** is a client, a department, or another isolation boundary the ruling names. Isolation options include separate indexes, separate collections, or mandatory tenant filters that fail closed. A shared index with an optional filter is a leak waiting for a missing predicate. Test that tenant A cannot retrieve tenant B's chunk, including through logs and backups.

Internal government departments may be tenants even inside one authority. [C02](C02-sdaia-pdpl.md) is background. The client's classification remains the rule.

### 7.7 Store choices the client can operate

| Store | When it fits |
| --- | --- |
| Teaching files | Learning the idea |
| pgvector | Client already runs PostgreSQL; corpus fits; operate skill exists |
| Existing search cluster with vectors | Client already operates search; hybrid is natural |
| Hosted vector database | Residency and operate allow it; client accepts the vendor |
| Local store on a restricted site | Air-gap or private zone; no phone-home |

Prefer the store the client can run. A new hosted store may violate residency. Stop and ask for the ruling.

### 7.8 Hybrid search infrastructure

Codes and rare identifiers often need BM25 or another lexical ranker. Paraphrase and bilingual nearness often need vectors. The store, or a pair of stores, must support both lists. [T32](T32-rag.md) fuses by rank. This topic requires the infrastructure to return both lists with metadata.

### 7.9 Backup, rebuild, and deletion

An index is derived data. Google SRE's public writing treats derived data as rebuildable from the system of record, with a named lag. Backup the index or document the rebuild. Deletion must reach the index, the embedding cache, and backups according to the client's rule. [T54](T54-privacy-deletion.md) carries the full deletion map. A person who remains in the index is not deleted.

### 7.10 Zone of embeddings

Embeddings of private letters stay in the private zone. A public embedding API is a copy. Vendor telemetry can be a copy. [T43](T43-hybrid-environments.md) follows copies. The index note names the embedding zone.

### 7.11 Operate

Name who rebuilds, who watches lag, who rotates credentials, and who runs deletion. An index with no owner is a teaching object in production clothes.

### 7.12 Healthcare stays operational

When the client is clinical, patient letters and staff notes stay in the allowed zone and audience. Retrieval of a criteria document is an operational citation. A clinician assigns urgency. Give no care protocol.

### 7.13 Embedding jobs as batch work

Embedding is a batch job with a zone, a quota, and a cost. Re-embedding a whole corpus on every clause change may miss the lag budget. Re-embed the affected chunks. Record the embedding model identity. A silent model swap changes nearness and can stale the evaluation. [T51](T51-cost-capacity.md) carries cost. The index note names the embedding model and the zone.

### 7.14 Approximate search settings

Approximate nearest neighbor search trades recall for latency. Name the setting. A teaching exact search is not the production setting. A production setting that misses the right chunk is a finding failure. [T32](T32-rag.md) carries retrieval evaluation. The store must be able to run the setting the evaluation scored.

### 7.15 Logs of retrieval

Retrieval logs can contain chunk text. Those logs are copies. Keep them in the allowed zone. Do not log staff text into a public telemetry path. Deletion may need to reach logs according to the client's rule. [T54](T54-privacy-deletion.md).

### 7.16 Authorization to write the index

Only a named writer identity updates the index. A shared admin key on a laptop is a refused identity. The feed consumer is a workload identity. [T11](T11-cloud-containers-cicd.md) and [T42](T42-identity-sso.md) carry identity. The index note names who may write.

### 7.17 Evaluation of the store

Score retrieval on a held-out question set: did the eligible chunk enter the candidate list, did the filter withhold the staff page, did a superseded circular stay out of new-work citation. A leaderboard score on a public corpus is not this client's store evaluation. [T45](T45-llm-evaluation.md).

### 7.18 Teaching index versus client store

A teaching index in files is enough to learn embedding, metadata, and filters. A client store must survive refresh, tenancy, backup, and deletion. Prefer the store the client can operate: pgvector on a database they already run, a search cluster they already staff, or a hosted store their residency rule allows.

### 7.19 Metadata travels with the vector

Every vector carries audience, status, tenant, document version, and the clock of the source. A vector with no metadata cannot be filtered. A filter applied after generation is too late.

### 7.20 Refresh and lag

When a circular changes, the affected clauses are re-embedded and the old vectors are retired. Name the lag the desk can tolerate. A stale index that still cites a superseded leaflet is a retrieval failure. [T32](T32-rag.md).

### 7.21 Tenancy and zone

A shared index across tenants fails closed: a query without a tenant does not search. Embeddings are copies. They stay in the allowed zone. [T43](T43-hybrid-environments.md).

### 7.22 Deletion

Deletion includes the index, the embedding cache, and any backup the client's rule names. Clearing the source row alone is not done. [T54](T54-privacy-deletion.md).

### 7.23 Hybrid search

Keyword search and vector search answer different misses. Hybrid search with reciprocal rank fusion is a public pattern. Filters apply to both lists. [T32](T32-rag.md).

### 7.24 Healthcare stays operational

Patient letters stay in the allowed audience and zone. Give no care protocol.

### 7.25 The store the client can operate

A teaching index in files is enough to learn embedding, metadata, and filters. A client store must survive refresh, tenancy, backup, and deletion. Prefer pgvector on a database the client already runs, a search cluster the client already staffs, or a hosted store the residency rule allows.

Every vector carries audience, status, tenant, document version, and the source clock. Filters apply before the answer path, to both keyword and vector lists. A query without a tenant fails closed.

When a circular changes, re-embed the affected clauses and retire the old vectors. Name the lag. Embeddings are copies and stay in the allowed zone. Deletion includes the index.

When the client is clinical, patient letters stay in the allowed audience and zone. Give no care protocol.

Name who rebuilds, who watches lag, who rotates credentials, and who runs deletion. An index with no owner is a teaching object in production clothes.

### 7.26 Hybrid search and stale indexes

Keyword search and vector search miss different cases. Hybrid search with reciprocal rank fusion is a public pattern. Filters apply to both lists. A stale index that still cites a superseded leaflet is a retrieval failure. Refresh on document change, including status change, not only text change. [T32](T32-rag.md).

Deletion includes the index, the embedding cache, and backups the client's rule names. [T54](T54-privacy-deletion.md).

### 7.27 Operate the index

Name the store, the metadata fields, the filters, the refresh lag, the tenant rule, the zone, and the deletion path. Prefer the store the client can run. A teaching index is for learning. A client index needs an owner, a backup, and a deletion drill. A stale or shared-tenant index is a failed store.

### 7.28 Teaching index versus production store

Learn on a file index. Operate on the store the client can run. Metadata, filters, refresh, tenancy, zone, and deletion are production requirements. A teaching index in production clothes will fail the first circular change or the first deletion request.

### 7.29 Index note

The index note names store, metadata, filters, refresh lag, tenancy, zone, backup, and deletion. The client must be able to operate that store. A circular change reindexes affected clauses. A deletion request clears the index. A query without a tenant fails closed.

### 7.30 Production store

The production store holds metadata with every vector, filters by audience and tenant, refreshes on change, stays in the allowed zone, and is cleared on deletion. The client can operate it. A teaching index is not that store.

### 7.31 Metadata, filters, and a circular change

Every stored vector carries audience, status, tenant, document version, and the source clock. A public asker's query filters to public, in-force clauses before the answer path. A staff query uses the staff audience. A query with no tenant fails closed. Filters apply to keyword hits and vector hits. A filter applied after generation is too late.

When a circular is superseded, the affected clauses are re-embedded, the old vectors are retired, and the lag is named. A stale index that still cites the old leaflet is a retrieval failure, even if the sentence is fluent. Deletion of a person clears the index, the embedding cache, and any backup the client's rule names. [T33](T33-permission-aware-retrieval.md) and [T54](T54-privacy-deletion.md).

A teaching index in files can prove the filter idea. It cannot prove tenancy, backup, or a deletion drill. The client store is the one operators can rebuild, watch, and clear. Name those owners in the index note. A shared index across tenants is a failed store. A query without a tenant does not search. Refresh includes status change, not only text change. A superseded circular that remains searchable is a stale index. The deletion drill clears the index, not only the source row. Embeddings are copies and stay in the allowed zone. An index with no owner is unfinished production. Prefer the store the client can operate, rebuild, watch, and clear. A teaching index remains a teaching index. The production store has an owner. A query without a tenant fails closed. Refresh on circular change, including status change, not only text change. Name the lag.

The index note names the store, the filters, the refresh lag, and the deletion owner.

## 8. Worked example on a parallel case

Cedar Quay is an invented municipality. The policy desk answers from heating circulars in Arabic and English, public leaflets, and staff operations notes. A program catalog holds which programs are open. The invented facts belong to Cedar Quay.

The teaching week used a file index. The client store is the municipality's existing search cluster, which already holds lexical fields, plus pgvector beside the operational database for a smaller staff corpus. A vendor offers a hosted vector database in a public region. Applicant-related notes may not leave the municipal private zone. The hosted offer is refused for those notes.

Every chunk carries document identity, version, status, audience, site, and window. Public askers filter to public audience and in-force status. Staff askers may see staff notes. A circular change on Monday reindexes the affected clauses and updates status on last month's circular. Search of a superseded circular may still find it for history. Citation refuses it for new work.

A catalog question looks up the catalog row. The index is not the system of record for "is this program open."

Tenancy: Cedar Quay and a neighboring invented municipality must not share an index. Separate collections. A test asks a Cedar Quay resident question and confirms the neighbor's staff note cannot appear.

Deletion: when a resident's submitted letter must be removed, the letter store, the chunks, the vectors, and the backup rule are all on the deletion list. The teaching file index is wiped from the laptop used in the proof.

The index note names store, metadata, filters, refresh lag, tenancy, zone, deletion, and owner.

## 9. Judgment under client constraints

A new hosted vector database may violate residency. Use the allowed store.

A client may already run Elasticsearch or another search cluster. Add filters and refresh. Do not replace a working operate path without a reason.

A restricted site may have no hosted option. Run a local store. Design offline install.

A corpus of part codes may need lexical search first. Vectors alone will miss.

When the client is clinical, keep patient text in the allowed zone and audience. Give no care protocol.

Legal deletion questions stay with the client's DPO. The index note can list stores. It cannot invent a ruling.

## 10. Where this appears in an FDE engagement

This topic appears on retrieval day, on deletion day, when a vendor proposes a vector database, and whenever an index must be operated after the author leaves.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha indexes, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask which store they can operate, which metadata exists, how refresh runs, how tenants are isolated, and whether deletion includes the index.

## 11. Failure modes

**No metadata.** Filters cannot run.

**Stale index.** Snapshot never consumed the feed.

**Status left behind.** Text updated, superseded flag forgotten.

**Shared tenant index.** A missing predicate leaks.

**Deletion skips the index.** The person remains in vectors.

**Teaching index shipped.** Files on a laptop as production.

**Public embed of private text.** Zone forgotten.

**Vectors only.** Codes miss.

**Post-filter only.** Eligible pages empty.

**No rebuild plan.** Index loss is permanent.

**Hosted store against residency.** Fashion over zone.

**Catalog fact from the index.** The row was the system of record.

A weak engineer demos nearest neighbors. A stronger engineer shows metadata, filters, refresh, tenancy, and deletion.

## 12. Field checklist

1. Document store named as system of record.
2. Client store named, teaching index kept for teaching.
3. Metadata on every vector.
4. Filters for audience, status, site, tenant.
5. Same filter on lexical and vector lists.
6. Snapshot plus feed.
7. Status updated as well as text.
8. Lag named.
9. Tenancy tested.
10. Embedding zone named.
11. Deletion includes the index.
12. Backup or rebuild plan.
13. Lexical fields kept when codes matter.
14. Owner named.
15. Index note written. When the client is clinical, patient text stays in zone and audience.

## 13. Artifact or evidence

The learner should be able to produce an **index note**: store, metadata, filters, refresh, tenancy.

**Must contain.** Store choice and operate reason. Zone. Metadata fields. Filter list. Refresh path and lag. Tenancy rule and test. Lexical plus vector, if both are needed. Deletion path. Backup or rebuild. Owner.

**Must not claim.** That a teaching file index is the client store. That a high score is permission. That deletion of a row deletes the vectors. That a hosted default region is the allowed zone.

**Traceability.** A later operator can take a changed circular, find the refresh, take a resident question, see the filter, and take a deletion request, see the index on the list.

## 14. Course lookup

Open this topic when a morning uses a vector store, an index, metadata filters, refresh, tenancy, or deletion of embeddings.

| Day | Why this topic |
| --- | --- |
| Week 3 Day 03 | Retrieval becomes a citation path over an index. T32 and T33 sit beside it. |
| Week 4 Day 01 | Deletion and security include the index. T54 sits beside it. |
| Week 3 Day 02 | Hours-like facts stay on retrieval. The store must refresh. |
| Weeks 5 and 6 | A real client may already run a store. Use what they can operate. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What decision does this topic train?
2. How do embedding, index, and metadata differ?
3. Why must metadata travel with the vector?
4. What happens when a document changes?
5. Why is a teaching index not a client store?
6. How should tenants be isolated?
7. Why must deletion include the index?
8. When does pgvector fit?
9. Why keep lexical fields?
10. Why can a hosted store be refused?
11. What evidence would change the store choice?
12. What must an index note contain?
13. What must it not claim?
14. Where do catalog facts stay?

### Transfer prompt

Name the store a client at work could actually operate. List the metadata a filter would need. Leave confidential clause text in the store that holds it.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- pgvector documentation, public background.
- OWASP RAG Security Cheat Sheet and LLM08 vector weaknesses, public background.
- Google SRE, derived data, public workbook.
- Course anchors: [T32](T32-rag.md), [T33](T33-permission-aware-retrieval.md), [T43](T43-hybrid-environments.md), [T54](T54-privacy-deletion.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Teaching index versus client store.
2. **Three nouns.** Embedding, index, metadata.
3. **Metadata.** Audience, status, tenant, version.
4. **Filters.** Before the answer path. Both search lists.
5. **Refresh.** Feed. Status as well as text. Named lag.
6. **Tenancy.** Fail closed.
7. **Zone.** Embeddings are copies.
8. **Deletion.** The index is on the list.
9. **Cedar Quay.** Public versus staff filters. Circular change reindexes.
10. **Client operate.** Prefer the store they can run.
11. **Refuse.** Vectors without metadata. Snapshot forever.
12. **Artifact.** Index note.
13. **Neighbors.** T32, T33, T43, T54.
14. **Course lookup.** Week 3 Day 03. Week 4 Day 01. Lecture first. Lab after.
