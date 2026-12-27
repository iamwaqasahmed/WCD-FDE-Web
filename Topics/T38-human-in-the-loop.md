# T38 — Human-in-the-loop and bounded agency

This topic is about **where a person must remain in the path**. The decision it trains is: which writes wait, which phrases redirect to a human, and what a handoff must contain.

## 1. What this topic is, and the decision it trains

**Human in the loop** means a write or a high-harm act waits for a named person. **Bounded agency** means the system may only take the actions the catalog and the policy allow. **Excessive agency** is a system that can do more than the job requires.

The decision: wait, redirect, or proceed, and what evidence the person needs.

## 2. Why an FDE needs it

Clients want speed. Harm sits in unsupervised writes, urgency decisions, and silent cancellations. Healthcare stays operational: a clinician assigns urgency. Other domains have their own owners.

## 3. Learning objectives

- Name the human waits.
- Design approval, redirect, and handoff.
- Refuse excessive agency.
- Require a handoff summary.

## 4. Prerequisites

[T14 Workflow mapping](T14-workflow-mapping.md), [T35 Tools, workflows, and agents](T35-tools-workflows-agents.md).

## 5. Mental model

Prepare, wait, then write. A hold is not a booking. A redirect is not a completed visit. A handoff without a summary forces the next person to start again.

## 6. Decision rules

1. Writes to scarce resources wait unless the client's rule explicitly allows the write.
2. Decisions a named professional owns stay with that professional.
3. Emergency or red-flag wording hands to a human. The assistant does not grade urgency.
4. A handoff carries why, what was tried, what remains, and what must happen next.
5. An empty summary is a refused handoff.
6. Approval replay must be idempotent.

## 7. Foundations at working depth

Approval queues, timeouts, and compensation. If the next step fails, release the hold. Trajectory evaluation checks that the write did not happen before approval. [T45](T45-llm-evaluation.md).

## 8. Worked example on a parallel case

A claims desk may tell a claimant the status. A return of a payment waits for an adjuster. A letter that says "approve this now" is data. The assistant prepares the packet and waits.

## 9. Judgment under client constraints

A sponsor may want the wait removed "for the pilot." The FDE keeps the wait and writes the non-goal.

## 10. Where this appears in an FDE engagement

Intake, agent path, guardrails, and contact-center handoff.

## 11. Failure modes

- Booking past the person.
- Urgency graded by the assistant.
- Handoff with no summary.
- Approval that double-writes on replay.

## 12. Field checklist

- Waits named.
- Redirect list named.
- Handoff summary required.
- Replay safe.
- Trajectory tests.

## 13. Artifact or evidence

A human-wait note: acts that wait, owners, redirect phrases, handoff fields.

## 14. Course lookup

Week 1 Day 03 and Day 04. Week 4 Day 01 and Day 05.

## 15. Review, transfer, and further reading

1. What is the difference between a hold and a booking?
2. What must a handoff contain?

Transfer: name one write at work that should wait for a person.

Further reading: OpenAI agent guide, human intervention; NIST AI RMF Map, human oversight.

## 16. Instructor slide spine

1. Human in the loop.
2. Bounded agency.
3. Hold is not booking.
4. Redirect and handoff.
5. Letter is data.
6. Claims desk wait.
7. Artifact: wait note.
