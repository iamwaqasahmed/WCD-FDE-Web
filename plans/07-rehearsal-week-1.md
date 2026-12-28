# Plan 07 — Rehearsal Week 1

Owns: W1-01 through W1-05. Follows the paste ban in [06-assessment-integrity.md](06-assessment-integrity.md).

## Goal

Week 1 must make the student arrive, measure, choose, build a thin slice, and defend a readout. The student writes the graded files.

## Day repairs

### Day 1 — Arrival

**Now:** Setup is broken (plan 04). Pipeline is already green. Interview questions are pasted. Access-request lines are printed. Floor speakers are forbidden.

**Repair:**
- Keep setup, then require the student to run the provided pipeline and read the result.
- Access request: give the fields, not the four passing lines. Check least privilege, not only non-empty values.
- Interviews: student writes questions. See [11-interviews-discovery.md](11-interviews-discovery.md).
- Add one floor speaker or a watch task. Do not stop at medical director and DPO.
- Knowledge: student sentences, reviewed or rubric-graded.

### Day 2 — Baselines and approach

**Now:** Student runs provided baseline scripts. Memo chapter prints the passing rows.

**Repair:**
- Student writes or completes the query that produces the baseline.
- Memo: blank rows. Check families, clocks, and refused options. Do not print the passing cells.
- Keep the trap that a sponsor figure is a claim.

### Day 3 — Intake worker

**Now:** Chapter lists every bug and pastes `worker.py`.

**Repair:**
- Keep the failing shell and the acceptance cases.
- Student repairs idempotency, calendar, duplicate, and dead-letter behavior.
- Check runs the worker. It does not search for a docstring the chapter printed.
- In-flight note must describe a rule the worker actually stores.

### Day 4 — Agent

**Now:** Three finished scripts are pasted. The model is a rule walker.

**Repair:**
- Student writes tool choice, schema, and memory rules against the failing shell.
- If the day is a rule agent, say so. Do not call it a live language model.
- Check scenario state, not pasted comments.

### Day 5 — Score and readout

**Now:** Agent, diagram, readout, and knowledge are pasted. Steering is a printed question list.

**Repair:**
- Student runs the suite, names the failures, and writes the readout.
- Diagram must be drawn or authored by the student. Render mermaid or stop requiring a picture the site cannot show.
- Steering: student answers the questions. A token scan is not a readout. See plan 20 for human review if available.
- Individual lab must not be a paste of `safety.redirect`.

## Acceptance

- Week 1 can be passed only by writing the graded files.
- Day 1 interview questions are student-authored.
- Day 5 readout is student-authored and checked for the ask, the evidence, and the refusal.
- Day maps and student copies describe the same work.

## Out of scope

Hosted runtime is plan 04. Interview engine rewrite is plan 11.
