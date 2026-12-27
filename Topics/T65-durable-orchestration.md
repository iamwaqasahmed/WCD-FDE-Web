# T65 — Durable workflow orchestration

This topic is about **long-running work that must survive a crash, a wait, and a retry**. The decision it trains is: custom worker, or a durable engine.

## 1. What this topic is, and the decision it trains

**Durable orchestration** keeps workflow state outside a single process. Human waits, retries, and compensation survive a restart. Temporal, Step Functions, and Durable Functions are professional analogs. A custom worker can be enough for a thin slice.

## 2. Why an FDE needs it

Intake that stops for a person cannot live only in memory. A crash must not lose the approval.

## 3. Learning objectives

- Name durable state.
- Design waits, retries, and compensation.
- Choose custom worker versus engine.
- Keep idempotency.

## 4. Prerequisites

[T35 Workflows](T35-tools-workflows-agents.md), [T40 Events](T40-events-idempotency.md).

## 5. Mental model

The workflow store is the system of record for in-flight work.

## 6. Decision rules

1. Persist state.
2. Wait durably for a person.
3. Retry safely.
4. Compensate a failed later step.
5. Choose an engine when many long workflows must be operated.

## 7. Foundations at working depth

Sagas. Holds. Timeouts. Dead letters. Engine versus custom worker trade-off.

## 8. Worked example on a parallel case

A claim waits two days for an adjuster. The process restarts. The wait is still there.

## 9. Judgment under client constraints

The client may forbid a new engine. A durable table can still hold the wait.

## 10. Where this appears in an FDE engagement

Intake day and failover day.

## 11. Failure modes

- In-memory wait.
- Retry that double-writes.
- No compensation.

## 12. Field checklist

- State stored.
- Wait durable.
- Idempotent retry.
- Compensation named.

## 13. Artifact or evidence

A workflow note: states, waits, retries, compensation.

## 14. Course lookup

Week 1 Day 03. Week 4 Day 04.

## 15. Review, transfer, and further reading

1. Why must a human wait be durable?
2. When is an engine worth it?

Transfer: name one wait at work that currently lives in someone's inbox only.

Further reading: Garcia-Molina sagas; vendor docs for Temporal or Step Functions as analogs.

## 16. Instructor slide spine

1. Durable state.
2. Human wait.
3. Retry and compensation.
4. Custom worker versus engine.
5. Claim wait example.
6. Workflow note.
