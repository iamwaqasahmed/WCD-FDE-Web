# T55 — Threat modeling and security review

This topic is about **drawing trust boundaries before go-live**. The decision it trains is: which flows cross a boundary, and what evidence the security reviewer needs.

## 1. What this topic is, and the decision it trains

**Threat modeling** names assets, boundaries, and abuse cases. A **security review** asks for evidence, not a slogan. Security starts at design.

## 2. Why an FDE needs it

The FDE sits across from the client's security team. A late review is a delayed gate.

## 3. Learning objectives

- Draw trust boundaries.
- Name data flows.
- Prepare an evidence pack.
- Escalate what is outside personal authority.

## 4. Prerequisites

[T53 AI security](T53-ai-security.md), [T43 Hybrid environments](T43-hybrid-environments.md).

## 5. Mental model

What are we protecting, from whom, across which boundary, with which control.

## 6. Decision rules

1. Draw boundaries at design.
2. Recheck on every build loop.
3. Approve before go-live.
4. Evidence over assertion.
5. Escalate.

## 7. Foundations at working depth

Data-flow diagram. STRIDE as a prompt list, not a ritual. CISO questions: identity, secrets, logs, residency, deletion, incident.

## 8. Worked example on a parallel case

A permit assistant sends public leaflet text to a public model and keeps applicant files private. The review pack shows the boundary.

## 9. Judgment under client constraints

The reviewer may require a control the first design skipped. The FDE changes the design.

## 10. Where this appears in an FDE engagement

Design, deploy, and privacy day.

## 11. Failure modes

- Review after go-live.
- No diagram.
- No evidence.

## 12. Field checklist

- Diagram.
- Flows.
- Controls.
- Residual risk.
- Approver.

## 13. Artifact or evidence

Security evidence pack.

## 14. Course lookup

Week 4 Day 01. Also Week 1 Day 05 design note.

## 15. Review, transfer, and further reading

1. When does security start?
2. What does a reviewer need?

Transfer: draw the trust boundary of one system at work.

Further reading: OWASP threat modeling; NIST AI RMF.

## 16. Instructor slide spine

1. Security starts at design.
2. Trust boundary.
3. Data flows.
4. Evidence pack.
5. Permit assistant boundary.
6. Approve before go-live.
