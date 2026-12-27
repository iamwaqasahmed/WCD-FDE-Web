# T52 — Incidents, runbooks, and operating ownership

This topic is about **leaving a path the client can run when something breaks**. The decision it trains is: who is on call, what the runbook says, and when the incident is closed.

## 1. What this topic is, and the decision it trains

An **incident** is a break in the promised service. A **runbook** tells an operator what to do. Ownership names a person, not "the original builder."

## 2. Why an FDE needs it

Handover fails when only the FDE can restore service.

## 3. Learning objectives

- Reconstruct an incident from telemetry.
- Write a runbook.
- Name the model version and replacement path.
- Name the owner.

## 4. Prerequisites

[T49 Observability](T49-observability.md), [T48 Deployment](T48-deployment-release.md).

## 5. Mental model

Detect, contain, restore, learn. The runbook is for the operator who was not in the build.

## 6. Decision rules

1. Lead with impact.
2. Name start, detection, change, action, recovery.
3. Runbook includes rollback.
4. Name model version, drift watch, and replacement if the provider retires the model.
5. "Call the builder" is not an operating model.

## 7. Foundations at working depth

SLO window. Postmortem without blame. Escalation path.

## 8. Worked example on a parallel case

Hours stay stale after a circular. The runbook says drop the cache on `document.changed`, confirm the citation, and page the named owner.

## 9. Judgment under client constraints

The client may have no night rota. The FDE writes the gap as an open risk.

## 10. Where this appears in an FDE engagement

Incident day and handover.

## 11. Failure modes

- No owner.
- Runbook that assumes the builder.
- No model-version line.

## 12. Field checklist

- Timeline.
- Runbook.
- Owner.
- Rollback.
- Model version.

## 13. Artifact or evidence

Incident timeline and runbook.

## 14. Course lookup

Week 4 Day 02 and Day 05.

## 15. Review, transfer, and further reading

1. What must a runbook contain?
2. Why is "call the builder" a failed handover?

Transfer: write the owner of one service at work.

Further reading: Google SRE postmortems and on-call.

## 16. Instructor slide spine

1. Incident.
2. Timeline from telemetry.
3. Runbook.
4. Owner.
5. Model version.
6. Handover bar.
