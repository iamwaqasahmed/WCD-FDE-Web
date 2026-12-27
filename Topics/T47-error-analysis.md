# T47 — Error analysis and controlled improvement

This topic is about **changing one thing and remeasuring**. The decision it trains is: which failure to fix first, and when the second run is allowed.

## 1. What this topic is, and the decision it trains

**Error analysis** names failures from traces. **Controlled improvement** changes one thing, then remeasures on the same held-out slice.

## 2. Why an FDE needs it

Prompt tweaks without a named failure are guesses. A second measured run before the change is theatre.

## 3. Learning objectives

- Name failures from traces.
- Choose one change.
- Remeasure on the same slice.
- Write the improvement plan.

## 4. Prerequisites

[T45 Evaluation](T45-llm-evaluation.md).

## 5. Mental model

Look. Name. Change one thing. Remeasure.

## 6. Decision rules

1. Look at traces.
2. Name the failure.
3. Change one thing.
4. Remeasure on the same slice.
5. Do not claim a win from a different set.

## 7. Foundations at working depth

Failure taxonomy: retrieval, citation, tool, workflow, hallucination, reasoning. Cost of the change.

## 8. Worked example on a parallel case

A retrieval miss is named. The FDE changes the chunk rule only, then reruns the same slice.

## 9. Judgment under client constraints

A workshop vote is not a value model. Evidence decides.

## 10. Where this appears in an FDE engagement

After the first benchmark, and after every later incident.

## 11. Failure modes

- Changing three things.
- New slice for the second run.
- Vote instead of evidence.

## 12. Field checklist

- Failures named.
- One change.
- Same slice.
- Cost recorded.

## 13. Artifact or evidence

An improvement plan with the before and after scores.

## 14. Course lookup

Week 3 Day 04 and Day 05.

## 15. Review, transfer, and further reading

1. Why change only one thing?
2. Why keep the same slice?

Transfer: take one recent failure at work and name the single next change.

Further reading: Hamel Husain on error analysis.

## 16. Instructor slide spine

1. Look at traces.
2. Name the failure.
3. One change.
4. Same slice.
5. Improvement plan.
