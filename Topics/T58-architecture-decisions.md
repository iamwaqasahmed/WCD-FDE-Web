# T58 — Architecture, design notes, and decision records

This topic is about **pictures and notes that stand alone**. The decision it trains is: what was chosen, what was refused, and what a later reader can see without the author.

## 1. What this topic is, and the decision it trains

An **architecture diagram** shows named elements, labeled arrows, zones, and the human step. A **design note** says why this design won. An **ADR** records one decision, its context, and its consequences.

## 2. Why an FDE needs it

A later designer must act without the author. A diagram with unlabeled arrows is not a handover.

## 3. Learning objectives

- Draw a standalone diagram.
- Write goals and non-goals.
- Record alternatives.
- Keep the diagram matched to the note.

## 4. Prerequisites

[T17 Scoping](T17-scoping-sow.md), [T43 Hybrid environments](T43-hybrid-environments.md).

## 5. Mental model

C4-style zoom. Audience-appropriate. The human step is visible.

## 6. Decision rules

1. Title states type and scope.
2. Legend and labeled arrows.
3. Zones and trust boundaries.
4. Non-goals are real exclusions.
5. Alternatives name what was refused.

## 7. Foundations at working depth

Google design docs. Nygard ADRs. C4 model.

## 8. Worked example on a parallel case

A permit design note refuses live inspection booking at the file-only site and shows the human approval on the diagram.

## 9. Judgment under client constraints

A future state the design will not build does not appear as if it exists.

## 10. Where this appears in an FDE engagement

Proof readout, deploy, and proposal.

## 11. Failure modes

- Unlabeled arrows.
- No human step.
- No refused alternatives.

## 12. Field checklist

- Diagram stands alone.
- Design note complete.
- ADR for the hard choice.

## 13. Artifact or evidence

Diagram, design note, and one ADR.

## 14. Course lookup

Week 1 Day 05. Week 4 Day 05.

## 15. Review, transfer, and further reading

1. What must a diagram contain?
2. What is a non-goal?

Transfer: redraw one system at work with zones and the human step.

Further reading: C4 model; Michael Nygard ADRs; Google design docs.

## 16. Instructor slide spine

1. Standalone diagram.
2. Human step.
3. Zones.
4. Design note.
5. ADR.
6. Refused alternatives.
