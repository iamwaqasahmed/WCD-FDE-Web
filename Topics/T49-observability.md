# T49 — Observability for AI systems

This topic is about **seeing latency, errors, tool failures, and cost**. The decision it trains is: what the board must show, and why CPU is not an AI incident board.

## 1. What this topic is, and the decision it trains

**Observability** is the ability to reconstruct what happened from traces, metrics, and logs. An AI board shows tool failures, token cost, and drift, not only CPU.

## 2. Why an FDE needs it

A fluent failure leaves no CPU spike. Without a trace, a bad-answer ticket is unsolvable.

## 3. Learning objectives

- Join traces, metrics, and logs.
- Watch tool failures and cost.
- Detect drift.
- Reconstruct an incident from telemetry.

## 4. Prerequisites

[T48 Deployment](T48-deployment-release.md), [T35 Agents](T35-tools-workflows-agents.md).

## 5. Mental model

One request, one trace. Spans for retrieval, model, and tools. SLIs for latency, errors, and tool failures.

## 6. Decision rules

1. Trace the request.
2. Count tool failures.
3. Count tokens and cost.
4. Watch drift: hours, criteria, clinic, or the client's equivalent.
5. Default GenAI capture is metadata unless the client allows more.
6. Shadow traffic must not change the user reply.

## 7. Foundations at working depth

OpenTelemetry. SLI/SLO. Cache invalidation when a document changes. Override rate.

## 8. Worked example on a parallel case

A hours cache survives a circular change. Users see yesterday's hours. The board that only shows CPU misses the incident.

## 9. Judgment under client constraints

Privacy rules may forbid logging prompt text. The FDE logs metadata and tool names.

## 10. Where this appears in an FDE engagement

Incident day and operations.

## 11. Failure modes

- CPU-only board.
- No tool-failure count.
- Stale cache.
- Prompt text in a public log.

## 12. Field checklist

- Traces on.
- Tool failures counted.
- Cost counted.
- Drift named.
- Cache invalidation tied to document change.

## 13. Artifact or evidence

A dashboard note and an incident timeline reconstructed from telemetry.

## 14. Course lookup

Week 4 Day 02.

## 15. Review, transfer, and further reading

1. Why is CPU not enough?
2. What should drop a cache?

Transfer: name the three signals your current board lacks.

Further reading: OpenTelemetry; Google SRE SLOs.

## 16. Instructor slide spine

1. Trace one request.
2. Tool failures.
3. Cost.
4. Drift.
5. CPU is not the incident.
6. Timeline from telemetry.
