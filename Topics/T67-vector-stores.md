# T67 — Vector stores and retrieval infrastructure

This topic is about **the store behind retrieval**. The decision it trains is: teaching index versus client store, and how filters, refresh, and tenancy work.

## 1. What this topic is, and the decision it trains

A **vector store** holds embeddings and metadata. A teaching index in files is enough to learn the idea. A client store must filter, refresh, and isolate tenants.

## 2. Why an FDE needs it

The syllabus names vector databases. Clients already run pgvector, a hosted store, or a search cluster. The FDE uses what the client can operate.

## 3. Learning objectives

- Separate embedding, index, and metadata.
- Apply metadata filters.
- Refresh on document change.
- Isolate tenants.

## 4. Prerequisites

[T32 RAG](T32-rag.md), [T33 Permission-aware retrieval](T33-permission-aware-retrieval.md).

## 5. Mental model

The store returns candidates. Permission and in-force filters still apply.

## 6. Decision rules

1. Store metadata with every vector.
2. Filter by audience, status, and tenant.
3. Refresh when a document changes.
4. Prefer the store the client can run.
5. Deletion includes the index.

## 7. Foundations at working depth

pgvector, hosted vector DBs, hybrid search. Tenancy. Backup of the index.

## 8. Worked example on a parallel case

A permit corpus uses metadata filters for public versus staff. A circular change reindexes the affected clauses.

## 9. Judgment under client constraints

A new hosted vector DB may violate residency. The FDE uses the allowed store.

## 10. Where this appears in an FDE engagement

Retrieval day and deletion day.

## 11. Failure modes

- No metadata.
- Stale index.
- Shared tenant index.
- Deletion skips the index.

## 12. Field checklist

- Metadata.
- Filters.
- Refresh.
- Tenancy.
- Deletion.

## 13. Artifact or evidence

An index note: store, metadata, filters, refresh, tenancy.

## 14. Course lookup

Week 3 Day 03. Week 4 Day 01.

## 15. Review, transfer, and further reading

1. Why must metadata travel with the vector?
2. What happens when a document changes?

Transfer: name the store a client could actually operate.

Further reading: pgvector docs; client architecture standard.

## 16. Instructor slide spine

1. Teaching index versus client store.
2. Metadata.
3. Filters.
4. Refresh.
5. Tenancy.
6. Index note.
