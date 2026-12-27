# T45 — LLM, RAG, and agent evaluation

This topic is about **proving the system works, and naming how it fails**. The decision it trains is: which slice, which failure, and whether a judge may be trusted.

## 1. What this topic is, and the decision it trains

An **evaluation** is a repeatable score on a named set. For models, answers are not deterministic. For agents, the trajectory matters. An uncalibrated judge is not evidence. An average that hides a slice is not a ship decision.

## 2. Why an FDE needs it

OpenAI FDE success includes evaluations the customer can rerun. Anthropic's 2026 eval note separates task, trial, transcript, and outcome.

## 3. Learning objectives

- Build a golden set.
- Score slices.
- Name failures.
- Calibrate judges.
- Grade trajectories and outcomes.

## 4. Prerequisites

[T16 Baselines](T16-baselines-measurement.md), [T32 RAG](T32-rag.md), [T35 Agents](T35-tools-workflows-agents.md).

## 5. Mental model

Look at traces. Name the failures. Change one thing. Remeasure on the same held-out slice.

## 6. Decision rules

1. Hold out the slice.
2. Name failure types.
3. Calibrate any judge against human labels.
4. Grade state and trajectory.
5. Report cost with quality.
6. A second run waits until the change is real.

## 7. Foundations at working depth

Retrieval failure versus generation failure. Tool-choice errors. Wilson intervals for small slices. Pre-registered experiments.

## 8. Worked example on a parallel case

A permit assistant scores well on average. The rural slice fails citations. The FDE names the slice and does not ship on the average.

## 9. Judgment under client constraints

A sponsor wants one accuracy number. The FDE reports slices.

## 10. Where this appears in an FDE engagement

Proof scoring, evaluation week, and every later change.

## 11. Failure modes

- Uncalibrated judge.
- Average only.
- No held-out slice.
- Sentence grading.

## 12. Field checklist

- Golden set.
- Slices.
- Failure names.
- Judge calibration.
- Cost beside quality.

## 13. Artifact or evidence

A benchmark report with slices, failures, and the next change.

## 14. Course lookup

Week 1 Day 05. Week 3 Day 04 and Day 05.

## 15. Review, transfer, and further reading

1. Why must a judge be calibrated?
2. Why can an average hide a broken path?

Transfer: name one slice your current metric hides.

Further reading: Anthropic, Demystifying evals for AI agents, 2026; Hamel Husain and Shreya Shankar on evals.

## 16. Instructor slide spine

1. Eval is a rerunnable score.
2. Slices.
3. Named failures.
4. Judges need calibration.
5. Trajectory and outcome.
6. Benchmark report.
