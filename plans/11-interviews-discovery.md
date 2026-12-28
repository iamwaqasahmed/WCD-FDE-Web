# Plan 11 — Interviews and discovery

Owns: DISC-01 through DISC-09.

## Goal

Discovery must reward a real question, a follow-up, and reconstructable notes. A keyword tree that fails T13’s own method cannot be the interview system.

## Issues and repairs

### DISC-01 and DISC-03 — Keyword matcher

**Now:** `matching.py` scores shared stems. A miss reprints the opening line. “Walk me through the last referral…” fails. “Would you use AI for clinical urgency…” succeeds.

**Repair:**
- Replace stem matching with a question interpreter that can handle past-instance walks, follow-ups, and leading questions.
- A good T13 question must be able to surface a fact.
- A weak hypothetical must not open the tree just because it contains the goal words.
- After a persona mentions a draft, “Has the draft been signed?” must continue that thread.

### DISC-02 — Pasted and prewritten questions

**Repair:**
- Day 1: student writes the questions. Do not print the winning lines.
- Later days: do not ship filled `*.questions.txt`. If a day has no interview, remove the interview claim.
- Notes are written from the transcript. Do not paste `ciso.notes.md`.

### DISC-04 and DISC-07 — Notes grading

**Repair:**
- Require metadata, quotations, kind, and at least the facts the day needs.
- Two dummy rows must fail.
- Spoken sentences stay claims until a held file supports them. Week 4 must not reverse that rule.

### DISC-05 — Watching the work

**Repair:** Add at least one watch task in Week 1: a floor instance, a workaround, and nouns the speaker did not volunteer. T13’s companion method must appear in the rehearsal.

### DISC-06 and DISC-09 — Later checks and the web player

**Repair:**
- If a day claims an interview, the check re-runs it or grades a saved transcript.
- Mount the interview step on every day that requires an interview.
- Hosted player follows plan 04: either interviews run, or the step is not offered.

### DISC-08 — Tokenizer

**Repair:** Handle hyphens (`no-show`), simple morphology, and Arabic questions if the case is bilingual. Tell the student when a thirteenth question is dropped.

## Acceptance

- A student who uses a T13 past-instance question can surface a Day 1 fact.
- Day 1 does not print the winning questions.
- Notes with two dummy rows fail.
- Every interview day has a working interview path on the supported runtime.
- Week 4 notes do not mark unsupported speech as fact.

## Out of scope

Live human actors are plan 20. This plan repairs the simulated interview so it stops punishing the method the topics teach.
