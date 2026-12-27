# T36 — Multi-agent systems

This topic is about **when more than one agent helps, and when extra agents only add cost and failure**. The decision it trains is: one workflow, one agent, or an orchestrator with workers.

## 1. What this topic is, and the decision it trains

A **multi-agent system** is more than one model-directed worker, usually with an orchestrator that assigns work. It is not a synonym for "advanced." Extra agents add latency, cost, and places for a write to escape.

The decision: keep one path, or split work, and name the failure surface.

## 2. Why an FDE needs it

The syllabus names multi-agent design. Clients ask for it. Most first production paths do not need it. An FDE who can refuse a multi-agent sketch is protecting the client.

## 3. Learning objectives

- Define orchestrator and worker.
- Name when a split helps.
- Cap cost, steps, and writes.
- Prefer a workflow when the path is known.

## 4. Prerequisites

[T35 Tools, workflows, and agents](T35-tools-workflows-agents.md).

## 5. Mental model

One owner of the user turn. Workers do bounded jobs: retrieve, extract, draft. The orchestrator does not grant a worker a write the catalog does not allow. Shared memory is a store with retention rules, not a chat log that grows forever.

## 6. Decision rules

1. Start with a workflow or a single agent.
2. Split only when jobs have different tools, different data, or different evaluation.
3. One catalog of writes.
4. Cap steps and tokens per worker.
5. Trace every worker.
6. A failing worker must not collapse the user turn into a fabricated answer.

## 7. Foundations at working depth

Patterns: orchestrator/worker, workers-as-tools, parallel reads. Parallel writes to the same record need a lock or a queue. Evaluation scores the whole task and each worker's tool use.

## 8. Worked example on a parallel case

A logistics control tower wants agents for delay explanation, slot lookup, and customer wording. Slot lookup is a tool. Delay explanation is a retrieval over public notices. Wording is a sentence step. One orchestrator with two read tools is enough. Three autonomous agents that can each message the customer are not.

## 9. Judgment under client constraints

A vendor demo of five agents is not a requirement. The FDE writes the non-goal.

## 10. Where this appears in an FDE engagement

Usually after a single-agent path works. Not on day one.

## 11. Failure modes

- Multi-agent as fashion.
- Workers with write tools.
- No shared trace.
- No step cap.

## 12. Field checklist

- Single-path rival considered.
- Worker jobs named.
- Writes centralized.
- Caps set.
- Trace joined.

## 13. Artifact or evidence

A one-page split note: why one path failed, what each worker may do, and the refused design.

## 14. Course lookup

Week 1 Day 04 syllabus. Most rehearsal paths stay single-agent plus workflow.

## 15. Review, transfer, and further reading

1. When should extra agents be refused?
2. Who owns writes?

Transfer: take one multi-agent idea at work and redraw it as a workflow plus tools.

Further reading: Anthropic, *Building effective agents*.

## 16. Instructor slide spine

1. Multi-agent is a split, not a trophy.
2. Start with one path.
3. Orchestrator and bounded workers.
4. Writes stay in one catalog.
5. Control tower example.
6. Refuse fashion.
7. Artifact: split note.
