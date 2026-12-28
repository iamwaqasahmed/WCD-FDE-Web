# Plan 18 — Information architecture and reading UX

Owns: IA-01 through IA-05. Visual and accessibility repairs are in [19-accessibility-visual.md](19-accessibility-visual.md).

## Goal

A returning student can see where they are, what to do this week, and how Topics, Story, Rehearsal, and Cards relate on a given day.

## Issues and repairs

### IA-01 — No week plan

**Repair:** Add a student home that shows the required path, this week’s morning, optional lookup, and honest remaining work. `/start` recommends a path, not only a first URL. Stop numbering four products as if they were a sequence while calling them independent.

### IA-02 — Name drift

**Repair:** One name per surface. Story, Topics, Rehearsal. Remove Book, Library, Course, Simulation from student chrome. Auth fallback goes to the school home, not `/course`.

### IA-03 — Hidden progress

**Repair:**
- Topics home shows last topic and studied count.
- Story list marks finished sittings. The reader must post completion.
- Cards home shows due, still-learning, and week goal.
- Academy home continues the actual unfinished path, not only rehearsal.

### IA-04 — Lesson URLs

**Repair:** Put days under `/simulation/w01-d01` or add a clear rehearsal breadcrumb. Locked-day recovery must not send the student through `/course`.

### IA-05 — Search

**Repair:** Index topics once. Strip markdown from snippets. Jump to the matching section. Search from inside the reader. Title filter must find T32 when the query is RAG.

## Reader repairs shared with plan 14

- Skim mode for topics.
- Sticky in-page TOC.
- Resume that does not hide the heading under chrome.
- Print stylesheet.
- Notes.

## Acceptance

- A returning student can resume Topics, Story, Rehearsal, and Cards from one home.
- Student chrome uses one name per surface.
- Search for RAG returns T32 and lands on the match.
- Lesson URLs make the rehearsal product obvious.

## Out of scope

Do not redesign Cards table here. That is plan 17.
