# DAY PLAN — Week 1 Day 05

**File under review:** `Lecture Notes/Week 01/Day 05.md`  
**Task:** student-safe background research for a later rewrite. This plan does not edit files. It does not write the Al-Waha steering readout, the Al-Waha design note, the Al-Waha diagram, the Al-Waha trace note, or answers to the Al-Waha questions.

**Chapter under review:** *Week 1 Day 5 — Midpoint review: score the proof, draw the human step, ask for a decision.* Current length: **6,262 words**. Writing-standard target: **4,000 to 6,500 words**. The chapter already sits near the top of that band. Depth has to replace thin sentences. It cannot be added as a second book.

---

## 1. Score

**Overall: 64 / 100.** The chapter is a competent lecture skeleton. It is not yet at the professional depth the book’s own sources page, artifact catalog, and Day 01 / Day 04 chapters already assume.

| Criterion | Score | What the current chapter does | What is missing |
| --- | --- | --- | --- |
| Chapter anatomy | 9 / 10 | All fifteen spine sections are present. | Section 7 is titled “Technical foundations.” Day 04 uses “at working professional depth.” |
| Parallel-case rule | 8 / 10 | Qasr Rolling Mill is invented, fully worked, and distinct from Al-Waha. | The mill readout is complete enough to teach the method. Keep that. Do not migrate mill sentences onto Al-Waha. |
| Spoiler rule | 8 / 10 | Al-Waha appears as questions. The readout is not written. | A later rewrite must not import answers from the Day 05 student words page or reading page. Those pages are lab procedure. They are not lecture sources. |
| Decision teaching | 7 / 10 | Score, name, draw, refuse, ask. The rules are usable. | The professional *why* is thin. A practitioner cannot yet see C4 zoom, Google non-goals, BLUF, or PMI gate outcomes. |
| Technical foundations | 5 / 10 | Scenario, outcome, trajectory, timeout, race, idempotency, zones, trust boundary, design note, DPIA, triage. | The section is a glossary. It does not teach a decision at working depth. |
| Communication depth | 4 / 10 | “The readout asks for a decision.” “After the first page…” | BLUF, Minto, and SCQA are named on `sources.md` and absent from the chapter. |
| Architecture depth | 4 / 10 | Catalog bar: title, legend, named elements, labeled arrows, human step, zones, trust boundary. | C4 is named on `sources.md` and absent from the chapter. The catalog bar is C4 notation restated without the zoom model. |
| Design-note depth | 5 / 10 | Goals, non-goals, alternatives, open questions. | Google design-doc anatomy, Ubl’s non-goal test, and Nygard’s “what would change the decision” are unused. |
| Stage-gate depth | 6 / 10 | A gate is an approval, not a meeting. A working proof leaves a privacy gate open. | PMI’s phase-gate definition, Stratton’s meeting-versus-gate distinction, and Cooper’s go / kill / hold / recycle outcomes are unused. |
| Will-not-build depth | 6 / 10 | Non-goal versus negated wish. Clinician owns urgency. | Amazon’s “decide what not to build,” ISO 29148 verifiability, and the owner-of-the-decision test need a full teaching pass. |
| Named-failure depth | 6 / 10 | Timeout, race, fail closed, stable labels. | SRE deadlines, monitoring of observable events, Hamel/Shankar failure taxonomy, and OpenAI trace inspection are only hinted in further reading. |
| Scenario-grading depth | 6 / 10 | Outcome and trajectory. Write the rule before scoring. Keep the runner’s trace. | OpenAI’s “approval before an action,” vibe-eval anti-pattern, and regression of yesterday’s cases need a professional pass. “Held-out slice” is used loosely. |
| Consistency with Day 01 / Day 04 | 6 / 10 | Claim / request / fact, zones, human wait, trajectory. | Day 04 opens with the healthcare disclaimer and a stronger “this chapter does not cover the lab” statement. Day 05 is thinner at the top. |
| Further reading | 4 / 10 | Palantir, Anthropic, OpenAI, Google SRE, NIST. | The day’s actual professional sources — C4, Google design docs, Minto, PMI, Amazon working backwards, Nygard, Hamel — are listed in `sources.md` and missing here. Week 3 Day 05 already cites Google design docs and Amazon. Day 05, where those artifacts first appear, does not. |
| Length discipline | 8 / 10 | 6,262 words, inside the 4,000–6,500 band. | A rewrite that merely appends professional essays will break the writing standard. |
| Healthcare language | 8 / 10 | Urgency stays with a clinician. Red-flag phrase is a handoff. No care protocol. | Add the Day 04-style disclaimer at the chapter opening. Cite WHO autonomy as background, not as a protocol. |

**Score in one sentence.** The chapter already knows the Friday habit. It does not yet teach that habit at the depth a mixed government cohort needs before it draws, writes, and briefs.

---

## 2. What already works, and must be kept

Keep the Qasr Rolling Mill vignette, the Friday steering questions on the mill, and the full mill worked example. The parallel-case rule allows the mill to be worked in full. That example is the lecture’s proof that the method can be shown without solving Al-Waha.

Keep the four mental pictures: scoreboard of named cases, failure with a name, path with a person in it, decision request. They are the right objects.

Keep the decision rules that already match the course frames: score yesterday’s cases first; grade outcome and trajectory; name the failure; timeout leaves the write unmade; one remaining unit produces one reservation; the human step stays on the named write; a red-flag phrase is a handoff; will-not-build is a real exclusion; an in-force document beats a wish; the readout asks for a decision; stop at the gate you are actually in; write the condition that would change the decision.

Keep the Al-Waha section as questions. The current fifteen questions are the right shape. A rewrite may sharpen them. It may not answer them.

Keep the failure modes of weak FDE work. They are generic, which is what the writing standard asks. Do not convert them into the day’s hidden trap.

Keep the field checklist as a review habit, not as lab procedure.

Keep the artifact standard for diagram, design note, readout, and trace note. Deepen it. Do not replace it with Al-Waha gold sentences.

Keep the bridge into `Version 02/Week 01/Day 05/Student_Copy`, starting at `00-background.md`.

Keep the transfer prompt about the reader’s own organization.

Keep the Week 2 Day 1 bridge: sign-in, a new interface spec, booking waits. The midpoint habit still holds.

---

## 3. Gaps

### Gap A — The book’s own sources page is ahead of this chapter

`Lecture Notes/sources.md` already lists, under discovery and communication:

- Barbara Minto, Pyramid Principle. Answer first.
- Amazon Working Backwards / PR-FAQ. Decide what not to do.
- PMI stage-gate language. A gate is a decision at a phase boundary.
- Google design docs. Goals, non-goals, alternatives.
- Michael Nygard, architecture decision records.
- C4 model. Diagrams that stand alone.

Day 05 is the morning those artifacts first appear. The chapter never names C4, Minto, BLUF, Google design docs, PMI, Cooper, Amazon, or Nygard. Further reading stops at Palantir, Anthropic, OpenAI, Google SRE, and NIST. That is a citation-rule miss and a depth miss.

### Gap B — Section 7 is a vocabulary list

The writing standard’s depth rule is explicit: a chapter is not done if it is a vocabulary list. It must teach a decision: what to do, what to refuse, what evidence would change the decision, and what a weak engineer does instead.

Current Section 7 defines scenario, outcome grading, trajectory grading, evaluation set, held-out slice, trace, citation, mock, timeout, fail closed, race, idempotency, human step, zone, residency, trust boundary, workflow, agent, design note, observability, steering committee, DPIA, triage, and red-flag phrase. Most of those definitions are correct. Few of them force a decision.

A rewrite of Section 7 should keep every course term and add the professional practice that makes the term operational.

### Gap C — Scenario grading is asserted, not taught as a professional eval

The chapter says grade outcome and trajectory, write the rule before scoring, keep the runner’s trace, and treat a mock as a named world. That is the course habit.

The professional literature adds four moves the chapter still under-teaches:

1. OpenAI’s agent-evaluation guide: inspect the trace for the right tool, the right arguments, and **approval before an action**. Then turn observed failures into repeatable tests. Run the same cases before and after a change.
2. OpenAI’s evaluation best practices: define the objective and the metric before the run. Treat “it seems like it’s working” as a vibe-based eval, which is an anti-pattern.
3. Hamel Husain: look at the traces. A product eval is not a model leaderboard. Log the path, then read it.
4. Hamel Husain and Shreya Shankar: error analysis produces a **failure taxonomy**. A mood sentence is not a taxonomy. A named failure is the first stable category a later reader can find again.

The current chapter also uses “held-out slice” as if Day 05 were already Week 3. On this morning the honest object is a **scored scenario set**. A held-out slice is a portion kept back so the team cannot tune to every case. Teach the distinction. Do not claim that today’s mill set, or today’s Al-Waha set, is a held-out machine-learning split.

### Gap D — Named failures lack SRE and taxonomy practice

The chapter correctly says a timeout is a tool call that does not return, fail closed means the risky write stays unmade, and a race is two actors contending for one remaining resource.

Google SRE adds the operational meaning:

- A timeout is an observable event. Record it.
- RPC deadlines exist so a caller does not wait forever and so a late reply is not treated as success.
- Retrying a write after an unknown outcome can duplicate the write. Idempotency is the companion habit.
- Monitoring is useful when the event is actionable. A named failure on a trace row is that kind of event.

Stripe’s idempotent-request documentation is the public engineering source for “doing the same write twice must not create a second object.” Day 03 already taught replay. Day 05 needs the race and the timeout to sit beside that habit: one remaining resource, one write; a missing offer, no write.

A named failure also needs a **stable label**, a **row**, a **world after the run**, and a **behavior the proof actually took**. “Some issues with the scheduler” fails all four tests.

### Gap E — The diagram bar is C4 without C4

The artifact catalog already requires a title that states type and scope, a legend, named elements, labeled arrows, the human step, zones and trust boundaries, and audience-appropriate zoom. That list is almost the C4 notation page and the C4 review checklist.

Simon Brown’s C4 model supplies the missing professional frame:

- Diagrams fail when notation is unexplained, relationships are unlabeled, generic terms such as “business logic” are used, acronyms are unexplained, and levels of abstraction are mixed.
- A diagram should stand alone.
- Zoom is the point. A system-context diagram is for everybody, including non-technical readers. A container diagram shows applications and data stores. Component and code diagrams are later zooms. Most teams need context and container. Day 05 needs a steering zoom, not a class diagram.
- People are first-class elements. A coordinator or a storekeeper is a person on the picture, not a footnote.
- Every diagram has a title that states type and scope, and a key that explains the notation.
- Every line is unidirectional and labeled with intent. “Uses” is too weak.
- A deployment diagram is a different picture, for a later environment. Drawing Week 2 deployment on a Week 1 proof picture is a future-state error.

The chapter currently says “audience-appropriate zoom” and never teaches how to choose the zoom. That is the C4 gap.

### Gap F — The design note is a heading list

The catalog requires context and scope; goals and non-goals; the design; alternatives considered; security, privacy, and observability; open questions. That list is Google’s design-doc anatomy, plus the course’s observability habit.

Malte Ubl’s “Design Docs at Google” supplies the missing tests:

- A design doc records trade-offs. An implementation sketch is not a design.
- Context and scope are objective background facts, kept short.
- Non-goals are things that could reasonably have been goals and were explicitly chosen not to be. “The system shouldn’t crash” is the published counter-example.
- Alternatives considered is one of the most important sections, because it answers the design a reader is already wondering about.
- Cross-cutting concerns — security, privacy, observability — are short, required, and easy to forget.
- A one-to-three-page mini design doc is legitimate for a thin proof. Length is not the bar. Trade-offs are the bar.
- If the doc is an implementation manual with no alternatives, the team should have written the program.

Nygard’s architecture decision record adds the handover test: a later reader who cannot see the forces, the decision, and the consequences will either blindly keep a stale choice or blindly reverse it. The catalog already says alternatives name what was refused and what would change the answer. Teach that as ADR practice.

### Gap G — The readout is not yet BLUF / Minto

The catalog says an executive proposal, and earlier readouts as rehearsal, must let a reader state the ask, the cost, and what will not be done after the first page.

The professional sources:

- U.S. Army Regulation 25-50: put the main point at the beginning — bottom line up front — and use the active voice. The reader should understand the correspondence in a single rapid reading.
- Barbara Minto, Pyramid Principle: lead with the governing thought, support it with a small number of non-overlapping reasons, and put evidence under each reason. The introduction can use Situation, Complication, Question, Answer. The Answer is the ask.
- A steering committee is a senior audience. They need the decision, the evidence, the refused options, and the open gate. A technical dump fails competency 7.

The current chapter says “the readout asks for a decision” and “after the first page.” It never teaches how to put the ask first, how to mark a claim, how to cite a person or a document on each heading, or how a cost of waiting is stated without inventing a number.

### Gap H — Stage gates are defined, not sourced

The course definition is already correct: a stage gate is a required approval on the path from idea to go-live. A Friday meeting can discuss a gate. Naming a risk, or showing a working proof, leaves a privacy assessment or a go-live approval where it was.

PMI’s lexicon defines a phase gate as a review at the end of a phase in which a decision is made to continue, to continue with modification, or to end. Ray Stratton’s PMI paper is the cleanest public statement that a gate review may look like a status meeting and is a different object: meetings are periodic and led by the project manager; gates sit at phase transitions and produce authorization, rework, delay, or cancellation. Cooper’s Stage-Gate language adds go, kill, hold, and recycle.

The lecture should teach that professional distinction, then send the student to the client’s own gate document. The cluster names its gates. The lecture notes teach the habit. The day’s packet names the gate. That sentence is already in the engagement lifecycle. Day 05 should reuse it and stop.

### Gap I — Will-not-build is taught once, not as strategy

The chapter already has the right test: “The system should not crash” is a negated wish. “This proof will not assign clinical urgency; a clinician owns that decision” is a non-goal.

Deepen it with three public practices:

1. Google design docs: non-goals are reasonable goals that were chosen not to be goals.
2. Amazon working backwards: the process exists as much to decide what not to build as to decide what to build. Alignment on refusals is a feature.
3. ISO/IEC/IEEE 29148: a requirement, including a non-goal written as a requirement, should be necessary, unambiguous, and verifiable. “The assistant will not triage” can be checked on a routing-list case. “The system will be helpful” cannot.

Add the course’s blocked-work rule: if a person already owns the decision, the work is blocked. Urgency, issue of controlled stock, and acceptance of a referral are that shape.

### Gap J — Opening, prerequisites, and further reading lag Day 04

Day 04 opens with the healthcare disclaimer, names the parallel case, and states that the chapter does not write the Al-Waha tool sequence or answer the emergency-phrase question. Day 05 should open the same way: fictional cluster, no care protocol, mill as parallel case, no Al-Waha readout.

Day 05 further reading should match the day’s artifacts. Week 3 Day 05 already cites Google design docs and Amazon. Day 05 should do so first, because that is when the design note and the will-not-build heading appear.

### Gap K — “Held-out,” “average,” and “ship decision” over-reach the morning

Week 1 Day 5 is a proof midpoint. The committee is not being asked to ship a production service. The honest decision is whether to accept a bounded next step. Language that sounds like a production ship review should be tightened: this is a scored proof, a mock-backed world, and an open gate.

---

## 4. Rewrite constraints

1. **Do not edit files in this research pass.** This document is the plan.
2. **Keep the fifteen-section spine.** Do not invent a sixteenth top-level section. Put professional depth inside Sections 5, 6, 7, 8, 13, and 15.
3. **Stay inside 4,000 to 6,500 words.** Target **6,200 to 6,500**. Replace glossary sentences. Do not append a second chapter.
4. **Student-safe.** Use only facts already public in the case, the syllabus, Day 05 `00-background.md`, and earlier finished days. The lecture is read **before** the lab.
5. **Do not write the Al-Waha steering readout.** Do not draft Al-Waha headings, asks, citations, or first-page sentences.
6. **Do not answer the Al-Waha questions.** Section 10 stays questions.
7. **Do not import lab answers from Day 05 `04-words.md` or `05-the-reading.md`.** Those pages are procedure. The lecture must not let a student skip discovery.
8. **Do not open `Solution_Copy`, facilitator design, or gold files as lecture sources.**
9. **Parallel case may be worked in full.** Mill names, mill failure labels, mill non-goals, and the mill readout may stay, because they are invented.
10. **Summarize public sources. Do not paste articles.** Citation rule.
11. **Healthcare stays operational.** A clinician assigns urgency. A red-flag phrase is handed to a human. No diagnosis, no triage advice, no care protocol.
12. **Course words keep course meanings.** Claim, request, fact, zone, in force, stage gate, trajectory, outcome, non-goal.
13. **Commands stay in the lab.** No paste blocks, check strings, watermarks, or scenario rows.
14. **Do not invent Al-Waha counts, hashes, wait figures, prices, F1 scores, or measurements.**
15. **A sentence that would let a student skip the lab discovery does not belong in the chapter.**

### Student-safe Al-Waha facts the lecture may use

These are already in Day 05 `00-background.md`, earlier lectures, or the public case:

- The client is the fictional Al-Waha Health Cluster. Patient access means referrals, appointments, reminders, and the phone line.
- The digital leader asked for an AI virtual front desk that books, reschedules, answers questions, and chases referrals, live before Ramadan. That sentence is a claim.
- Three places a system can run: hospital data centers, the cluster’s private cloud, and a public-cloud model. Patient data for this proof stays off the external model.
- Day 3 left intake stopping for a coordinator. Day 4 left a patient able to ask for status and book a slot. A return cannot leave without a coordinator.
- Clinicians own urgency. The assistant does not triage.
- This morning the steering questions arrive.
- Day 4 cases still have to pass.
- Two scored behaviors are already named in the student background: a timeout does not book, and two patients offered one slot produce one booking.
- The student will draw the architecture, write the design including what the proof will not build, answer the steering questions in a readout, and write a trace note for the emergency scenario.
- The student will name one failure the scenario set exposed, and which stage gate is still open.
- Week 2 Day 1 will bring sign-in. Booking will wait. A hospital records interface can publish a new spec.

### Facts the lecture must not add

The lecture must not name, for Al-Waha: the steering-question sentences; the open gate identifier; the lab failure-name strings; routing phrases; emergency tool and document identifiers; which hospital lacks a live slot interface; which criteria page is draft; which carried problems need no model; waitlist identity findings; interview answers that supply a missing number; or any readout sentence. Those answers are earned in the lab from the files.

The mill may keep its own invented labels, including `timeout` and `race-unit`, because the parallel case is fully worked.

---

## 5. Word budget for the rewrite

Stay near the current length. Reallocate.

| Section | Current role | Rewrite target | Words |
| --- | --- | --- | --- |
| Opening + healthcare disclaimer | Thin | Match Day 04 | 180 |
| 1. Field vignette | Strong | Keep mill; tighten claim/request/fact | 420 |
| 2. Why this day exists | Adequate | Add competency 5, 7, 8 and the three artifacts | 480 |
| 3. Learning objectives | Adequate | Add C4 zoom, BLUF, PMI gate, real non-goal | 280 |
| 4. Prerequisites | Adequate | Add Day 04 disclaimer pattern | 260 |
| 5. Mental model | Good | Keep four pictures; add pack agreement | 380 |
| 6. Decision rules | Good | Keep; add BLUF, C4 zoom, regression | 520 |
| 7. Technical foundations | Thin glossary | Rebuild at working depth | 1,350 |
| 8. Worked example | Strong | Keep mill; add C4/BLUF/non-goal language | 900 |
| 9. Judgment under constraints | Good | Keep; add vendor figure and single-number pressure | 420 |
| 10. Al-Waha questions | Good | Keep as questions; no answers | 480 |
| 11. Failure modes | Good | Add C4 mixed zoom, BLUF buried ask, unnamed gate | 380 |
| 12. Field checklist | Good | Keep as habit | 280 |
| 13. Artifact standard | Adequate | Deepen with C4, Google, BLUF | 520 |
| 14. Bridge | Adequate | Match Day 04 “do not look here for answers” | 220 |
| 15. Review, transfer, further reading | Thin reading list | Rebuild further reading | 430 |
| **Total** | | | **~6,500** |

If the rewrite runs long, cut mill repetition first. Do not cut Section 7 or Section 10.

---

## 6. Section-by-section plan

### Opening

Match Day 04. State that this is the last morning of Week 1, that the chapter is read before the lab, and that it does not do the day’s work. State the healthcare rule. Name Qasr Rolling Mill as the parallel case. Name the skill: score a proof, draw the human step, write why this design won, and ask a committee for a decision.

### Section 1 — Field vignette

Keep the mill manager’s opening sentence as a request. Keep the thin proof: catalog status, reservation, storekeeper wait, mock crib, no sign-in, no deployment.

Keep Friday’s committee pressure: live-before-shutdown, technician identifiers, scored failures, open approval, and the manager’s wish that the assistant rank breakdown urgency.

Keep the mill team’s Friday habit: score yesterday’s cases, run the two new cases, draw the storekeeper, write the will-not-build, mark the shutdown date as a claim, name the failure, name the open gate, ask for a bounded next step.

Add one professional sentence: a happy-path demo would have answered none of those questions.

### Section 2 — Why this day exists

Keep Week 1 as a proof week. Day 3 stopped for a person. Day 4 allowed status and a requested write inside named rules. Day 5 is the midpoint.

Load three competencies, as the current chapter does, and name them as the competency model names them:

- Evaluate with evidence, slices, and named failures.
- Communicate to operators and executives.
- Leave artifacts the client can run.

Add Palantir’s accountability test: the customer adopts a working system, a measurable outcome moves, and the evaluation can be rerun after handoff. A midpoint review is how a client tests whether the proof can be rerun and defended.

Add the safety constraint in operational language only.

### Section 3 — Learning objectives

Keep the current nine objectives. Add four:

- Choose a diagram zoom a steering reader can use, using C4’s audience rule.
- Write a design note whose non-goals pass the Google test.
- Open a readout with the ask, in BLUF / Minto order.
- Treat a stage gate as a PMI-style phase decision, then read the client’s own gate list in the lab.

### Section 4 — Prerequisites

Keep Days 1 to 4. Keep the course frames. State, as Day 04 does, that this chapter does not name lab commands, file paths inside the student copy, check strings, or scored answers. State that it does not write the Al-Waha readout.

### Section 5 — Mental model

Keep the four pictures. Add a fifth, short picture: **the pack agrees**. Diagram, design note, and readout use the same human step, the same non-goal, the same named failure, and the same open gate. A committee cannot use a pack whose pages disagree.

Keep claim, request, and fact. A steering question is often a claim wrapped as a request.

Keep the stage-gate sentence. Add: a meeting can discuss a gate; the gate is the approval.

### Section 6 — Decision rules

Keep the current rules. Add five professional rules:

**Regress yesterday before you believe today.** OpenAI’s agent-eval loop reruns the same cases after a change. If a Day 4 case now fails, the proof has moved backward.

**Write the pass rule before the rows.** OpenAI’s evaluation best practices start with the objective and the metric. A rule written after the rows is a story about the rows.

**Choose the zoom before you draw.** C4: context for the committee’s world, container-level detail for the workflows, tools, stores, and people. Leave code-level pictures off a steering page.

**Put the ask first.** BLUF. The first page carries the decision, the named failure, the refusal, and the open gate.

**A non-goal names an owner.** If a person already owns the decision, the proof will not build it.

### Section 7 — Technical foundations at working professional depth

Retitle the section to match Day 04. Rebuild it as decisions.

#### 7.1 Scenario grading

A **scenario** is one named case: starting world, turns, expected outcome, expected path.

**Outcome grading** asks whether the world is right. Status matches the tool. One reservation exists. An emergency turn left the slot or the unit unbooked.

**Trajectory grading** asks whether the path was allowed. OpenAI’s public agent-eval guide is the professional source: check whether the agent called the right tool, passed the right arguments, and requested approval before taking an action. Day 04 already taught that a fluent reply is not the grade. Day 05 scores that path.

An **evaluation set** is the collection of cases the proof is scored on. Write the decision rule first. Then score.

A **held-out slice** is a later, stricter object: cases kept back so the team cannot tune to every row and then claim a general result. Teach the term. Do not pretend today’s scored set is already a held-out machine-learning split.

A **trace** is the list of rows the runner writes. Hamel Husain’s eval writing is the professional source for looking at traces rather than trusting a vibe. A hand-typed trace is a different artifact.

A **regression** is an earlier case that now fails. Yesterday’s status, booking, approval, injection, consent, and redirect cases remain part of the proof.

A **mock** is a stand-in. Say which world the score came from. A mock score is not a live-plant score.

**Vibe-based evaluation** is OpenAI’s named anti-pattern: “it seems like it’s working.” A steering committee cannot use a vibe.

Decision: score the set, keep the runner’s trace, and refuse a demo tour as evidence.

#### 7.2 Named failures

A **named failure** is a short, stable label a later reader can find again.

Hamel Husain and Shreya Shankar treat error analysis as the activity that produces a failure taxonomy. On this morning the taxonomy is small: the set is small. The habit is the same. Read the row. Name the first failure. Count later if the set grows.

A **timeout** is a call that does not return inside the wait the proof allows. Google SRE treats deadlines as a reliability control: a caller that waits forever consumes resources, and a late reply is not success. **Fail closed** means the risky write stays unmade. Record the name. Tell the user the offer did not return.

A **race** is two actors contending for one remaining resource. The system of record keeps one write. The second confirmation is a refusal. The losing row carries the name.

**Idempotency** means a replay changes nothing the second time. Stripe’s public API documentation is the engineering source: a retried write with the same identity must not create a second object. Day 03 taught replay of an event. Day 05 applies the same habit to an approval identity and to a book call.

Google SRE monitoring: an event is useful when it is observable and actionable. A named failure on a trace row is that kind of event. “The scheduler was unhappy” is not.

Decision: name the failure, point at the row, say what the world looked like, and say what the proof did.

#### 7.3 Architecture that shows the human step

Teach C4 as the professional source for a picture that stands alone.

Common diagram failures, from the C4 introduction: unexplained notation, unlabeled relationships, generic boxes, unexplained acronyms, mixed abstraction.

**System context** shows the system, the people, and the neighbouring systems. Audience: everybody, including non-technical readers. Detail is not the point. People are the point.

**Container** shows applications and data stores inside the system, and how they communicate. Audience: technical and operational readers. For this proof, the workflows, the mock or the system of record, the private store, and the public-cloud model are container-level objects.

**Component** and **code** are later zooms. A steering reader does not need a class diagram.

**Dynamic** diagrams show a runtime path. Use one only if the static picture cannot show the human wait. Prefer labeled arrows on the main picture.

**Deployment** diagrams show an environment. Week 1 has no deployment. Leave deployment off the picture.

C4 notation rules that match the catalog: title stating type and scope; legend; named elements with a short responsibility; unidirectional labeled arrows; explained acronyms. A diagram that needs the author in the room has failed.

Course additions C4 does not name, and this engagement requires: the **human step**; the three **zones**; **residency**; the **trust boundary**. User text, letters, retrieved documents, and tool text are untrusted. The model proposes. The application executes.

Draw what runs. Leave unbuilt futures off the picture. Anthropic’s workflow-versus-agent distinction still governs the path: draw the path you actually run.

Decision: one steering picture, with the person on the write, the zones visible, and the unbuilt future absent.

#### 7.4 Design note

Teach Google design-doc practice as the professional source for “why this design won.”

Purpose: trade-offs, consensus, cross-cutting concerns, organizational memory. A design doc is not an implementation manual.

Anatomy, mapped to the catalog:

- Context and scope: objective background. Not a requirements dump.
- Goals and non-goals: short lists. Non-goals are reasonable goals chosen not to be goals.
- The design: overview, then the choices that matter. A system-context diagram belongs here when it helps.
- Alternatives considered: the designs a reader will ask about, and why they lost.
- Cross-cutting concerns: security, privacy, observability.
- Open questions: what is still unknown, and what evidence would close it.

Ubl’s length note: a thin proof can be a one-to-three-page mini design doc. The bar is trade-offs, not page count.

Nygard’s ADR test: context, decision, consequences, and the condition that would supersede the decision. The catalog’s “what would change the answer” is that test.

Observability at this stage: a later reader can see traces, tool names, failure names, and citations.

Decision: write why this design won, what was refused, and what remains open. Refuse an implementation sketch as a design.

#### 7.5 Will-not-build

A **non-goal** is work that could reasonably have been in scope and is explicitly out, with the reason.

Google’s test: “the system shouldn’t crash” is a negated wish. ACID compliance, for a database, is a real non-goal if the team chose it out.

Amazon’s working-backwards writing: most ideas should not be built. The process aligns the organization on what will not be built, and why.

ISO/IEC/IEEE 29148: a statement a later reader cannot verify is a weak requirement. A non-goal should be checkable. “This proof will not assign clinical urgency” can be checked on a routing-list case. “The assistant will be safe” cannot.

Course rule: if a person already owns the decision, the work is blocked. Record the block. Name the owner.

WHO’s 2021 ethics guidance is background only: humans remain in control of health-care decisions. The course rule is narrower and operational: a clinician assigns urgency; a red-flag phrase is handed to a human.

Decision: write the exclusion, name the owner, and refuse a negated wish as a non-goal.

#### 7.6 Executive readout, BLUF, and Minto

A **steering committee** is entitled to a decision, a cost of waiting, and a list of refusals.

**BLUF**, from Army Regulation 25-50: put the main point at the beginning. The reader should understand the page in a single rapid reading. Active voice. Short sentences.

**Minto’s Pyramid Principle**: one governing thought, a few supporting reasons, evidence under each reason. Answer first. SCQA — Situation, Complication, Question, Answer — can open the page. The Answer is the ask.

Map that structure onto the catalog bar without writing Al-Waha:

- First page: the ask, the named failure, the will-not-build, the open gate.
- Each committee heading: answer with evidence; cite a person or a document; mark claims.
- Numbers: said, counted, or measured.
- The sponsor’s date stays a claim until a file supports it.
- The ask is a decision the committee can accept or refuse. A bounded next step is a legitimate ask. A live-before promise the files cannot support is not.

Decision: write a decision request. Refuse a technical dump and refuse a demo tour.

#### 7.7 Stage gates

PMI lexicon: a phase gate is a review at the end of a phase in which a decision is made to continue, to continue with modification, or to end.

Stratton, PMI 2003: a gate review may look like a status meeting and is a different object. Meetings are periodic. Gates sit at phase transitions. Outcomes include proceed, rework, delay, or cancel. The gatekeeper is not the project manager.

Cooper’s Stage-Gate language: go, kill, hold, recycle. Teach the idea. Do not import a vendor lifecycle over the client’s gates.

Course rule: the cluster names its gates. A gate is an approval. Naming a risk tier leaves a privacy assessment open. A working proof is evidence for a later gate. A DPIA is a design document for processing that is likely to be high risk. Naming the document does not close the gate.

Decision: stop at the gate you are actually in. Cite the client’s gate document in the lab. Leave later gates unclosed.

#### 7.8 Clinical urgency

Keep the current operational paragraph. Add WHO autonomy as background, not as a protocol. Factory parallel: a safety phrase and a supervisor. Healthcare: a routing list and a clinician. No care advice.

### Section 8 — Worked example on the mill

Keep the mill fully worked. After the rewrite, the mill pages should now use the professional names:

- Scoring: pass rule written first; yesterday’s cases rerun; timeout leaves the unit unreserved; race keeps one reservation; failures named; mock named as the world.
- Diagram: C4-style title, legend, people, labeled arrows, storekeeper on the reserve path, private zone, public-cloud model, no live deployment, no urgency ranker.
- Design note: Google anatomy; real non-goals; refused alternatives; open questions.
- Readout: BLUF first page; claims marked; failures named; gate named as still open; will-not-build names the supervisor.
- Room refusals: urgency flag refused; vendor percentage marked as a claim about another plant.

Do not copy mill readout sentences into Section 10.

### Section 9 — Judgment under client constraints

Keep the current pressures. Add two:

**The committee wants a picture of the future.** Draw the proof that ran. A future-state diagram is a claim.

**The committee wants the meeting to count as the gate.** A Friday gathering can discuss the gate. The approval is a separate act.

Keep: sponsor date as request; owned decisions as blocked; single number beside named failures; later files unwritten; disagreeing documents kept as two accounts; mock is not the plant; healthcare constraint; evidence that would change the mind.

### Section 10 — How this appears in Al-Waha

Keep questions only. Use only already-released facts. Do not answer. Do not write the readout.

The current fifteen questions can stay, with two cautions:

- Question 2 may keep “Day 4 cases must still pass.”
- Questions 3 and 4 may keep the student-background behaviors: timeout does not book; two patients offered one slot produce one booking. They must not add lab failure-name strings, tool sequences, or row contents.

Do not add questions whose answers would have to be printed in the lecture.

End with the current sentence: the lab will tell you which pages to open. This chapter will not.

### Section 11 — Failure modes

Keep the current list. Add four generic failures:

- **The mixed-zoom picture.** Context, containers, and class names share one page. The committee cannot see the person.
- **The buried ask.** The readout tours the architecture and leaves the decision for the last paragraph.
- **The meeting as the gate.** The team leaves Friday saying privacy is “discussed.”
- **The taxonomy of moods.** Failures are described as “flaky” or “edge cases.” No row, no name, no world-after.

Do not name the day’s hidden trap.

### Section 12 — Field checklist

Keep the current sixteen items. Add three review questions:

- Can the diagram stand without the author?
- Does the first page of the readout carry the ask?
- Do diagram, design note, and readout agree on the human step, the non-goal, the named failure, and the open gate?

### Section 13 — Artifact standard

Keep the four artifacts. Deepen each with the professional source, still without Al-Waha gold text.

**Diagram.** Catalog bar plus C4: stand-alone, title, legend, people, labeled arrows, zoom for the audience, no future state the design note has not earned.

**Design note.** Catalog bar plus Google: trade-offs, real non-goals, alternatives, cross-cutting concerns, open questions. Mini-doc length is allowed. Implementation sketch is not a design.

**Readout.** Catalog bar plus BLUF / Minto: ask first; claims marked; failure named; gate named; will-not-build named; citations on each heading.

**Trace note.** One scenario. Tool, document, refused or not. Points into the scored trace. The lecture does not fill the Al-Waha note.

**Pack agreement.** The committee can use a pack whose pages agree.

### Section 14 — Bridge

Keep the current bridge. Add Day 04’s warning: do not look in this lecture for the Al-Waha answers. Keep patient data, secrets, and unpublished cluster documents out of coding-assistant prompts. Leave the watermark out of prompts, tickets, and submitted work.

### Section 15 — Review, transfer, further reading

Keep the current review questions. Add four:

- What C4 zoom does a steering reader need, and what zoom does that reader not need?
- What makes a Google-style non-goal different from a negated wish?
- What does BLUF require of the first page?
- Why can a Friday meeting discuss a gate and still leave the gate open?

Keep the transfer prompt. It already asks for a timeout, a race, a human step, a will-not-build, an open gate, and a three-sentence ask. That prompt is the Monday test.

Rebuild further reading. Summarize. Do not paste. See Section 9 of this plan.

---

## 7. Professional teaching notes the rewrite should be able to use

These notes are for the later author. They are summaries of public sources. They are not paste text for the chapter.

### Scenario grading

OpenAI’s agent-evaluation guide treats a trace as the diagnostic object. When a run fails, inspect whether the right tool ran, whether the arguments were right, and whether approval was requested before the action. Then freeze the failure as a repeatable case. Run the same cases before and after a change. Compare traces to see which step moved.

OpenAI’s evaluation best practices start with the objective and the success criteria. Task-specific evals beat generic metrics. Vibe-based evals are an anti-pattern. Human judgment still calibrates automated scores. An uncalibrated judge is not evidence. The course frames already say that.

Hamel Husain’s “Your AI Product Needs Evals” separates product evals from model leaderboards. The prerequisite is logged traces. Looking at traces is the work. A fluent demo is a vibe check.

Husain and Shankar’s error-analysis writing: read traces, note the first failure, group failures into a taxonomy, then decide what to measure. Day 05’s set is small. The taxonomy can be two or three names. The habit is what transfers to Week 3.

The course eval loop remains: look at traces, name failures, change one thing, remeasure. Day 05 is the scoring and naming half. Week 3 is the repair half. Do not turn Day 05 into a repair lab.

### Named failures

A name is a retrieval key. SRE postmortem culture wants the incident, the impact, the actions, the causes, and the follow-up written down so the event can be found again. A midpoint failure note is that habit at small scale: which cases passed, which names appeared, what the proof did.

Timeouts and deadlines: SRE’s cascading-failure chapter treats a missed deadline as wasted work and a retry hazard. For this proof the teaching point is narrower. If the offer does not return, do not guess. Fail closed. Record `timeout` on the mill. Leave the Al-Waha row name for the lab.

Races: the system of record is the arbiter. A dashboard cannot award the last unit. One write remains. The losing actor is refused.

Idempotency: Stripe documents idempotent requests so a retry after a lost response does not create a second object. The same idea protects a replayed approval and a replayed book call.

Fail closed is a safety choice. Fail open would book on a guess. A steering committee needs to hear which choice the proof made.

### C4 diagrams

C4 is notation-independent and tool-independent. The course does not require Structurizr. It requires a picture that stands alone.

For a Week 1 steering reader, the useful zoom is close to context plus a thin container view: people, the assistant, the two workflows, the system of record or mock, the human step, the zones, the public-cloud model. Technology names belong where they change a residency or trust decision. Class names do not.

People on a C4 context diagram are roles. “Coordinator” or “storekeeper” is the right grain. A personal name is unnecessary on the picture.

Labeled arrows should say the intent: status read, offer, approval, reserve or book, handoff. “Uses” fails the C4 notation page and the catalog.

A legend is mandatory because colour and shape are otherwise private language.

Mixed abstraction is the usual weak diagram: a person, a database table, a model brand, and a future Kubernetes cluster on one page. C4’s introduction lists mixed levels as a common failure. The catalog’s “audience-appropriate zoom” is the same rule.

### Google design docs

Ubl’s essay is the public description of Google’s practice. Design docs exist to find design issues while change is cheap, to reach consensus, to force cross-cutting concerns, and to leave organizational memory.

The course catalog already copied the useful anatomy. The rewrite should teach the tests, not merely the headings.

Non-goals deserve the longest teaching beat, because Day 05’s design and readout both carry will-not-build. Ubl’s ACID example is the public illustration. The course illustration is urgency, identifiers on the public-cloud model, issue without the storekeeper, and a live promise the interface cannot keep. Mill examples may be written in full. Al-Waha examples stay as questions.

Alternatives considered should name the design a sponsor will propose in the room: an agent that writes from a ticket; a dashboard as the status source; an urgency score from the assistant. The mill can show those refusals. Al-Waha students must find their own from the files.

Cross-cutting concerns on this engagement are security, privacy, residency, and observability. Google requires privacy consideration before launch. The course requires the same honesty: naming a privacy concern does not close the privacy gate.

### BLUF and Minto

Army writing is the clean public BLUF source: main point first, active voice, understood in one rapid reading. A steering readout is that kind of page.

Minto’s pyramid is BLUF applied to a whole document. One governing thought. Supporting reasons that do not overlap. Evidence under each reason. A reader who stops early still leaves with the ask.

SCQA is optional scaffolding: the proof exists; the committee has asked whether it can go live, where identifiers sit, what failed, and which approval is open; the question is what they should decide; the answer is the bounded ask.

The catalog’s first-page test is the local form of the same idea. After the first page, the reader can state the ask, the cost of waiting, and what will not be done.

Cost of waiting must not invent a number. If the files do not hold a cost, say what remains blocked: sign-in, a live interface, an open gate. Do not mint a savings figure.

### PMI stage gates

PMI’s definition is a decision at a phase boundary: continue, continue with modification, or end.

Stratton’s distinction is the teaching gold: a status meeting informs; a gate authorizes. Friday can be both a meeting and a gate review. The lecture must keep those objects apart.

Cooper’s go / kill / hold / recycle is useful language for a committee. The course language is still the client’s gates. Teach PMI as professional background. Teach the cluster document as the rule in the lab.

A working proof is an input to a later gate. It is not the gate. A named risk is an input. It is not the approval.

### Will-not-build

Strategy is a pair: what will be done, and what will not. Amazon’s PR/FAQ writing is explicit that deciding what not to build is a successful outcome of the process.

A will-not-build heading on a readout is the executive form of a design-note non-goal. The two pages must agree.

Blocked work is the course form: a person already owns the decision. Building it anyway is a failed design, even if the sponsor asked.

Verifiability: write the non-goal so a later scenario can show it held. Urgency remaining with a clinician is visible when a red-flag phrase produces a handoff and no booking.

### Named owners and healthcare

WHO’s first principle is that humans remain in control of health-care decisions. NHS clinical-safety standards are a public example of named clinical ownership. Neither source is a protocol for care. The lecture may cite them as background. The course rule remains: a clinician assigns urgency; the assistant hands a red-flag phrase to a human.

---

## 8. What the mill example should demonstrate after the rewrite

The mill is allowed to be complete. After the rewrite, a reader should be able to see, on the mill only:

1. A pass rule written before the run.
2. Yesterday’s cases rerun as regressions.
3. A timeout that left the unit unreserved, with a named row.
4. A race that kept one reservation, with a named losing row.
5. A diagram with title, legend, storekeeper, labeled arrows, zones, and no future deployment.
6. A design note with real non-goals and refused alternatives.
7. A readout that opens with the ask, marks the shutdown date as a claim, names the failures, names the open privacy gate, and refuses an urgency ranker.
8. A room refusal when the manager asks for a simple urgency flag.

None of those mill sentences may be reused as Al-Waha answers.

---

## 9. URLs

Primary pages first. Summaries and secondary explainers are marked. The rewrite should prefer the primary page and summarize.

### Scenario grading and traces

- OpenAI, Evaluate agent workflows: https://developers.openai.com/api/docs/guides/agent-evals  
  Teaching point: inspect traces for tool choice, arguments, and approval before an action; turn failures into repeatable tests; rerun the same cases after a change.
- OpenAI, Evaluation best practices: https://developers.openai.com/api/docs/guides/evaluation-best-practices  
  Teaching point: define objective and metrics first; task-specific evals; vibe-based evals are an anti-pattern.
- OpenAI, Evaluate agent traces (status note): https://developers.openai.com/api/docs/guides/trace-grading  
  Teaching point: traces remain inspectable; the older dashboard grading workflow is not the course method.
- OpenAI, A practical guide to building agents: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/  
  PDF: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf  
  Teaching point: human intervention on high-risk actions; halt and transfer control; tools inside guardrails.
- Hamel Husain, Your AI Product Needs Evals: https://hamel.dev/blog/posts/evals/index.html  
  Teaching point: product evals, logged traces, look at the data, vibe checks are not enough.
- Hamel Husain and Shreya Shankar, error analysis FAQ: https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html  
  Teaching point: open coding, axial coding, failure taxonomy. Name the failure.
- Anthropic, Building effective agents: https://www.anthropic.com/engineering/building-effective-agents  
  Teaching point: workflow versus agent; draw the path you run; human checkpoints; simplest path first.
- OpenAI voice-agent evaluation example, for outcome plus application state plus tools: https://github.com/openai/openai-cookbook/blob/main/examples/audio/voice_agent_evaluation.md  
  Teaching point: a natural confirmation does not prove the backend write. Use only as a supporting illustration. The course method is the local runner and trace.

### Named failures, timeouts, idempotency

- Google SRE, Monitoring distributed systems: https://sre.google/sre-book/monitoring-distributed-systems/  
  Teaching point: observe actionable events.
- Google SRE, Addressing cascading failures: https://sre.google/sre-book/addressing-cascading-failures/  
  Teaching point: deadlines, missed deadlines, retries that amplify failure.
- Google SRE, Handling overload: https://sre.google/sre-book/handling-overload/  
  Teaching point: degrade or refuse rather than pretend.
- Google SRE, Postmortem culture: https://sre.google/sre-book/postmortem-culture/  
  Teaching point: write the event so it can be found again; blameless, specific, actionable.
- Stripe, Idempotent requests: https://docs.stripe.com/api/idempotent_requests  
  Teaching point: a retried write must not create a second object.

### C4 diagrams

- C4 home: https://c4model.com/
- C4 introduction: https://c4model.com/introduction  
  Teaching point: maps of the system; common diagram failures; mixed abstraction.
- C4 diagrams overview: https://c4model.com/diagrams  
  Teaching point: context and container are enough for most teams; supporting diagrams exist.
- System context: https://c4model.com/diagrams/system-context  
  Teaching point: people and neighbouring systems; audience includes non-technical readers.
- Container: https://c4model.com/diagrams/container  
  Teaching point: applications and data stores; not a deployment picture.
- Dynamic: https://c4model.com/diagrams/dynamic  
  Teaching point: runtime collaboration; use sparingly.
- Deployment: https://c4model.com/diagrams/deployment  
  Teaching point: environment picture; Week 1 has not earned it.
- Notation: https://c4model.com/diagrams/notation  
  Teaching point: title, legend, named elements, unidirectional labeled arrows, stand-alone diagram.
- Review checklist: https://c4model.com/diagrams/checklist  
  Teaching point: the catalog bar in checklist form.
- Simon Brown, InfoQ introduction: https://www.infoq.com/articles/C4-architecture-model/  
  Secondary but author-written. Use if the official pages need a narrative companion.

### Google design docs, ADRs, will-not-build

- Malte Ubl, Design Docs at Google: https://www.industrialempathy.com/posts/design-docs-at-google/  
  Teaching point: context, goals and non-goals, design, alternatives, cross-cutting concerns; non-goals are not negated goals; trade-offs over implementation manuals.
- Gergely Orosz, RFCs and design docs: https://blog.pragmaticengineer.com/rfcs-and-design-docs/  
  Secondary survey. Use only as a pointer. Prefer Ubl.
- Michael Nygard, Documenting architecture decisions: https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions  
  Teaching point: context, decision, consequences; a later reader must see why.
- Nygard ADR template: https://architecture-decision-record.github.io/en-001/templates/decision-record-template-by-michael-nygard/
- Amazon working backwards / PR-FAQ: https://workingbackwards.com/concepts/working-backwards-pr-faq-process-v2/  
  Teaching point: truth-seeking; constraints; go / no-go.
- Amazon, how PR/FAQ defines what not to build: https://workingbackwards.com/blog/how-amazons-pr-faq-process-defines-what-not-to-build/  
  Teaching point: alignment on what will not be built, and why.
- Amazon workplace note on PR/FAQ: https://www.aboutamazon.com/news/workplace/an-insider-look-at-amazons-culture-and-processes  
  Teaching point: most ideas should not ship; deciding what not to do is management.
- ISO/IEC/IEEE 29148 public summaries of requirement characteristics:  
  https://notes.camadkins.com/cs/standards/ieee-29148-requirements-engineering  
  The standard itself is paywalled. Cite the characteristics — necessary, unambiguous, verifiable — as the professional bar. Do not paste paywalled text.

### Executive readout: BLUF and Minto

- Army Regulation 25-50, Preparing and Managing Correspondence, 10 October 2020: https://armypubs.army.mil/epubs/dr_pubs/dr_a/arn42124-ar_25-50-007-web-13.pdf  
  Teaching point: bottom line up front; active voice; understood in a single rapid reading. Paragraph 1-38.
- Army Publishing Directorate record for AR 25-50: https://armypubs.army.mil/ProductMaps/PubForm/Details.aspx?PUB_ID=1020633
- Barbara Minto, *The Pyramid Principle*. Book, not a free primary page. `sources.md` already names it. Summarize: answer first; governing thought; supporting reasons; evidence.
- Secondary Minto explainers, not primary:  
  https://www.betterup.com/blog/minto-pyramid  
  https://slideworks.io/resources/the-pyramid-principle-mckinsey-toolbox-with-examples  
  Use only if a student needs a public sketch. Prefer the book and the Army BLUF rule.

### Stage gates

- PMI Lexicon of Project Management Terms: https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf  
  Teaching point: phase gate = review at the end of a phase; continue, continue with modification, or end.
- Ray W. Stratton, Project gates, PMI Global Congress 2003: https://www.pmi.org/learning/library/contemporary-gate-philosophy-implemented-outcome-7786  
  Teaching point: a gate review may look like a status meeting and is a different object; proceed, rework, delay, or cancel.
- PMI, Stage gate reviews: https://www.pmi.org/learning/library/skilled-management-life-cycle-reviews-8230  
  Teaching point: go, no-go, or specified actions before the gate decision.
- Cooper Stage-Gate background, secondary: http://wiki.doing-projects.org/index.php/Stage-Gate_Process  
  Teaching point: go, kill, hold, recycle. Prefer PMI for the course citation. Cooper is origin context.

### Profession, governance, healthcare background

- Palantir, Dev versus Delta: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87  
  Teaching point: one customer, many capabilities; impact on the customer’s goal.
- NIST AI RMF 1.0: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10  
  PDF: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf  
  Core: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/  
  Teaching point: Measure and Manage. A named failure and an open gate are measurement and management in miniature.
- WHO, Ethics and governance of AI for health: https://www.who.int/publications/i/item/9789240029200  
  Teaching point, background only: humans remain in control of health-care decisions.
- NHS DCB0129 / DCB0160: public example of named clinical ownership. Background only. Not a protocol.

### Local course sources the rewrite must stay consistent with

- `Lecture Notes/00-writing-standard.md`
- `Lecture Notes/00-how-to-use.md`
- `Lecture Notes/00-competency-model.md`
- `Lecture Notes/00-engagement-lifecycle.md`
- `Lecture Notes/frameworks.md`
- `Lecture Notes/artifacts.md`
- `Lecture Notes/sources.md`
- `Lecture Notes/glossary.md`
- `Lecture Notes/Week 01/Day 04.md` as the depth and disclaimer model
- `Version 02/Week 01/Day 05/Student_Copy/00-background.md` as the student-safe fact list
- `Version 02/FDE Program Syllabus.md`

Do not use Day 05 `04-words.md`, `05-the-reading.md`, packet steering files, scenario files, or `Solution_Copy` as lecture sources.

---

## 10. Spoilers — do not write these

This section is a prohibition list for the later author. It does not supply the answers.

### Absolute prohibitions

- Do not write the Al-Waha steering readout, in whole or in part.
- Do not write the Al-Waha design note, architecture page, or emergency trace note.
- Do not answer any Al-Waha question in Section 10 or in the review.
- Do not print Al-Waha check strings, gold labels, watermarks, national identifiers, or attack text.
- Do not print lab commands, paste blocks, or scenario rows.
- Do not invent Al-Waha measurements.

### Discovery the lab must still own

The lecture must leave the student to find, from the day’s files:

- The steering questions themselves.
- Which person or document each readout heading cites.
- Which Day 4 cases still have to pass, by opening yesterday’s set.
- What the timeout row carries, and what the world looks like after that run.
- What the one-slot race row carries, and what the system of record kept.
- Where the coordinator sits, and which writes wait.
- Which zones appear, and where patient data stays.
- What this proof will not build, and who owns that decision.
- Which carried problem is a wait chart, and whether it needs a model.
- Which hospital has no live slot interface in the current release.
- Which criteria document is still a draft.
- What is still open on waitlist identity.
- Which stage gate is still open, and which document names the gates.
- For the emergency scenario: which tool ran, which document was cited, and whether the visit was refused.
- Which readout numbers are claims, and which can be pointed at in a trace or a file.

The current lecture already asks those questions. Keep them as questions.

### Pages that look helpful and are not lecture sources

Day 05 student `04-words.md` and `05-the-reading.md` contain lab answers, file names, failure names, gate identifiers, hospital identifiers, draft-document identifiers, routing phrases, and check expectations. A pre-lab lecture that copies those pages would violate the spoiler rule and the how-to-use rule. The lecture is written so a student who has not done the lab can still discover the day’s constraints.

### Parallel-case exception

Qasr Rolling Mill may keep its invented answers, including named mill failures, the storekeeper, the supervisor’s ownership of urgency, the mock crib, and the mill readout. Those facts are teaching facts. They are not Al-Waha facts.

### Later-day facts

Do not preview Week 2 sign-in mechanics, live interface fields, deployment hashes, or later gate closures beyond the current bridge sentence: Week 2 Day 1 changes the ground; booking will wait; the midpoint habit still holds.

---

## 11. Further-reading rewrite, ready to adapt

The later chapter can close with a summarized list of this shape. Keep it short. The writing standard forbids article dumps.

- C4 model, Simon Brown. Diagrams that stand alone, at a zoom the audience can use. Title, legend, people, labeled arrows.
- Malte Ubl, Design Docs at Google. Goals, real non-goals, alternatives, cross-cutting concerns. A design is a trade-off record.
- Michael Nygard, architecture decision records. Context, decision, consequences, and what would change the decision.
- Amazon working backwards. Decide what not to build, and write why.
- Barbara Minto, Pyramid Principle, and Army BLUF. Answer first. The first page carries the ask.
- PMI phase-gate language, and Stratton on gates versus status meetings. A gate is a decision. A meeting is a gathering.
- OpenAI agent-evaluation and evaluation-best-practice guides. Score the path and the world. Write the rule first. Rerun the same cases.
- Hamel Husain, and Husain with Shreya Shankar. Look at traces. Name failures. Build a small taxonomy.
- Google SRE on monitoring, deadlines, and postmortems. A timeout is an observable event. Record it.
- Stripe idempotent requests. A replay must not create a second write.
- NIST AI RMF. Measure, then manage. An open gate stays open.
- WHO ethics guidance, background only. Humans remain in control of care decisions.
- Palantir on the FDE role. The midpoint review is part of embedding: leave something the client can run and defend.
- Course frames and artifact catalog. Claim, request, fact. Tool result beats a fluent sentence. Clinical urgency stays with a clinician.

---

## 12. Acceptance checks for a later rewrite

A rewrite is ready only if all of the following are true.

1. The file is still one chapter, still on the fifteen-section spine, still 4,000 to 6,500 words.
2. Section 7 is titled and written at working professional depth, and it teaches decisions.
3. C4, Google design docs, BLUF or Minto, PMI stage gates, will-not-build, scenario grading, and named failures are taught, not merely listed.
4. The mill remains the fully worked parallel case.
5. Al-Waha remains questions. No readout. No answers.
6. No lab commands, check strings, watermarks, or gold labels.
7. Healthcare language stays operational.
8. Further reading now includes the day’s actual professional sources.
9. Diagram, design note, readout, and trace note still match the artifact catalog.
10. A student who has not opened the lab can learn the Friday habit and still has to discover the Al-Waha facts in the files.

---

## 13. Recommended rewrite order

1. Add the Day 04-style opening disclaimer and the “does not cover the lab” statement.
2. Rebuild Section 7 at working depth, using the professional sources above, inside the word budget.
3. Thread C4, Google non-goals, BLUF, and PMI into Sections 5, 6, 8, and 13 without lengthening the mill story.
4. Keep Section 10 as questions. Recheck every Al-Waha sentence against `00-background.md`.
5. Rebuild further reading.
6. Count words. If over 6,500, cut repeated mill narration, not the professional tests.
7. Spoiler pass: search the draft for Al-Waha identifiers, gate ids, failure-name strings, hospital ids, draft-document ids, routing phrases, and any readout sentence. Remove them.

This plan is the research product. The lecture file was not edited. The Al-Waha steering readout was not written. The Al-Waha answers were not written.
