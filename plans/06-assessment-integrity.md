# Plan 06 — Assessment integrity

Owns: ASM-01 through ASM-13.

## Goal

A pass must mean the student did the day’s work. It must not mean the student pasted the chapter, opened GitHub, or typed the printed knowledge lines.

`Version 02/instructional/remaining-issues.md` currently treats guided replacement as settled. This plan reverses that decision.

## Issues and repairs

### ASM-01 and ASM-11 — Paste-the-finished-file

**Now:** From Week 1 Day 3 the chapter states the miss and gives the file. Recovery says paste again. Do not repair by hand.

**Repair:**
- Remove finished-file Replace blocks as the pass path.
- Give a failing shell, the acceptance rule, and a check that grades behavior.
- Allow the student to debug. Keep a hint ladder that does not print the solution.
- Keep a worked example on a parallel case, not the Al-Waha answer.

Week-by-week lab redesign lives in plans 07–10. This plan sets the rule those plans must follow.

### ASM-02, ASM-12, ASM-13 — Public solutions

**Repair:**
- Move `Solution_Copy`, trainer notes, facilitator maps, and grader gold out of the public student repo, or make the student repo private and ship a student-only tree.
- Stop deploying `Solution_Copy` into the web runtime if the files API can ever serve it.
- Stop linking `Solution_Copy` from finish pages.
- After a pass, show a comparison the student cannot have opened on Day 1.

### ASM-03 — Weak pass oracle

**Repair:** Checks return structured pass/fail. The site must not treat any stdout containing `passed` as success. Hide neither the miss nor the command that failed.

### ASM-04 and ASM-06 — Answers in student chapters

**Repair:** Remove finished knowledge sentences from finish pages. Grade knowledge with a human, a rubric, or a held-out key the student cannot see. Make the knowledge UI tell the truth about what is scored.

### ASM-05 — Practice seed only

**Repair:** Keep `practice` for learning. Grade at least one held-out `assessment` profile, or a daily variant, before calling a day passed. Do not publish the exam seed in the learner manual.

### ASM-07 — Token rubrics

**Repair:** Replace must-mention scans with artifact rubrics: required sections, refused claims, evidence pointers, and a reviewer or a structured checker that can fail a fluent wrong page.

### ASM-08 and ASM-09 — Ungraded surfaces

**Repair:** Predictions can stay formative. Topics, Story, and Cards must not be described as assessment. If a surface claims a decision was learned, collect a produced artifact.

### ASM-10 — Syllabus weights

**Repair:** Either compute the syllabus components, or stop citing them. Do not imply a 25% real-client grade until plan 13 exists.

## Acceptance

- A student cannot pass Week 1 Day 3 by pasting a chapter fence.
- A public clone does not contain the answer key.
- `/api/files` cannot download a later finish chapter before unlock.
- Day pass uses structured check results.
- Finish pages do not print the knowledge answers.
- At least one graded path uses a world the student has not already memorized.

## Out of scope

Do not write the new Week 1–4 labs in this file. Do not build the capstone here.

## This pass

- Day pass now requires a structured `chk-… passed.` line.
- Site checks grade `practice` first, then a held-out `assessment` profile for runnable work. Practice stays the learning world.
- `/api/files` and `/api/solution` refuse a locked day.
- Finish pages no longer print knowledge answers or `Solution_Copy` paths.
- Week 1 Day 3 no longer offers a finished-file paste as the pass path.
- The course mirror no longer copies `Solution_Copy`.
- Later-day paste labs remain for plans 07–10.
- A public GitHub clone still contains `Solution_Copy` until that tree is removed in a commit, or the repository is made private.
