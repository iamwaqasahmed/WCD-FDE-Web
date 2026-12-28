# Plan 04 — Hosted runtime, Day 1 setup, and the first hour

Owns: RUN-01 through RUN-16.

## Goal

A student who clicks Start Day 1 must either finish Day 1, or be told immediately that this host cannot grade the rehearsal and given a working local path.

## Decision

**B. Local-only rehearsal.** The public hosted site can show mornings. Check, interview, prepare, and steering stay off the hosted player. Completing the rehearsal requires the local install with Python 3.12.

A hosted lab is out of this pass. Vercel still has no sandbox, no durable work disk, and no shipped grader.

## Decision recorded

The hosted offer is reading. The finishable rehearsal is local.

## Issues and repairs

### RUN-01, RUN-02, RUN-05, RUN-06, RUN-07 — Hosted dead end

**Now:** `/api/runtime` reports `checksAvailable: false`. Prepare, interview, check, and steering return 403. Day 2 stays locked. The lesson player hides the warning until a click fails.

**Repair for B:**
- Put the hosted warning on home, `/start`, Day 1, and every doing step.
- Disable Ask, Prepare, Run checks, and steering on the hosted player.
- Do not lock Day 2 behind a check the host cannot run if the offer is reading-only. If days stay locked, say the hosted site cannot complete the rehearsal.
- Give the local path: clone the correct repo, Python 3.12, `npm run dev`.

**Repair for A:**
- Ship `problem_simulation` to the runner.
- Persist work off the Vercel ephemeral disk.
- Probe for Python 3.12 instead of treating “not Vercel” as “checks available.”
- Keep the 180-second check budget only inside a sandbox.

### RUN-03 and RUN-04 — Wrong clone and wrong folder

**Now:** Day 1 setup clones `https://github.com/iamwaqasahmed/FDE-AI-Screening-Platform.git` and looks for `Week 01` beside `problem_simulation`. This product lives under `Version 02` in `WCD-FDE-Web`.

**Repair:** Point setup at the real repository and the real course folder. If the public student repo must stay private later, give a download that matches the lesson paths.

**Files:** `Version 02/Week 01/Day 01/Student_Copy/01-setup.md`, later setup chapters, `Version 02/learning/README.md`.

### RUN-08 and RUN-09 — Missing grader and split Vercel flags

**Repair:** One hosted-runtime function. Use it in `runtime.ts`, `hosted.ts`, and `python.ts`. If checks are meant to run, the grader must be on the machine that runs them.

### RUN-10 and RUN-11 — Windows path

**Repair:**
- Website runner must try `python`, then `py -3.12`, then `py`.
- Setup must mention the Microsoft Store stub, PowerShell error text, quoting paths with spaces, OneDrive Documents, and `py -3.12` when several Pythons exist.
- Pin the interpreter the checks actually use.

### RUN-12 — Dead setup links

**Repair:** Render `https://` markdown links as real links. Add copy buttons for clone and check commands.

### RUN-13, RUN-15, RUN-16 — Docker and deploy honesty

**Repair:** Say whether Docker is required for the local site, the rehearsal, or neither. If Week 2 claims deploy, either start a container or stop saying the assistant is deployed. Fix the Day 4 Dockerfile `CMD` if a real image is required.

### RUN-14 — Pre-Day-1 spoilers

**Repair:** Move gold, truth, planted defects, and approach families out of the learner manual. Keep them in facilitator folders.

## Acceptance

- A hosted guest who opens Day 1 sees the runtime truth before Step 2.
- Hosted doing controls do not 403 after inviting a click, unless option A is live and checks actually run.
- A new student who follows Day 1 setup lands in this course, not the old module repo.
- A Windows student can run Day 1 checks with the interpreter the site uses.
- The learner manual does not print later-day answers.

## Out of scope

Do not redesign Week 1 labs here. That is plan 07.
