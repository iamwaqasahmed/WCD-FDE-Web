# T60 — Executive communication and steering readouts

This topic is about **asking for a decision**. The decision it trains is: what the executive must decide, what evidence supports that ask, which options were refused, which gate remains open, and what a demo tour cannot close.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **readout** is a decision request. It opens with the ask. It then gives the evidence, the refused options, the named failure if one exists, and the open gate. **BLUF** means bottom line up front: the answer first. **MECE** means mutually exclusive and collectively exhaustive: supporting reasons that do not overlap and that together cover the decision. Operators need steps, diagrams, and runbooks. Executives need the decision, the evidence, and the residual risk.

The decision this topic trains has four parts.

1. **What to ask.** Name the decision steering is being asked to take: accept a bounded next step, refuse a date, close or leave open a gate, sequence a change, or stop.
2. **What to show.** Measurements the team holds, claims marked as claims, sources, refused alternatives, and the human step or constraint the path still honours.
3. **What to refuse.** Refuse a demo tour as the readout. Refuse a happy sponsor as the outcome. Refuse an unmarked claim. Refuse a readout with no decision. Refuse a future capability presented as if the interface already confirms it.
4. **What evidence would change the ask.** A later measurement, a closed or failed gate, a partner interface that changed, a named failure that remains, and a cost or adoption figure the client can rerun.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A steering date on a slide is a claim until the measurement and the gate support it. A **stage gate** is a required approval on the path from idea to go-live. A Friday gathering is a meeting. The readout names which of those two objects the room is in.

The topic is done when an executive can state the ask, the evidence, the refused options, and the open gate after the first page, and when an operator can find the appendix that holds the steps.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a client outcome. Outcome ownership includes the moment a senior room must choose. Palantir's public field writing treats impact on the customer's goal as the measure. OpenAI's public FDE descriptions treat success as adoption, workflow impact, and evaluations the customer can rerun. A readout that tours a demo leaves those tests unnamed.

Barbara Minto's Pyramid Principle is public teaching background: answer first, then group supporting reasons. Military and public-service BLUF practice is the same habit in shorter form. Both exist because a senior reader decides under time pressure. A tour of screens spends that time and still leaves the gate unnamed.

Week 1 Day 05 is the first midpoint: score the proof, draw the human step, and ask for a decision. Later Fridays repeat the habit: a change the interface cannot keep, a brief written from measurement, a proposal the client can run. Weeks 5 and 6 put the same readout on a real client. The nouns change. The ask remains.

A delighted sponsor is a claim about a meeting. The outcome is a changed operation, measured against a baseline, with adoption and a rerunnable evaluation beside it. The readout can report that a sponsor was pleased. It still names the open gate.

A weak engineer walks the room through the happy path, leaves claims unmarked, and ends with "any questions?" A professional engineer asks for a named decision, shows the evidence, names what was refused, and stops at the open gate.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define a readout as a decision request, and distinguish it from a demo, a status tour, and an operator briefing.
2. Lead with the answer: the decision, the bounded next step, and the ask of the room.
3. Separate claims from measurements, and keep speaker, date, clock, unit, and denominator attached to any figure.
4. Group supporting reasons so they do not overlap and together cover the decision.
5. Name refused options and the constraint that closed them.
6. Name the open gate, the owner, and the evidence that would close it.
7. Keep an operator appendix separate from the executive page.
8. Match the readout to the diagram, the design note, the requirements, and the evaluation.
9. Report a named failure without hiding it inside a pass rate.
10. Produce a steering readout a later reader can reconstruct without the author.

## 4. Prerequisites

Read these topics first.

- [T04 — Outcome ownership and success metrics](T04-outcome-metrics.md). The readout's success figures inherit numerator, denominator, window, clock, and source. A hoped-for reduction stays a claim.
- [T13 — Discovery interviews and watching the work](T13-discovery-interviews.md). The observed problem and the floor's words belong in the evidence. A sponsor sentence is not the whole discovery.

Useful neighbors: [T16](T16-baselines-measurement.md) for the baseline; [T17](T17-scoping-sow.md) for the slice and the demo label; [T18](T18-stakeholder-mapping.md) for who can decide; [T45](T45-llm-evaluation.md) for a scored set; [T58](T58-architecture-decisions.md) for the picture the readout must match; [T59](T59-requirements-writing.md) for the obligations; [T61](T61-delivery-judgment.md) for a refused date; [P01](P01-technical-english.md) for sentence kinds.

You should already be able to separate a claim, a request, and a fact.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **ask**. One decision, written as a sentence the room can accept, refuse, or amend. "Accept a queued path for the file-only site, and leave live confirmation as a non-goal of this slice" is an ask. "Update on progress" is a tour.

The second object is the **evidence**. Measurements, scored cases, interface notes, in-force documents, and named failures. Each figure keeps its clock and source.

The third object is the **claim table**. Sponsor sentences, published figures, vendor percentages, and workshop votes. They stay marked.

The fourth object is the **refused options**. The paths that lost, and the constraint that closed them.

The fifth object is the **open gate**. Privacy assessment, clinical-safety owner, production-readiness review, procurement, or another named approval. The owner is a person or a named role.

The sixth object is the **audience split**. The executive page carries the ask. The operator appendix carries steps, hashes, queues, and runbook pointers. Mixing them produces a page that serves neither reader.

The seventh object is the **pack agreement**. Diagram, design note, requirements, evaluation, and readout use the same names, the same non-goals, and the same open gates.

```text
ask first
   |
evidence (measured)     claims (marked)
   |
refused options
   |
named failure, if any
   |
open gate and owner
   |
operator appendix, separate
```

A demo may sit in the appendix as a labeled demonstration. It does not become the readout.

## 6. Decision rules

Use these rules when a Friday, a midpoint, or a proposal asks you to "present."

**Rule 1. Answer first.** The first page states the ask. Weak move: background, then a tour, then a hope.

**Rule 2. Name the decision.** Accept, refuse, sequence, stop, or leave a gate open. Weak move: "for awareness."

**Rule 3. Show evidence the team holds.** Point at the measurement, the scored set, or the interface note. Weak move: a fluent narrative with no source.

**Rule 4. Mark claims as claims.** Keep the speaker and the date. Weak move: a sponsor figure copied into a measured cell.

**Rule 5. Name refused options.** Weak move: only the winning path, so the refused path returns next week.

**Rule 6. Name the open gate and the owner.** Weak move: "privacy is in progress."

**Rule 7. Keep MECE support.** Reasons that overlap hide a gap. Reasons that miss a constraint leave the decision uncovered. Weak move: a pile of updates.

**Rule 8. Label a demo as a demo.** Weak move: a happy-path showing offered as acceptance.

**Rule 9. Split operator material.** Weak move: hashes and restart steps on the executive page, or no appendix at all.

**Rule 10. Match the pack.** Weak move: a readout that promises a live confirmation the diagram queues.

**Rule 11. Report the named failure.** A pass rate that hides a timeout, a race, or a missing human step cannot support a decision. Weak move: one headline score.

**Rule 12. Stop at the open gate.** Weak move: ask for go-live while the gate is open.

Evidence that would change the ask includes a later window of the metric, a closed gate, a changed interface, a remaining named failure, and an adoption or cost figure the client can rerun. A second telling of the same claim leaves the ask unchanged.

## 7. Foundations at working depth

### 7.1 What a readout is for

A readout exists so a named room can take a named decision with evidence. Status is a neighboring job. A status note can list work done. A readout asks the room to choose. If the room cannot tell what it is being asked to decide, the page is unfinished.

Typical asks in an FDE engagement:

- Accept the proof as honest enough to continue, with named failures and an open gate.
- Accept a sequenced change the interface can keep, and refuse the live promise.
- Accept the brief: observed problem, slice, non-goals, and open gates.
- Accept a degrade path under a site constraint.
- Accept the proposal: ranking, metrics, residual risks, and the operating owners.
- Stop, because access, sponsorship, or a gate cannot close.

### 7.2 BLUF and the Pyramid Principle

BLUF puts the bottom line first. Minto's Pyramid Principle, public teaching background, puts the answer at the top and groups supporting arguments beneath it. The FDE use is practical.

1. Write the ask in one or two sentences.
2. Write the three to five reasons that support the ask. Keep them from overlapping.
3. Under each reason, place the evidence.
4. Place refused options and the open gate where the room cannot miss them.
5. Move operator detail to the appendix.

A pyramid that starts with history spends the room's attention before the ask appears.

### 7.3 Claims, measurements, and sources

Every figure on the executive page is marked as said, counted, or measured. [T04](T04-outcome-metrics.md) and [T16](T16-baselines-measurement.md) carry the metric craft. The readout's job is to keep that craft visible.

| Mark | Meaning | How it appears |
| --- | --- | --- |
| Said | A claim | Speaker, date, quoted or closely paraphrased, labeled claim |
| Counted | A count from a named file or log | Source, clock, population |
| Measured | A rerun of a named metric or evaluation | Baseline, window, denominator, source |

A vendor percentage from a national pilot is a claim about that pilot. It is not this client's baseline. Invent no figure the files withhold.

### 7.4 Refused options

Steering needs to see what the team will not do. Typical refusals: a live confirmation the interface cannot give; a decision a named professional owns; a public model for private fields; a date the remaining gates cannot support; a demo treated as go-live.

Write the refusal beside the constraint. A refusal without a constraint sounds like preference. A constraint without a refusal leaves the wish alive.

### 7.5 Open gates

A stage gate is a decision with an owner and evidence. Typical gates: access, privacy or data-protection assessment, security review, clinical-safety ownership when the client is clinical, production readiness, procurement, and go-live. The readout names each open gate. It does not close a gate by placing it on the agenda.

When the client is clinical, a clinician assigns urgency. The readout that asks to continue still names the clinical owner and the non-goal. This topic gives no care protocol.

### 7.6 Named failures and evaluation

A midpoint or a later Friday reports named failures in the language of the case, with a pointer to the trace or the document. One scored run is a **trial**: one attempt at each named case. Anthropic's 9 January 2026 note on evaluating agents treats a trial as one attempt, because outputs vary. One Friday score is evidence of that trial. It is not yet a reliability claim. The readout says so.

[T45](T45-llm-evaluation.md) carries evaluation design. The readout carries the decision the scores can support.

### 7.7 Operator appendix

Operators need:

- What is running, where, and which hash or digest.
- How to start, stop, restore, and escalate, or a pointer to the runbook.
- What the path still cannot confirm.
- Which queue or file clock the floor must watch.

That material belongs in an appendix or a companion note. The executive page points to it. [T52](T52-incidents-runbooks.md) and [T63](T63-handover.md) carry the operating pack. The readout does not replace it.

### 7.8 Audience and time

A steering room may have twenty minutes. The first page must stand. Later pages hold evidence tables. A spoken readout follows the same order: ask, evidence, refused options, open gate. Questions can open the appendix. They should not be required to discover the ask.

Bilingual rooms need the ask in the languages the service uses, or a named interpreter path. [C01](C01-saudi-public-sector.md) is background on bilingual public service. The client's in-force practice remains the rule.

### 7.9 Matching neighboring artifacts

| Neighbor | The readout must match |
| --- | --- |
| Diagram | Same elements, same queues, same human step |
| Design note | Same non-goals and refused alternatives |
| Requirements | Same obligations and fit criteria |
| Evaluation | Same named failures |
| Scope | Same slice |
| Operations plan | Same owners |

[T58](T58-architecture-decisions.md) and [T59](T59-requirements-writing.md) produce the pack the readout asks the room to accept.

### 7.10 Spoken readout

The spoken readout follows the same order as the page. State the ask. Give the supporting reasons. Name refused options. Name the open gate. Then take questions. A spoken tour that never states the ask has failed even if the written page was sound. If time is cut, keep the first page. Drop the appendix walk.

Restate a figure with its clock when a question challenges it. Do not invent a new figure in the room. If the figure is not held, say it is not held.

### 7.11 Disagreement in the room

A steering room can disagree with the ask. Record the disagreement. Do not rewrite a measurement to please the room. Offer the evidence again. If the room accepts a different slice, write the new ask, the new non-goals, and the new readout. [T61](T61-delivery-judgment.md) carries the trade. The readout's job is to keep the decision visible.

### 7.12 Multiple audiences in one meeting

A Friday room may hold executives, operators, and a privacy officer. The first page still carries the executive ask. The appendix carries operator steps. The open-gate owner hears their gate named. Do not bury the privacy gate in an operator appendix. Do not put restart steps on the first page.

### 7.13 After the meeting

Write the decision the room actually took, the owner, and the date. A readout without a decision record leaves next Friday to memory. If the room deferred, write the deferral and the evidence still missing. A deferred gate remains open.

### 7.14 What a weak readout looks like

A weak readout opens with history, tours the demo, quotes unmarked figures, hides the failure, omits the refused path, treats a meeting as a gate, and ends without an ask. It can still feel polished. The room leaves without a decision, and the open gate remains a conversation.

### 7.15 The first page

The first page of a readout carries the ask, the decision needed today, the evidence that supports the ask, and the open gate. History belongs later, or in an appendix. A room that must wait six slides for the ask will invent its own ask.

BLUF is a discipline of order. It is not a slogan. If the bottom line is "approve the queued West path and keep the privacy gate open," that sentence is the first page. The demo is not the first page.

### 7.16 Evidence kinds on the page

Mark every figure as said, counted, or measured. A said figure keeps the speaker and the date. A counted figure names the file and the clock. A measured figure names the set, the rival, and the slice. An unmarked figure is a claim. [T16](T16-baselines-measurement.md).

A named failure belongs on the page when it exists. Hiding the failure to keep the room calm is a weak readout. The room can decide only if it can see the harm.

### 7.17 Refused options

A readout that lists only the chosen path looks like a sales page. Name the refused options and the constraint that refused them: residency, a missing feed, an unsigned gate, a rival the heavier path did not beat. [T61](T61-delivery-judgment.md).

### 7.18 Audience split

Executives need the decision, the evidence, the refused options, and the residual risk. Operators need steps, queues, and runbooks. One deck that tries to be both will fail both. Put the operator pack in an appendix. [T52](T52-incidents-runbooks.md) and [T68](T68-operator-interfaces.md).

### 7.19 Pack agreement

The readout must match the diagram, the design note, the requirements, the evaluation, and the scope. A readout that promises a live confirmation the design note refused is a broken pack. [T58](T58-architecture-decisions.md) and [T59](T59-requirements-writing.md).

### 7.20 What a meeting cannot close

A stage gate is a required approval. A meeting is a gathering. The readout names the gate, the owner, and the evidence the owner needs. "We discussed it" is not a close. [T57](T57-regulation-sign-off.md).

### 7.21 Healthcare stays operational

When the client is clinical, the readout may ask for an access-path decision. It may not ask the room to let the assistant grade urgency. A clinician assigns urgency. Give no care protocol.

### 7.22 The ask on the first page

The readout opens with the decision needed today. History, architecture, and the demo follow, or sit in an appendix. A room that must wait for the ask will invent its own ask. Mark every figure as said, counted, or measured. Name the open gate. A meeting is not a close.

The readout matches the diagram, the design note, the evaluation, and the scope. A promise the design note refused does not appear as a go-live claim.

## 8. Worked example on a parallel case

Naseem Municipality's permit steering committee sits on a Friday. The invented facts belong to Naseem. The director's opening wish, from the first morning, was a live assistant that books inspections and issues permits the same day. That sentence remains a claim.

The proof can read status, cite the completeness circular in force, and hold an inspection request. The main hall can confirm a hold after a coordinator acts. District office West publishes only a nightly slot file. Certificate issuance stays with the named officer. The privacy assessment for applicant files is open. The scored set named two failures: a timeout that left a hold unconfirmed, and a race in which two clerks were offered the last slot. Yesterday's cases were rerun. One Friday score is a trial.

The readout opens with the ask:

> Accept a bounded next step: keep the status and completeness path, keep main-hall holds waiting for a coordinator, and treat West daytime requests as queued work. Refuse live West confirmation and refuse certificate issuance by the assistant. Leave the privacy assessment open. Do not treat this proof as go-live.

The supporting reasons stay separate.

1. **The observed problem.** Completeness and status, not same-day issuance. Evidence: clerk interviews, the queue log, the circular in force.
2. **What the proof can keep.** Status matches the permit store. Holds wait for a coordinator. Evidence: scored set, diagram with the human step.
3. **What the interface cannot keep.** West has no live slot call. Evidence: the West scheduler note. ADR-002.
4. **What failed.** Timeout and race, named, with traces. The score is a trial.
5. **What remains open.** Privacy assessment, owner named. Production path labeled proposed.

Refused options: live West booking; assistant issuance; applicant files on a public model; go-live this Friday.

The director's hoped-for wait reduction stays in the claim table. The team has a baseline pointer and no later window yet. Invent no Naseem wait figure in this topic.

The operator appendix holds the West queue steps, the pending language, and the probe pointer. The executive page does not walk those steps.

After the first page, a committee member can state the ask, the refused live booking, and the open privacy gate. That is the bar.

## 9. Judgment under client constraints

A sponsor may ask for a demo first. Offer a short labeled demonstration after the ask, or place it in the appendix. Keep the decision on the first page.

A room may want a single green score. Give the score, the named failures, and the trial caveat.

A date may be politically loud. Write the date as a claim. Show the remaining gates and the interface limit. Ask the room to sequence or to refuse. [T61](T61-delivery-judgment.md) carries the commercial trade. The readout makes the trade visible.

A bilingual or mixed-seniority room may need the ask restated in operational language. Keep the metric's denominator. Do not replace it with a slogan.

When the client is clinical, keep urgency with a clinician. Name the owner. Give no care protocol.

Legal questions stay with counsel. The readout can name an open legal or privacy gate. It cannot invent a ruling.

## 10. Where this appears in an FDE engagement

This topic appears at every steering readout, at each Friday decision, at the midpoint, at a change the interface cannot keep, at the brief, at the proposal, and on a real client.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha readouts, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask what the room must decide, which figures are measured, which options were refused, and which gate remains open.

## 11. Failure modes

**Demo tour.** Screens replace the ask.

**No decision requested.** The page is a status tour.

**Answer last.** History spends the room.

**Claims unmarked.** A sponsor figure looks measured.

**No refused options.** The wish returns.

**Open gate omitted.** Go-live is implied.

**Pass rate hides failure.** Timeout, race, or missing human step disappear.

**Trial treated as reliability.** One run becomes a production claim.

**Pack disagreement.** Readout and diagram tell different stories.

**Operator steps on the executive page.** The ask is buried.

**Happy sponsor as outcome.** Adoption and the metric are missing.

**Clinical urgency absorbed.** When the client is clinical, the readout treats triage as a feature.

A weak engineer presents. A stronger engineer asks for a decision.

## 12. Field checklist

1. Ask written first.
2. Decision named: accept, refuse, sequence, stop, or leave open.
3. Evidence sourced. Figures marked said, counted, or measured.
4. Clock, unit, and denominator attached.
5. Claims table present.
6. Refused options named, with constraints.
7. Named failures reported. Trial caveat present when the score is one run.
8. Open gates named, with owners.
9. Diagram, note, requirements, and evaluation agree with the readout.
10. Demo labeled if shown.
11. Operator appendix separate.
12. Date, audience, and author named.
13. Residual risks written.
14. Next step bounded.
15. When the client is clinical, urgency stays with a clinician.

## 13. Artifact or evidence

The learner should be able to produce a **steering readout**.

**Must contain.** The ask. Evidence with sources. Claim table. Refused options. Named failures where they exist. Open gates and owners. Residual risks. Pointer to the operator appendix. Date and audience.

**Must not claim.** That a demo is acceptance. That a sponsor's pleasure is the outcome. That a meeting closed a gate. That one trial is a reliability study. That a live interface exists where the note shows a file.

**Traceability.** A later reader can reconstruct the ask, find each figure's source, see what was refused, and name the open gate. An executive who reads only the first page can still state the decision requested.

## 14. Course lookup

Open this topic when a morning uses a steering readout, BLUF, a decision request, or a Friday ask.

| Day | Why this topic |
| --- | --- |
| Week 1 Day 05 | Midpoint readout. T45 and T58 sit beside it. |
| Week 2 Day 05 | Tell steering what the deployment still cannot confirm. T61 sits beside it. |
| Week 3 Day 05 | Report what the second measured run changed, and what the brief will include. |
| Week 4 Day 05 | The proposal is a decision request. T62, T63, and T64 sit beside it. |
| Weeks 5 and 6 | A real client needs the same readout. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What is a readout?
2. Why is a demo tour not a readout?
3. What does answer first require on the first page?
4. How do claims and measurements stay separate?
5. What must a refused option include?
6. How does an open gate differ from a meeting?
7. Why is one scored run a trial?
8. What belongs in the operator appendix?
9. Which artifacts must agree with the readout?
10. What evidence would change the ask?
11. What may a readout say about a happy sponsor?
12. What must the first page let an executive state?
13. What must a readout contain?
14. What must a readout not claim?

### Transfer prompt

Rewrite one status update at work as a decision request. Put the ask first. Mark claims. Name one refused option and one open gate. Leave confidential figures in the systems that hold them.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Barbara Minto, *The Pyramid Principle*, public teaching background.
- BLUF practice in public-service and military writing, as a habit of answer first.
- OpenAI, *What FDE means at OpenAI*, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- Anthropic, evaluating agents, 9 January 2026, on trials.
- Course anchors: [T04](T04-outcome-metrics.md), [T13](T13-discovery-interviews.md), [T17](T17-scoping-sow.md), [T58](T58-architecture-decisions.md), [T59](T59-requirements-writing.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** A readout asks. A demo tours.
2. **Answer first.** The ask on the first page.
3. **Evidence.** Measured, sourced, with clock and denominator.
4. **Claims.** Marked, with speaker and date.
5. **Refused options.** Constraint beside the refusal.
6. **Open gate.** Owner and evidence. A meeting is a gathering.
7. **Named failure.** A pass rate is not the whole score. One run is a trial.
8. **Audience split.** Executive page. Operator appendix.
9. **Naseem Friday.** Queued West path. Live confirmation refused. Privacy gate open.
10. **Pack agreement.** Readout matches diagram, note, and evaluation.
11. **Refuse.** Happy sponsor as outcome. Unmarked figures. Go-live while a gate is open.
12. **Artifact.** Steering readout.
13. **Neighbors.** T04, T13, T58, T59, T61.
14. **Course lookup.** Week 1 Day 05 through Week 4 Day 05. Lecture first. Lab after.
