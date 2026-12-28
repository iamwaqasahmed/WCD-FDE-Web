# Plan 14 — Topics library structure

Owns: TOP-01 through TOP-07.

## Goal

The library must be a usable lookup and study path. It must not pretend to be the course, and it must not ship a cyclic catalog.

## Issues and repairs

### TOP-01 and TOP-06 — Prerequisite graph

**Now:** Catalog copies every ID mentioned in section 4, including later topics and neighbors. 77 of 79 topics sit in one cycle. T01 lists P01, T02, T03, T04. T46↔T68 and C05↔C06 still cycle in section 4.

**Repair:**
- Catalog prerequisites come only from section 4 required bullets.
- Neighbors, later topics, and optional help stay out of the Prerequisites column.
- Break T46↔T68 and C05↔C06.
- Give the library three honest roots: P01, P02, and T01, or the roots the rewritten section 4 actually has.
- Add a topological study order.

**Files:** `Topics/00-catalog.md`, each topic section 4, `Topics/course-map.md`.

### TOP-02 — Unmapped foundations

**Now:** T05, T06, T09, T10, T15, T20, T22, T29, T36, T39, and T69 have no course day, while later mapped topics require some of them.

**Repair:** Either map those topics onto the mornings that need them, or stop saying the course map is the path. Week 1 Day 1 must not open T43 and T57 before their real prerequisites.

### TOP-03 — Template and word-count rails

**Now:** Core topics sit on 4,500–7,500. Several files stop at 7,500 or 4,500. Every topic opens with the same two sentences.

**Repair:**
- Drop length as a quality target.
- Keep a short spine: decision, worked evidence, failure, artifact.
- Cut repeated claim/request/fact liturgy after the first profession topics.
- Rewrite for working depth: mechanisms, numbers, files, and failure traces.

The rewrite standard belongs here. Cluster briefs are in [15-topics-clusters.md](15-topics-clusters.md).

### TOP-04 — Reader

**Repair:** See also [18-site-ia-ux.md](18-site-ia-ux.md).
- Skim mode: decision, rules, failure modes, checklist, artifact.
- Sticky TOC with H3s and current section.
- Hash jumps that clear sticky chrome.
- Find-in-topic.
- Notes beside the transfer prompt.
- Glossary terms linked from the prose.

### TOP-05 — Prep is reading

**Repair:** P02 must include a real terminal exercise, or stop saying the reader can print the Python version after reading. Route “need the floor” to the machine floor, not only P01.

### TOP-07 — Lecture-first map

**Repair:** Course map follows the new spine. Remove “the lecture chapter still comes first.”

## Acceptance

- Catalog graph has a start node and no 77-topic cycle.
- Catalog prerequisites match section 4 required bullets.
- A reader can skim T01 without scrolling 24 screens of full study.
- Prep claims match what the pages make the reader do.
- Course map does not point at archived lectures.

## Out of scope

Do not rewrite every cluster in this file. Use plan 15.
