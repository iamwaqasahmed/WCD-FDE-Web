# T59 — Requirements and professional writing

This topic is about **requirements a later team can start from**. The decision it trains is: what is necessary, measurable, and verifiable; what is a non-goal; what remains an open gate; and what evidence would change a requirement.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **requirement** is a statement of a need that is necessary, clear enough for a later reader to test, and attached to a way of verifying it. ISO/IEC/IEEE 29148, the public requirements-engineering practice, treats those qualities as the bar. A **fit criterion**, in Volere practice, is the measurement that lets a tester decide whether a solution fits the requirement. A **non-goal** is work that could reasonably have been in scope and is explicitly out, with the reason. A **user story** is a pointer to a conversation: who wants what, and why. A story can start discovery. A requirement can close acceptance.

The decision this topic trains has four parts.

1. **What to write.** Decompose a business wish into singular obligations. Attach a fit criterion, a source, and a trace to a baseline, a file, or an in-force document. Write functional needs, quality needs, interface needs, and the checks that a non-goal stayed out.
2. **What to refuse.** Refuse a copied sponsor sentence filed as a requirement. Refuse an unmeasurable adjective. Refuse a MoSCoW label used as a substitute for a value model. Refuse a story card pasted into a specification as if the card were already an obligation. Refuse a requirement that takes a decision a named professional already owns.
3. **What remains open.** Name open gates, missing access, and unresolved clocks. An open privacy assessment is a gate. A meeting on the calendar is a gathering.
4. **What evidence would change a requirement.** A later measurement, a file the client grants, an in-force document that names a different owner, a partner interface that can or cannot confirm a fact, and a baseline that shows the hoped-for figure was a claim.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. The sponsor sentence is a claim. The specification records that claim, writes the observed problem beside it, and then writes obligations a later team can test.

The topic is done when a later team can start from the specification, accept or refuse the slice with evidence, and see what was never promised.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a client outcome after the engineer leaves. Outcome ownership fails when the written need cannot be closed. RAND's 2024 interviews with experienced AI practitioners ranked misunderstanding of intent and purpose as a leading reported cause of AI-project failure. Treat that finding as interview evidence. Quote no failure-rate slogan. A senior sentence can still name the wrong problem, a decision a person already owns, or a capability the interface cannot confirm. If that sentence is copied into the requirements heading, the team will build the wish.

ISO 29148 practice and Volere fit criteria exist because unmeasurable requirements cannot close acceptance. "The desk should be modern" cannot be accepted or refused. "A claimant can read claim status in one step, scored on the named caregiver task, against the claims table, on the named clock" can be tested. The difference is professional writing.

The syllabus asks participants to translate business problems into technical requirements, define project scope, and identify implementation priorities. Week 3 Day 05 is the morning when a brief is written from measurement. [T17](T17-scoping-sow.md) draws the boundary. This topic writes the obligations inside that boundary so a later team can start. Weeks 5 and 6 put the same craft on a real client. The nouns change. The bar does not: necessary, measurable, verifiable, traced, and honest about non-goals.

Professional writing, in this topic, is the habit of sentences a later reader can act on. It includes the specification, the requirement statements, the traces, and the refusal to hide a claim inside a requirement. [P01](P01-technical-english.md) is the reading floor. This topic is the writing floor for obligations.

A weak engineer copies the sponsor, labels the copy Must, and leaves fit criteria for later. A professional engineer decomposes, traces, writes non-goals, and leaves a specification a stranger can test.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Distinguish a claim, a user story, a requirement, a fit criterion, a non-goal, and an acceptance criterion.
2. Decompose a compound sponsor sentence into singular obligations.
3. Write a requirement that is necessary, measurable, and verifiable.
4. Attach a Volere-style fit criterion to each requirement.
5. Write functional, quality, interface, and constraint requirements, and keep them apart.
6. Write non-goals with a reason and a source, and add checks that the non-goal stayed out.
7. Trace each requirement two ways: back to a source, and forward to a test, a design element, or an acceptance check.
8. Keep MoSCoW or any priority label from replacing a value model and a dependency list.
9. Name open gates, missing clocks, and unresolved access as open items rather than as silent assumptions.
10. Produce a requirements specification a later team can start from without the author.

## 4. Prerequisites

Read these topics first.

- [T17 — Scoping, non-goals, and the statement of work](T17-scoping-sow.md). The slice, the non-goals, the dependencies, and the demo label are the boundary. Requirements live inside that boundary.
- [T04 — Outcome ownership and success metrics](T04-outcome-metrics.md). A requirement that promises a moved outcome inherits the metric: baseline, target, numerator, denominator, window, clock, and source.

Useful neighbors: [T13](T13-discovery-interviews.md) for the floor's words; [T15](T15-problem-framing.md) for the observed problem; [T16](T16-baselines-measurement.md) for the baseline a fit criterion may use; [T18](T18-stakeholder-mapping.md) for who can accept; [T47](T47-error-analysis.md) for a named failure that becomes a requirement to repair; [T57](T57-regulation-sign-off.md) for gates; [T58](T58-architecture-decisions.md) for the design that must meet the obligations; [P01](P01-technical-english.md) for sentence kinds.

You should already be able to separate a claim, a request, and a fact, and to treat a document as in force only when status, dates, and site make it the rule today.

## 5. Mental model

Hold eight objects, and keep them separate.

The first object is the **stated request**. The sponsor's sentence, a workshop ranking, or a copied slide. It stays visible. It is a claim.

The second object is the **observed problem**. The difficulty the files, the interviews, and the measurements support, written beside the stated request.

The third object is the **user story**. A short pointer: a named role wants a named job so that a named outcome can move. The story starts a conversation. It does not close acceptance.

The fourth object is the **requirement**. A singular obligation. Necessary for the slice. Written so a later reader can tell whether a solution meets it.

The fifth object is the **fit criterion**. The measurement, inspection, or demonstration that decides fit. Volere practice attaches this to the requirement so "done" is not a feeling.

The sixth object is the **non-goal**. An exclusion with a reason. The system must honour it. A later reader must be able to show that it did.

The seventh object is the **trace**. Backward to a source: interview, file, baseline, in-force document, named failure. Forward to a test, a design element, or an acceptance check. Two-way traceability is how a later team knows why a sentence exists and how it will be shown.

The eighth object is the **specification**. The document that holds the observed problem, the slice, the requirements, the fit criteria, the non-goals, the traces, the open gates, the acceptance criteria, and the sources. A later team starts from it.

```text
claim  ->  observed problem  ->  slice
                                 |
                    stories as pointers
                                 |
                    requirements + fit criteria
                                 |
                    non-goals + traces + open gates
                                 |
                    specification a later team can start from
```

A priority label sits beside a requirement. It does not replace the requirement, the value model, or the dependency.

## 6. Decision rules

Use these rules when a brief, a workshop, or a copied slide asks to become "the requirements."

**Rule 1. Keep the sponsor sentence marked as a claim.** Record it. Do not file it as requirement 1. Weak move: paste the kickoff sentence under a requirements heading.

**Rule 2. Write the observed problem beside the claim.** The files and the floor may name a different difficulty. Weak move: treat the wish as the problem.

**Rule 3. Decompose compound sentences.** "Triage, book, and go live before the campaign" is three or more obligations, and one of them may be a non-goal. Weak move: one sentence, one requirement number.

**Rule 4. Make each requirement singular, necessary, and testable.** If two readers can disagree about whether it is met, it is unfinished. Weak move: "user-friendly," "modern," "seamless," "intelligent."

**Rule 5. Attach a fit criterion.** Name the measure, the inspection, or the demonstration, with clock and source where a figure is involved. Weak move: a requirement with no way to close it.

**Rule 6. Write non-goals as part of the spec.** Include the reason and the source. Add a check that the exclusion held. Weak move: a backlog that still contains the excluded work.

**Rule 7. Trace two ways.** Backward to evidence. Forward to a test or a design element. Weak move: orphan requirements that no source supports.

**Rule 8. Separate kinds of requirement.** Functional: what the path does. Quality: latency, availability, accessibility, bilingual labels, audit. Interface: the contract, the file, the identity. Constraint: zone, residency, named owner. Weak move: one pile of mixed sentences.

**Rule 9. Keep stories as pointers.** A story may sit in a backlog. The specification still needs the obligation and the fit criterion. Weak move: a wall of story cards offered as the spec.

**Rule 10. Do not let MoSCoW become the value model.** Must, Should, Could, and Won't can sequence work. They do not measure outcome, harm, or dependency. Weak move: stamp Must on the sponsor sentence.

**Rule 11. Name open gates.** A stage gate is a required approval. Write the owner and the evidence that would close it. Weak move: treat a Friday meeting as the approval.

**Rule 12. Leave owned decisions with their owners.** When a clinician, an adjuster, an issuing officer, or another named professional owns a decision, write the non-goal. Weak move: a requirement that the assistant "decides urgency" or "settles the claim."

Evidence that would change a requirement includes a new measurement, a granted file, an in-force document, a confirmed interface, and a closed or failed gate. A second workshop vote leaves a claim as a claim.

## 7. Foundations at working depth

### 7.1 ISO/IEC/IEEE 29148 as teaching background

ISO/IEC/IEEE 29148 is public requirements-engineering practice. This library summarizes it. It treats a requirement as a statement that is necessary, implementation-free where possible, unambiguous, complete enough to test, singular, feasible, traceable, and verifiable. The FDE does not need to recite the standard. The FDE needs the working test: can a later reader show, with evidence, whether a solution meets this sentence?

A requirement that names a product the sponsor likes may still hide the need. Prefer the need. Name the product only when the client's estate already requires that product as a constraint.

### 7.2 Fit criteria, after Volere

The Volere requirements method, public teaching background associated with Suzanne and James Robertson, attaches a **fit criterion** to each requirement. The fit criterion is the scale or the test. Examples of form, not of a client:

- A clerk can open a named application and see completeness against the circular in force, in one step from the queue, on the clerk console.
- Status shown to an applicant matches the permit store at the time of the read, and names the clock when the store is a nightly file.
- A write that issues a certificate cannot complete without the named officer's approval, shown in the audit row.

A fit criterion that says "users are satisfied" is unfinished. Satisfaction can be a later adoption measure. It is a weak closer for a functional obligation.

### 7.3 Decomposition

Decomposition splits a compound wish into obligations a team can build, refuse, or sequence.

| Arriving sentence | After decomposition |
| --- | --- |
| Modernize the desk | Name the jobs: status, completeness, booking, issuance. Keep "modernize" as a claim. |
| The assistant should triage and book | Urgency stays with the named owner. Booking is a separate path with a human wait if the slot is scarce. |
| Go live before the campaign | A date is a constraint. It does not create a requirement the interface cannot keep. |
| Integrate with everything | Name each system of record, each feed, and each refused join. |

Write one obligation per numbered requirement. A sentence with "and" often hides two tests.

### 7.4 Kinds of requirement

**Functional requirements** say what a named user can do, or what the system does when a named event arrives.

**Quality requirements** say how well: latency budget, availability, accessibility, bilingual labels, audit retention, evaluation pass rule. Attach numbers only when a measurement or an in-force service promise supports them. Invent no figure.

**Interface requirements** name the contract, the file, the identity, and the clock. A live confirmation is a requirement only where the interface can confirm.

**Constraint requirements** name zone, residency, named owner, approved model hash, and forbidden copies.

**Acceptance criteria** gather the fit criteria and the non-goal checks that close the slice. [T17](T17-scoping-sow.md) places acceptance on the boundary. This topic writes the sentences those criteria test.

### 7.5 User stories and professional writing

A user story is useful in a backlog: "As a clerk, I want to see missing documents so that I can return an incomplete file the same day." The specification still needs the requirement: which documents, which circular in force, which clock, which console, which fit criterion.

Professional writing keeps speaker, date, status, clock, unit, and denominator attached. It uses modal verbs at the strength intended. *Must* requires. *Should* recommends. A specification that uses *should* for a closing obligation cannot close. Prefer *must* for obligations the slice will be accepted against, and keep *should* for recommendations that remain outside acceptance.

Avoid stacked adjectives. Prefer a named user, a named act, a named system of record, and a named test.

### 7.6 Traceability

Two-way traceability means:

- From requirement back to source: interview note, file, baseline, in-force rule, named evaluation failure, stage-gate page.
- From requirement forward to design element, test, or acceptance check.

A requirements table that a later reader can walk is enough. A specialized tool is optional. The habit is required.

When an evaluation names a failure, the repair requirement traces to that failure. [T47](T47-error-analysis.md) names the failure. This topic writes the obligation to repair it, with a fit criterion on the same held-out slice.

### 7.7 Priority, value, and MoSCoW

MoSCoW is a sequencing label. It is a weak value model. A Must that the interface cannot keep is still a refused promise. A Could that moves the outcome with little harm may outrank a loud Should.

Sequence from evidence, blockers, harm, and dependencies. [T15](T15-problem-framing.md) and [T61](T61-delivery-judgment.md) carry value and commercial trade. The specification records the sequence and the reason. It does not hide a refused item under Could.

### 7.8 Non-goals as requirements

A non-goal is an obligation of exclusion.

| Weak exclusion | Stronger non-goal |
| --- | --- |
| The system will be secure | Applicant identity documents stay in the private zone. The public model answers leaflets only. |
| No downtime | Named degrade path when the nightly file is missing. |
| The assistant will not make mistakes | The assistant will not assign clinical urgency. Emergency wording is handed to a human. |

When the client is clinical, a clinician assigns urgency. The assistant does not triage, diagnose, or advise on care. Write that non-goal. Give no care protocol.

### 7.9 Open gates and assumptions

An **assumption** is a condition the team is treating as true until evidence arrives. Write it. An **open gate** is an approval that has not closed. Write the owner. A specification that silently assumes access, a live interface, or a closed privacy assessment will fail at acceptance.

### 7.10 The specification as a later team's start

A requirements specification, in this library, carries:

1. Stated request, marked as a claim.
2. Observed problem, with sources.
3. Slice and users.
4. Outcome metric pointer.
5. Functional, quality, interface, and constraint requirements, each with a fit criterion.
6. Non-goals, with reasons, sources, and checks.
7. Traces.
8. Dependencies and open gates.
9. Acceptance criteria.
10. Sources.

[T58](T58-architecture-decisions.md) then designs to these obligations. [T60](T60-executive-communication.md) asks steering to accept the slice the specification describes.

### 7.11 Weak sentences and repairs

A later reader should be able to repair a weak sentence without calling the author. Typical repairs:

| Weak sentence | Repair |
| --- | --- |
| The desk should be modern. | Name the job, the user, the system of record, and the fit criterion. |
| Cut calls in half. | Keep as a claim until baseline, denominator, window, clock, and source exist. |
| Integrate with the partner. | Name the interface, the clock, and what confirmation means. |
| The assistant will be accurate. | Name the evaluation slice, the pass rule, and the named failure classes. |
| Users will like it. | Separate usability acceptance from the outcome metric. |

A repaired sentence still needs a source. A beautiful fit criterion on an unsourced wish is still an unsourced wish.

### 7.12 Change requests

A change request is a new arriving sentence. Record it. Decompose it. Trace it. Sequence it against the interface. [T61](T61-delivery-judgment.md) carries the commercial trade. The specification is updated. A verbal inclusion that never enters the spec will be forgotten at acceptance, or worse, treated as promised.

### 7.13 Bilingual and operational language

Write requirements in language the accepting reader can test. If the accepting room is bilingual, keep the obligation stable across languages. Do not let a translation soften *must* into *should*. [C01](C01-saudi-public-sector.md) is background on bilingual public service. The client's accepting practice remains the rule.

When the client is clinical, keep operational language. A requirement may say that emergency wording is handed to a human. It may not encode a care protocol.

### 7.14 Acceptance versus evaluation

Software tests show that a path behaves. Evaluation shows that a model path meets a pass rule on a held-out slice. Usability acceptance shows that a named user can finish the task. Outcome measurement shows that the operation moved. A specification that collapses all four into "the system works" cannot close. Point each obligation at the closer it needs.

## 8. Worked example on a parallel case

Northharbor Mutual is an invented insurer. Brokers and policyholders send first notices of loss. Adjusters own coverage decisions and settlement. The contact desk answers status calls. The invented facts belong to Northharbor.

The operations director asked for "a modern claims assistant that triages every notice, pays the small ones the same day, and cuts status calls in half before the summer campaign." That sentence is a claim. The hoped-for reduction has no denominator yet.

Discovery and a first measurement found a different picture. Many status calls ask for a fact the claims table already holds. Completeness of a notice is a checklist against the schedule in force. Settlement stays with the adjuster. A partner garage publishes inspection slots only as a nightly file. The privacy assessment for claimant letters is open.

The team writes the observed problem: the desk spends a named share of offered status calls answering facts the table already holds, and incomplete notices wait because missing papers are discovered late. The metric pointer names numerator, denominator, window, clock, and source. The baseline is the current measured level. Invent no Northharbor figure in this topic; the parallel case teaches the writing, and a real engagement counts from files.

Decomposition produces obligations such as:

- A claimant who has passed the named identity check can read claim status in one step. Fit criterion: the status shown matches the claims table at the time of the read, on a scored caregiver task set.
- A clerk can see missing papers against the schedule in force. Fit criterion: each missing item named by the checklist appears on the clerk console for the scored incomplete notices.
- A daytime inspection request at the file-only garage stays queued. Fit criterion: the claimant screen shows pending language and invents no wait; confirmation appears only after overnight settlement.

Non-goals:

- The assistant will not assign urgency or triage a notice. The adjuster owns that decision. Source: the in-force claims procedure.
- The assistant will not settle or pay a claim. Source: the same procedure.
- The assistant will not send claimant letters to a public model. Source: the residency rule. The privacy assessment remains an open gate.
- Live inspection confirmation at the file-only garage is out of this slice. Source: the partner interface note.

Traces run backward to the call log, the schedule in force, the interface note, and the procedure. Traces run forward to journey tests and to the design note. The director's "cut status calls in half" stays in the claims table until a baseline and a later window exist. MoSCoW is not used to stamp the director's sentence Must.

A later team can start. They can see what to build, what to refuse, how to test, and which gate is still open.

## 9. Judgment under client constraints

A sponsor may insist that their sentence appear as requirement 1. Record the sentence as the stated request. Write the obligations from evidence. Offer the specification as the document acceptance will use.

A workshop may rank wishes by sticky dots. Treat the ranking as a preference record. Write requirements from the observed problem, the metric, and the constraints.

A vendor packet may arrive already titled "client requirements." Read it as a claim until each sentence has a fit criterion and a source.

A date may force a smaller slice. Rewrite the requirements to the smaller slice. Move the remainder to non-goals or to a later increment. Do not keep an obligation the interface cannot keep.

When the client is clinical, keep urgency with a clinician. Write the non-goal. Give no care protocol.

Legal interpretation stays with the client's counsel. The specification can record a constraint the client has written. It cannot invent a ruling. Context topics are background, not legal advice.

## 10. Where this appears in an FDE engagement

This topic appears when discovery must become obligations: after framing and scoping, after an evaluation names a failure, when a brief is written, when a change request arrives, and on a real client.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha documents, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask which sentence is still a claim, which problem the files support, which obligations can be tested, which decisions stay with a named owner, and which gate is still open.

## 11. Failure modes

**Copied sponsor sentence.** The wish is filed as the spec.

**No fit criterion.** Acceptance becomes a feeling.

**Compound requirement.** One number hides several tests.

**Unmeasurable adjective.** Modern, seamless, intelligent.

**Story card as specification.** The conversation pointer is treated as a closer.

**No non-goals.** Excluded work stays on the backlog.

**No traces.** Orphan obligations, or tests that match no obligation.

**MoSCoW as value.** Must is stamped on a wish.

**Open gate omitted.** A meeting is treated as approval.

**Owned decision taken.** The assistant is required to triage, settle, or issue.

**Invented figure.** A hoped-for reduction is written as a measured target with no baseline.

**Interface lie.** A live confirmation is required where only a file exists.

A weak engineer delivers a fluent brief. A stronger engineer delivers obligations a later team can test.

## 12. Field checklist

1. Stated request recorded and marked as a claim.
2. Observed problem written beside it, with sources.
3. Compound wishes decomposed.
4. Each requirement singular, necessary, and testable.
5. Fit criterion on each requirement.
6. Functional, quality, interface, and constraint kinds separated.
7. Non-goals written with reason, source, and a check.
8. Two-way traces present.
9. Stories kept as pointers where a backlog uses them.
10. Priority labels kept from replacing value and dependency.
11. Open gates and assumptions named, with owners.
12. Owned decisions left with their owners.
13. Metric pointer includes denominator, window, clock, and source.
14. Specification readable by a later team without the author.
15. When the client is clinical, urgency stays with a clinician.

## 13. Artifact or evidence

The learner should be able to produce a **requirements specification** a later team can start from.

**Must contain.** Claim, observed problem, slice, users, metric pointer, numbered requirements with fit criteria, non-goals with checks, traces, dependencies, open gates, acceptance criteria, and sources.

**Must not claim.** That the sponsor sentence is already a requirement. That a story card closes acceptance. That a hoped-for figure is a baseline. That a meeting closed a gate. That the assistant owns a decision a named professional holds.

**Traceability.** A reviewer can take one requirement, find its source, find its fit criterion, and find the test or design element that will show it. A later reader can say what is out, and how that exclusion will be shown.

## 14. Course lookup

Open this topic when a morning uses requirements, fit criteria, non-goals, traceability, or a brief a later team must start from.

| Day | Why this topic |
| --- | --- |
| Week 3 Day 05 | The morning that typically needs this topic. A brief is written from measurement. T17 and T47 sit beside it. |
| Week 1 Day 05 | A midpoint readout still needs obligations the proof can be scored against. |
| Week 2 Day 05 | A change request must become sequenced obligations the interface can keep. |
| Week 4 Day 05 | The proposal and the operations plan inherit the spec. |
| Weeks 5 and 6 | A real client needs the same specification. The nouns change. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What decision does this topic train?
2. How do a claim, a user story, a requirement, and a fit criterion differ?
3. What makes a requirement closable?
4. Why is a non-goal part of the spec?
5. What does two-way traceability mean?
6. Why is a copied sponsor sentence refused as requirement 1?
7. Why is MoSCoW a weak value model?
8. Which kinds of requirement stay separate?
9. What must a fit criterion name when a figure is involved?
10. How does an open gate differ from a meeting?
11. Which decisions stay with a named owner?
12. What evidence would change a requirement?
13. What must a specification contain?
14. What must a specification not claim?

### Transfer prompt

Rewrite one vague request at work as a measurable requirement. Attach a fit criterion. Write one non-goal with a reason. Trace the requirement to a file or a measurement you hold. Leave confidential values in the systems that hold them.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- ISO/IEC/IEEE 29148, requirements engineering practice.
- Suzanne Robertson and James Robertson, Volere fit criterion, public teaching background.
- PMI, acceptance criteria and scope statements, public lexicon as background.
- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, 2024. Quote no failure-rate slogan.
- Course anchors: [T04](T04-outcome-metrics.md), [T17](T17-scoping-sow.md), [T47](T47-error-analysis.md), [T58](T58-architecture-decisions.md), [P01](P01-technical-english.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Necessary, measurable, verifiable. Non-goals included. Evidence can change a requirement.
2. **Sponsor sentence.** A claim. Record it. Do not file it as the spec.
3. **Observed problem.** Write it beside the claim.
4. **Decomposition.** One obligation, one test.
5. **Fit criterion.** The closer.
6. **Kinds.** Functional, quality, interface, constraint.
7. **Non-goals.** Real exclusions, with checks.
8. **Traces.** Back to source. Forward to test or design.
9. **Northharbor.** Status read and completeness. Settlement stays with the adjuster. File-only garage stays queued.
10. **Open gates.** A meeting is a gathering.
11. **Refuse.** Adjectives. Story cards as spec. MoSCoW as value.
12. **Artifact.** Requirements specification.
13. **Neighbors.** T04, T17, T47, T58, T60.
14. **Course lookup.** Week 3 Day 05. Lecture first. Lab after.
