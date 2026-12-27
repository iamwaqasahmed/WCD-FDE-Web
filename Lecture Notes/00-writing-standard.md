# Writing standard

This page is the contract for every lecture chapter. Instructors, later slide authors, and anyone revising the book should keep it.

## Voice

Professional textbook English. Complete sentences. Terms defined on first use. No slang, no hype, no "simply" or "just" as a substitute for an explanation. Address the reader as a practitioner who will sit with a client, not as a beginner who needs encouragement.

Healthcare language stays operational. The notes may say that a clinician assigns urgency, that emergency wording is handed to a human, and that the assistant does not triage. They may not give care protocols, diagnosis, or triage advice.

Course laws stay fictional. Real Saudi public institutions may be mentioned only as background, clearly separated from the case, and never as legal advice.

## Chapter anatomy

Every day chapter uses this spine:

1. Field vignette on a parallel case
2. Why this day exists in an FDE engagement
3. Learning objectives
4. Prerequisites, and a statement that the chapter does not cover the lab steps
5. Mental model
6. Decision rules and heuristics
7. Technical foundations at working professional depth
8. Worked example on the parallel case
9. Judgment under client constraints
10. How this appears in Al-Waha, as questions, using only already-released facts
11. Failure modes of weak FDE work, generic, not the day's hidden trap
12. Field checklist
13. Artifact standard for the written piece that day produces
14. If you are also doing the simulation
15. Chapter review, transfer prompt, and further reading

Target length is 8,000 to 11,000 words per morning day chapter. Each day also has an expert companion of 4,000 to 7,000 words. Front matter is shorter. The book should read as one engagement. A morning chapter at this length still teaches a decision. Extra words belong in mechanisms, worked parallel-case evidence, failure modes, and cited public practice. They do not belong in lab steps or Al-Waha answers.

The morning chapter is the book chapter. Deepen it by replacement: cut restated slogans, and spend the recovered words on the day's missing mechanisms. Do not append a second lecture onto a chapter that is already near 11,000 words. The companion carries the remaining 2024–2026 mechanisms, optional tangents, and primary URLs. The companion stays student-safe. It does not solve the simulation.

## Parallel-case rule

Worked examples use a disguised parallel case, not Al-Waha. Same skill, different facts. Families used in this book:

- A port authority waiting-time dashboard
- An insurance claims intake queue
- A factory spare-parts catalog
- A municipal permit desk
- Later chapters may introduce a private clinic group, a logistics control tower, a benefits portal, a regulated insurer, a policy desk, or a two-site private cloud, provided the facts are invented and are not Al-Waha facts

The parallel case may be worked in full. Al-Waha may not.

## Spoiler rule

Student-safe pre-lab notes teach the idea. They never reveal:

- The day's trap
- The gold answer
- Check strings
- Later-day facts
- Lab commands, paste blocks, or solution chapters

Use only facts already public in the case, the syllabus, that day's student background, and earlier finished days. Do not invent Al-Waha counts, hashes, wait figures, prices, F1 scores, or measurements. Do not put watermarks, national ids, attack text, or gold labels in the notes.

Examples the notes must not give away: Day 2 must not say which Al-Waha problems need no model. Day 3 must not answer the working-day question. Day 5 must not write the steering readout. Week 4 Day 5 must not rank the proposal.

## Citation rule

Public sources are summarized, never pasted. Prefer primary pages: Palantir's own role descriptions, Anthropic's agent architecture note, OpenAI's agent and evaluation guides, OWASP LLM Top 10, NIST AI RMF, FHIR and OpenAPI versioning practice, Google SRE, and official Saudi public pages when background is needed. Do not dump copyrighted articles.

## Security rule

Security chapters teach defensive concepts and failure modes. They do not teach payload construction, obfuscation, or bypass methods. The trust boundary is the lesson: user text, letters, retrieved documents, and tool text are untrusted inputs.

## Consistency rule

Course words keep the course meanings in [the concept index](<../Version 02/learning/concept-index.md>) and [the access language list](<../Version 02/case/access_language.md>). Do not import a second vocabulary for claim, request, fact, baseline, zone, in force, or stage gate.

## Depth rule

A chapter is not done if it is a vocabulary list. It must teach a decision: what to do, what to refuse, what evidence would change the decision, and what a weak engineer does instead.

## Modular files

One morning chapter per day, and one expert companion per day. Front matter and back matter stay in their own files. Do not collapse the book into one document. Instructor depth plans stay in `depth-plans/` and stay off the student site.
