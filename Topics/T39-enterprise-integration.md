# T39 — Enterprise APIs and system integration

This topic is about **connecting to the systems the client actually runs**. The decision it trains is: build, configure, or extend; and how to diagnose a failure that sits on a system boundary.

## 1. What this topic is, and the decision it trains

**Integration** is making two systems exchange a fact without losing identity, clock, or meaning. The client rarely has one clean API. The FDE chooses whether to build a connector, configure an existing product, extend a platform, or change the process with no new software.

## 2. Why an FDE needs it

Bloomberry's posting analysis put integrating systems and APIs among the top FDE responsibilities. A demo that assumes a clean REST API dies on the first nightly file.

## 3. Learning objectives

- Map systems of record and interfaces.
- Choose build, configure, extend, or no new software.
- Diagnose across boundaries.
- Write an integration note.

## 4. Prerequisites

[T08 API contracts](T08-http-api-contracts.md), [T19 Systems of record](T19-systems-of-record.md), [T10 Networking](T10-linux-networking.md).

## 5. Mental model

Each interface has an owner, a clock, a contract, and a failure mode. The FDE stands on the boundary and asks which side holds the fact.

## 6. Decision rules

1. Name the system of record.
2. Prefer configure or extend when the product already does the job.
3. Build a connector only when the boundary requires it.
4. Do not promise a live capability the interface cannot confirm.
5. Diagnose with traces and contracts, not with guesses about "the API."

## 7. Foundations at working depth

Sync patterns: request/response, webhook, poll, file drop. Auth, pagination, rate limits, retries. Tolerant reader: ignore unknown fields, fail on a missing required fact. Versioning. Idempotent writes.

## 8. Worked example on a parallel case

A permit desk has a modern status API and an inspections system that only drops a nightly file. The FDE offers live status and queued inspection updates. The FDE does not promise a live inspection slot.

## 9. Judgment under client constraints

IT may forbid a new inbound port. The design uses the allowed path. Procurement may own the vendor API. The FDE names the dependency.

## 10. Where this appears in an FDE engagement

After the thin slice, when real systems arrive, and again at handover.

## 11. Failure modes

- Assuming one clean API.
- Promising live data from a nightly file.
- No owner on the boundary.
- Silent field drops.

## 12. Field checklist

- Systems named.
- Contracts named.
- Clocks named.
- Build/configure/extend decision written.
- Failure modes written.

## 13. Artifact or evidence

An integration note: systems, contracts, clocks, owners, refused promises.

## 14. Course lookup

Week 2 Day 01 and Day 02. Week 4 Day 05.

## 15. Review, transfer, and further reading

1. When should the FDE configure rather than build?
2. Why must a nightly file change the promise?

Transfer: map two systems at work and the fact that must cross.

Further reading: Hohpe and Woolf, *Enterprise Integration Patterns*; Fowler, Tolerant Reader.

## 16. Instructor slide spine

1. Integration is a boundary.
2. Build, configure, extend, or no new software.
3. System of record.
4. Live API versus nightly file.
5. Permit desk example.
6. Integration note.
