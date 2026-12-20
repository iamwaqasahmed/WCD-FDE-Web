# Week 3 Day 05 — Change one thing, then write the brief

Read this chapter before you open the day's `Student_Copy`. It teaches the professional idea of the day. It does not do the lab for you.

## 1. Field vignette

The operations director of Marwah Specialty Clinics, a fictional private clinic group with two outpatient sites and a small contact desk, opened the Friday packet and read the first page aloud. The page was titled "Client requirements." Its first requirement was the director's own sentence from the kickoff: an assistant that triages every inbound message, books the urgent cases first, and goes live before the summer campaign.

The engineering lead had copied that sentence because the sponsor had said it, and because a workshop the day before had put the same wish at the top of a sticky-dot ranking. The medical director had already written, in a document that was in force, that a clinician assigns urgency. The privacy officer had already left a data-protection assessment open. Neither of those facts appeared on the requirements page. The vendor packet looked finished. It was a transcript of a wish, filed under a requirements heading.

The evaluation from the previous afternoon sat in a second folder. It named four failures on a held-out slice. One of them was a citation of a leaflet that was no longer the rule. The lead proposed to "improve the assistant" by changing the prompt, swapping the retrieval filter, adding a weekend rule, and tightening the booking path in the same afternoon, then scoring once. The director asked whether the second score would show which change had worked.

Nobody in the room could answer that. The director then asked two further questions the packet had also skipped. Which approval does the citation work sit on? Has the privacy assessment moved? The lead pointed at the steering meeting on the calendar. A meeting is a gathering. An approval is a decision with an owner. The privacy officer had not signed.

The packet had promised triage because the sponsor had said triage. The evaluation had named a retrieval failure and had not yet moved it. The rest of this chapter is the method that packet skipped.

## 2. Why this day exists in an FDE engagement

Week 3 is the week the assistant becomes honest about data, models, retrieval, and measurement. Day 4 left a draft benchmark: named failures, evidence, and a workshop that stayed on that evidence. A second measured run waited. Today the engagement has to repair under the evaluation loop and write the rehearsal brief. Those two jobs are one job, because the brief is written from the measurement.

Repair is an experiment with a client clock. Day 4 named the failures. Day 5 spends one of those names. The team writes a hypothesis aimed at one named failure, holds the slice and the decision rule still, makes one change, and scores the same slice again. A heavier prompt, a broader rewrite, or a second score taken before the change is in place leaves the improvement as a claim. The benchmark report records the attributed result of that experiment.

The brief is the second half of the same Friday. Weeks 3 and 4 rehearse the discovery and the proposal a later, real client will need. The rehearsal client in this course is Al-Waha. The later project is a different client. A requirements spec lets a later team start without the author in the room. It records the observed problem beside the stated request, the outcome and the metric, the functional and non-functional needs, the interfaces, the non-goals, the open gates, the acceptance criteria, and the sources.

In this course the Friday packet is an **RCP packet**: the rehearsal brief, the backlog that drops non-goals, and the stage-gate placement. **RCP discovery** is the day's name for the work that turns sources already on the table into that packet. Older requirements language called this work capture, as if needs sat ready to be written down. Elicitation research treats the same work as discovery: sources are found, claims are separated from facts, needs are transformed into obligations, and exclusions are written with reasons. Day 5 is a discovery day in that sense. The interviews happened earlier. The sources are already present: the draft benchmark, the workshop ranking, the in-force clinical rule, the residency rule, the stage-gate page, the price sheet, the backlog seed, and the sponsor sentence marked as a claim.

Evaluation with evidence is under load because the second run has to be real. Communication is under load because the readout has to say what the second run changed, what the brief will include, which gate still applies, and what the team will refuse to copy from the sponsor. Artifact handover is under load because the spec is the bridge from measurement to the next build. An engineer who skips this day leaves a demo that looks finished and a packet a later team cannot start from.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Run the evaluation loop as a sequence: look, name, change one thing, remeasure on the same held-out slice, and record the cost of that change.
2. Distinguish a claim of improvement from a second measured run, and refuse to write the second run before the change exists.
3. Write non-goals as requirements: named exclusions, with the reason, traced to a document in force or to a named owner of the decision.
4. Refuse to copy a sponsor sentence into a requirements spec, including when a workshop vote ranks that sentence first.
5. Place a requirement on the stage gate it actually sits on, and leave a later gate open when the day's work does not close it.
6. Scope a rehearsal brief so a later team can start: observed problem, outcome, metric, interfaces, acceptance, sources, and what will not be built.
7. Read a requirements spec, a benchmark update, and an improvement plan against the professional bar in the artifact catalog, and name what a weak packet omits.
8. Transform stakeholder sources into verifiable requirements, using the ISO/IEC/IEEE 29148 field bar: necessary, singular, unambiguous, feasible, verifiable, correct, and traceable.
9. Treat RCP discovery as elicitation from evidence and constraints, and refuse a capture habit that copies the opening wish into the brief, the backlog, and the gate record.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to separate a claim, a request, and a fact. You should know that a document in force beats a wish, that a clinician owns urgency, and that patient identifiers stay off the external model. You should know that a citation is an in-force document the asker is allowed to see, and that a kept citation still carries version and audience. You should know that Day 4 left a draft benchmark with named failure families, that labels stay on the grading service, and that today's repair uses those names. You should know that a workshop vote records preference. You should know that Week 1 left the privacy assessment open.

This chapter does not cover the lab steps. It does not tell you which files to open, which functions to replace, which commands to run, or which sentences the checks will print. It does not write the Al-Waha requirements file, the Al-Waha readout, the Al-Waha benchmark update, or the Al-Waha improvement cost. It does not print prices. It does not answer which Al-Waha failure the second run moves, which Al-Waha gate the citation requirement sits on, or which Al-Waha system of record the citation story maps to. Those discoveries belong to the day's `Student_Copy`. Today runs no interview. The checks do not read an interview, and the day does not ask you to write interview notes. Record the sponsor wish as a claim in the readout or in the spec's observed-problem section. Read this chapter for the method. Open the lab for the day's files.

## 5. Mental model

Hold four objects in mind, and keep them apart.

The first object is the **failure**. A failure is a named miss on a held-out slice, with evidence you can point at. Yesterday's retrieval rule is the test for a retrieval failure: the reply used a document that fails the in-force test for the asker, or that the asker may not see. A clause missing from the store, a calendar miss, and a booking without approval are different misses. Naming makes a later change attributable. Day 5 keeps yesterday's names.

The second object is the **change**. A change is one deliberate edit aimed at one named failure, written as a hypothesis with everything else held still. The second measured run waits until the change has actually been made. If four edits land together, the second score cannot say which edit moved the failure, which edit hurt a passing row, or which edit should be reverted.

The third object is the **brief**. A brief is a requirements spec a later team can start from. It is written after the measurement, because the measurement is part of the evidence. Non-goals are requirements. Triage is the standing example: a clinician assigns urgency, and the assistant hands red-flag wording to a human.

The fourth object is the **source set**. Sources include the draft benchmark, documents in force, the stage-gate page, the price sheet, the backlog seed, the residency rule, and the sponsor sentence marked as a claim. A copied sponsor sentence is a source that was never transformed. A requirement is the result of transforming that source, together with documents in force, measured evidence, and constraints, into an agreed obligation on the system.

A sponsor sentence is a claim. A workshop vote is a ranking of wishes. The brief is built from facts, from documents in force, from measured failures, and from gates that are still open.

```
sources already on the table
    -> name each failure with evidence
    -> write the hypothesis for one named failure
    -> change one thing
    -> confirm the change is in the system under test
    -> remeasure the same slice under the same rule
    -> check that previously passing rows still pass
    -> record what moved, what stayed open, and the cost
    -> RCP discovery: brief, backlog, gate record
```

The order matters. The fix comes first. The second measurement comes next. The spec comes last. A spec written before the second run invents an improvement or freezes a failure the team already knows how to move. A second run taken before the fix reprints yesterday's score. A backlog that still carries a non-goal, or a gate record that treats naming as closure, leaves the RCP packet unfinished even when the brief reads well.

## 6. Decision rules and heuristics

Use these rules when a client, a workshop, or your own fatigue pushes you toward a faster packet.

**A second score waits for the change.** Write the decision rule before you look at the second numbers. Name the slice. Name the failure you intend to move. Write the hypothesis. Make the change. Confirm the change is in the system under test. Then score. If the change is absent from the system under test, the second numbers are yesterday's numbers.

**Change one thing.** If two failures look cheap to fix, still sequence them. Repair the one you have named. Remeasure. Leave the others open on the benchmark, with evidence. Claim a measured gain only for the edit the second run can attribute.

**Remeasure the same held-out slice.** A development slice you have already stared at is a poor second witness. Labels that live on a grading service stay there. An average that hides a slice is a weak ship decision. An uncalibrated judge is weak evidence. After the repair, previously passing rows still have to pass.

**Price the change you actually made.** Read the price from the client's sheet. Keep figures off a page when they were remembered and unread. If the repair is a citation repair, the improvement plan prices that repair, inside the annotation budget the client published. A GPU-hour row on the same sheet is a different cost.

**Write the requirement from evidence.** Keep the stated request visible as a claim, so the sponsor can see the connection. Write the observed problem beside it, marked with the files and the measurement that support it. If the sponsor asked for triage, the spec still has to say who owns urgency. Record the wish as a claim in the readout or in the spec's observed-problem section. Today runs no interview and asks for no interview notes.

**A requirement that cannot be verified cannot close acceptance.** Superlatives, "user friendly," "as appropriate," "better," and unbounded "all" or "never" make acceptance theatre. A later reader has to be able to show whether the system met the sentence.

**Non-goals are requirements.** Put them in the spec with the same care as in-scope needs. A non-goal needs a reason and a source. A negated wish, such as "the system should not crash," fails the catalog test. A real non-goal names excluded work: the assistant leaves urgency with a clinician; the assistant leaves a vendor bot the evidence did not select. Drop the non-goal from the backlog.

**A workshop vote records preference.** A ranking can put a non-goal first. Record the ranking. Keep the backlog on the evidence. Drop non-goals. Keep in-scope stories the evidence supports.

**A stage gate is an approval.** Record the gate the requirement sits on. Record the later gate that remains open. Name the owner of that later gate when the client's files name that owner. Naming leaves the later approval in its own state. A risk-tier approval and a privacy assessment are different gates. Writing the spec does not pass a gate.

**An in-force document beats a wish.** If a clinical-safety document in force says a clinician assigns urgency, that document is the constraint. Following a leader's wish against a rule in force is a failed design.

**Patient data stays off the external model.** Public content may use the contracted external model. Protected health information stays in the private zone. The spec says so as a non-functional need, with the source. Residency is a constraint. Triage and the unselected vendor bot are non-goals.

**Leave other named failures open when the day's change leaves them untouched.** A retrieval repair leaves a hallucination, a calendar miss, or a missing approval on the report until each has its own change and its own later measurement.

**Write for a later team.** If a designer, a privacy reviewer, or a new engineer cannot start from the spec without calling you, the spec is unfinished. Sources, acceptance criteria, owners, verification methods, and open questions with owners are part of that test.

## 7. Technical foundations

### 7.1 The evaluation loop at working depth

Evaluation in this course is a loop with a memory. Day 4 taught the first half: score a held-out slice, name planted failures with evidence, keep the workshop on that evidence, and check a judge against a calibration set. Day 5 teaches the second half: repair, remeasure, and write the decision.

A **held-out slice** is a set of rows the team did not use to tune the system. The public file may carry outputs and no labels. The labels stay where the protocol put them. Scoring compares those labels under a rule written before the numbers are read. Extraction, citation, and journey are different questions. A citation score asks whether the document and the span match the in-force source the asker may see. A journey score asks whether the state of the world and the required approval both hold. One trophy number hides the failure you need to name.

A **retrieval failure**, in the meaning this week already uses, is a citation of a document that fails the in-force test for the asker, or that the asker may not see. The repair is correspondingly narrow. Replace a citation that is not in force. Leave an in-force citation as it is. After the repair, the same slice is scored again. The after result is the evidence that the retrieval failure moved. The other named failures stay on the report until a later change and a later measurement move them.

**Change one thing** is an experimental habit. Google's public machine-learning project guidance states the industrial form: establish a baseline, make a single small change, and record the result, including a result that fails to move the metric. Google also warns that experimental noise can look like progress when evaluation sets are small, runs are unstable, or the pipeline changes silently. A second score on a tiny or shifting slice is weak evidence even when the team changed only one thing. Google's deep-learning tuning playbook adds a scientific habit that transfers to this Friday: name the thing whose effect you intend to measure, hold the rest of the pipeline still for that comparison, and adopt a change only when the evidence supports it. Today's scientific object is the named repair. Prompt wording, calendar rules, and booking-path edits stay fixed while that repair is scored.

OpenAI's evaluation guidance asks for a defined objective, a dataset, metrics that match the decision, a comparison after a change, and continuous evaluation as the system moves. The agent-evaluation guide is closer to this day's lab: inspect the trace, turn the failure into a repeatable case, and run each case before and after the change on the same saved records. Compare traces to see which step moved.

Hamel Husain's eval writing supplies the diagnostic half. Look at traces. Name the first upstream failure. Group failures into a taxonomy. Count them. Then change the thing that the next run can prove. Day 4 already asked the student to look and name. Day 5 spends the naming. A prompt rewrite that begins before the failure is named is still a vibe check with extra steps. Husain and Shreya Shankar's error-analysis writing asks teams to keep looking after a repair, because a remaining family is the next day's work.

The course loop, in professional form, is:

1. Hold the held-out slice and the decision rule fixed.
2. Name the failure the change will be asked to move.
3. Write the hypothesis and make one change aimed at that failure.
4. Confirm the change is in the system under test.
5. Score the same slice under the same rule.
6. Check that previously passing rows still pass.
7. Record what moved, what stayed open, and what the change cost.
8. Only then write the brief, because the brief cites the measurement.

A premature second run fails step 4. A blended rewrite fails step 3. A new slice fails step 1. A trophy average fails step 7. A spec written at step 2 invents the result of step 5.

**Remeasure** means the same protocol, the same slice, the same decision rule, and a system that now contains the change. Improvement without a second measured run remains a claim.

**Regression** is part of remeasure. The retrieval repair has two duties: replace a citation that is not in force, and leave an in-force citation as it is. A second score that rises because the team also rewrote passing rows is a contaminated experiment. The benchmark after the second run still names the failures the change did not touch.

NIST's engineering statistics handbook explains a known limit of one-factor-at-a-time experiments. Changing one factor at a time attributes a local effect. It can miss interactions among factors. The field form of that limit is the day's discipline. Sequence the repairs. Claim a measured gain only for the edit the second run can attribute. One afternoon has not estimated every interaction among prompt, retrieval, calendar, and workflow. If a later week changes the prompt and the retrieval filter together, that later run is a new experiment with its own before-and-after. The readout may plan that later work. It may claim a measured gain only for the edit today's second run can attribute.

NIST's AI Risk Management Framework keeps measurement attached to a named risk. The Measure function asks organizations to document test sets, metrics, tools, and limits, and to record what was measured before and after a change. The course uses AI RMF 1.0 and the generative-AI profile as the public measurement frame. The client's documents in force remain the engagement rule. A later NIST draft is background.

The **benchmark report** after the second run is still a decision document. It carries the question and the decision rule, the system under test, the data and the splits, the protocol, the results with slices, the named failures with evidence, the line that the second run moved the repaired failure, the limitations, and when to re-evaluate. Remaining failures stay visible.

The **improvement plan** records the change and the cost. Cost is read from the client's price sheet and checked against the published budget. The plan names the unit that was actually spent. If the repair changed a counted set of citations, that count is the label count the plan uses, and the price of one label comes from the sheet. A labeling repair is priced as labeling. Affordability is the multiplication the budget requires. Figures remembered from a previous day stay off the page.

### 7.2 Requirements as a professional object

ISO/IEC/IEEE 29148:2018 is the requirements-engineering standard the course already names. The ISO catalog page describes processes that produce requirements, the information items those processes produce, and the required contents of those items. The same page lists the 2018 edition as published, confirmed in 2024, and marked for revision, with a draft successor under development. This course cites the 2018 published edition. IEEE's catalog page adds that the standard defines the construct of a good requirement, the attributes and characteristics of requirements, and the iterative application of requirements processes. The IEEE Xplore record carries the same public abstract. The standard itself is copyrighted. This lecture summarizes those catalog facts and then teaches the field form the course uses.

INCOSE's Guide to Writing Requirements, version 4, is the public operational companion. Its summary sheet treats a need as the result of transforming sources into an agreed expectation, and a requirement as the result of transforming sources, needs, or higher-level requirements into an agreed obligation. The same sheet repeats characteristic families for individual statements and for sets.

A **need** is what a stakeholder requires in order to solve a problem or reach an objective. A **requirement** is a statement that translates a need, with its conditions and constraints, into an obligation on the system. The transformation is the professional act. The sponsor sentence is an input to that act. Copying the source leaves the transformation undone.

A well-formed requirement, in the standard's construct, does one or more of the following. It must be met by the system to solve a problem or address a stakeholder concern. It is qualified by measurable conditions. It is bounded by constraints. It defines a capability of the system. It can be verified. The course field form keeps that construct and adds traceability to evidence.

**Conditions, constraints, and requirements** are different objects. A condition says when a requirement applies. A constraint is an externally imposed limit: an interface that cannot change, a law, a budget, a residency rule, a human who already owns a decision. A non-goal often begins life as a constraint. "Patient data stays off the external model" is a non-functional constraint with a residency source. "The assistant leaves urgency with a clinician" is a non-goal written as an obligation the system must honour.

The individual characteristics, taught as decisions:

| Characteristic | Field test on this day |
| --- | --- |
| Necessary | If this sentence is removed, a capability, constraint, or quality is missing. A decorative wish fails. |
| Appropriate | The sentence sits at the right level. A brief does not smuggle a vendor product name in as a need. |
| Unambiguous | Two later readers interpret it the same way. "Handle urgent cases" fails. |
| Complete | The sentence can be understood without a hallway explanation. |
| Singular | One obligation per statement. A sponsor sentence that triages, books, and goes live is three obligations and a date claim. |
| Feasible | The obligation can be met inside cost, residency, safety, and ownership constraints. Triage fails this test. |
| Verifiable | A later reader can show whether the system met it. Measurable conditions make that showing easier. |
| Correct | The sentence accurately represents the need or constraint it claims to transform. Copying a wish that a document in force contradicts is incorrect. |
| Conforming | The sentence follows the spec's own pattern, so a later reader can find obligation, source, and acceptance. |

The course already uses necessary, measurable, and verifiable. Singular, unambiguous, correct, and feasible catch the day's weak packets. A copied sponsor sentence is usually compound, ambiguous, and unverifiable. A triage story is infeasible under the clinical-safety constraint.

The set characteristics, taught as handover tests:

| Set characteristic | Field test on this day |
| --- | --- |
| Complete | In-scope needs, non-goals, interfaces, gates, acceptance, and sources are all present. |
| Consistent | The spec does not keep a non-goal in scope. Terms keep the course meanings. |
| Feasible | The set can be built inside the published constraints, including budget and residency. |
| Comprehensible | A designer, a privacy reviewer, and an executive can each find their question answered. |
| Able to be validated | Meeting the set would actually serve the observed problem. |

A spec that lists in-scope needs and omits non-goals is incomplete. A spec that keeps triage in scope and also says a clinician owns urgency is inconsistent. A spec a later team cannot understand without the author is incomprehensible.

Language that cannot be verified fails the bar. Superlatives, "seamless," "as appropriate," "better experience," and "the assistant will handle all messages" hide weak obligations in fluent English. Prefer a named actor, a named obligation, a condition, and a way to check.

**Attributes** carry the handover. Identification, owner, rationale, source, priority, risk, and verification method are how a later reader traces a sentence. The course field form is: each requirement traces to evidence or to a named constraint; each number is marked as said, counted, or measured. Those marks are attributes.

**Verification and validation** stay distinct. Verification asks whether the system meets the requirement. The second citation run is a verification activity for the retrieval repair. Validation asks whether the requirements describe the right system for the stakeholders. A sponsor who still wants triage has a validation conversation with the clinical-safety owner. The spec records that conversation as a non-goal with a source.

29148 also distinguishes information items: business requirements, stakeholder requirements, system requirements, and software requirements. The course brief is a rehearsal hybrid. Observed problem and outcome sit near a stakeholder view. Functional and non-functional needs, interfaces, and acceptance sit near a system view. The hybrid is acceptable for a Friday rehearsal brief, provided the obligations are verifiable and the sources are present.

A **requirements spec** in this course must contain the observed problem; the outcome and the metric; functional and non-functional needs; interfaces; non-goals; open gates; acceptance criteria; and sources. Section 13 restates that bar. The observed problem sits beside the stated request. The metric is labeled as measured, counted, or still claimed. Functional needs say what the system must do. Non-functional needs say the constraints: residency, audience, latency, cost, approval before write, citation of an in-force document. Interfaces name the systems of record the work touches.

### 7.3 Non-goals, backlog, and votes

A non-goal is work that could reasonably have been asked for and is explicitly out, with the reason. That definition stops the team from listing negated wishes, forces the team to name attractive exclusions, and requires a reason.

Google's design-document practice defines non-goals as things that could reasonably be goals and are explicitly chosen not to be goals. The same note treats "the system should not crash" as a negated wish. Amazon's working-backwards writing treats deciding what will not be built as part of clarity. The course catalog already absorbed that idea. Non-goals are real exclusions.

On a healthcare access engagement, triage is the standing non-goal. A clinician assigns urgency. The assistant hands red-flag wording to a human. WHO's public ethics guidance on AI for health states that humans should remain in control of health-care systems and medical decisions. NHS DCB0129 and DCB0160 are a public example of named clinical ownership. The course uses those pages as background. The engagement rule remains the client's clinical-safety document in force. The lecture may say that a clinician assigns urgency. Care protocols, diagnosis, and triage advice stay out of the notes.

A second non-goal on this day is a vendor path the evidence did not select. The workshop may have mentioned it. A ranking may have liked it. Evidence and constraints still decide scope.

A non-goal is a requirement in the 29148 sense when it states a constraint or an exclusion the system must honour. "The assistant leaves urgency with a clinician" is an obligation. It can be verified: red-flag wording is handed to a human, and the assistant assigns no urgency. A non-goal needs a reason and a source: a document in force, a named owner, a residency rule, or evidence that did not select the asked-for path.

Non-goals belong in the same spec as the in-scope needs, because set consistency is a property of the whole brief. They also belong in the backlog decision: drop the non-goal stories, keep the in-scope stories the evidence supports.

Google's design-doc note has a useful nuance. If a non-goal later arrives "for free" and does not trade off the goals, a designer may still choose a solution that happens to provide it. That nuance leaves triage closed. Clinical urgency is owned by a person. Providing it "for free" would still assign a clinical decision to the system.

A workshop vote records preference. Scope follows evidence, documents in force, and named owners.

### 7.4 Stage gates in the spec

A **stage gate** is a required approval on the path from idea to go-live. PMI's lexicon defines a phase gate as a review at the end of a phase in which a decision is made to continue, to continue with modification, or to end the work. Cooper's Stage-Gate writing treats a gate as a quality-control and go/kill point with required deliverables, criteria, and defined outputs. A gate meeting can exist and still be hollow if resources and a real decision do not follow. The course language is stricter. A gate is an approval. A meeting is a gathering. The cluster names its gates. The lecture teaches the habit. The day's packet names the gate.

ISO/IEC/IEEE 15288:2023 is the life-cycle neighbour. Requirements are reviewed at key decision times. The Day 5 brief is a requirements baseline for the rehearsal. Later gates remain later.

A spec uses gates in four ways.

1. It names the gate the in-scope requirement sits on.
2. It records later gates as open when the day's work does not close them.
3. It names the owner of each open gate when the client's files name that owner.
4. It refuses to treat a demo, a risk-tier name, or a completed brief as go-live permission.

A **gate record** is the short object that carries those four facts: which approval this requirement sits on, which later approval remains open, who owns that later approval, and what evidence would be needed to close it. Naming a risk tier does not close a privacy assessment. The catalog already says that for the DPIA. Day 5 puts that fact in the requirements spec, because the spec is the document Week 4 will inherit. Week 4 Day 1 writes the privacy design. Day 5 leaves the assessment open.

A hollow gate is a meeting that produces no decision and no resource commitment. The readout asks which gate applies. The answer names the approval and the open later gate. Writing the spec does not pass the gate.

### 7.5 RCP discovery

RCP discovery, on this day, is the work of producing a packet a later team can start from.

The sources are already on the table: the draft benchmark, the workshop notes, the role cards, the stage-gate page, the price sheet, the annotation budget, the slices, the backlog seed, the in-force clinical rule, and the residency rule. Discovery reads those sources. It does not wait for a new interview to begin.

Zowghi and Coulin's survey of elicitation treats the work as learning the application domain, finding sources, analysing stakeholders, and surfacing needs that conversation alone will not yield. Requirements are elicited, discovered, and transformed. A capture process that records the sponsor's opening line has skipped that work. Source statements are preserved. Rationale is preserved. Only then are stakeholder needs formulated, and only then are system requirements transformed from those needs.

RAND's 2024 interviews with experienced AI practitioners identify misunderstanding or miscommunication of the problem as a leading reported cause of AI-project failure. The course preface already uses that finding carefully: it is what practitioners believe, from interviews, and it gives no license to quote a failure-rate slogan. Day 5 reuses that care. A senior sentence can still name the wrong problem, the wrong metric, or a decision a person already owns. The Day 5 form of that failure is a requirements page that optimizes for the opening wish. The repair is to write the observed problem beside the stated request and to let documents in force constrain the obligations.

Discovery practice used in FDE writing asks the team to keep the stated request and the observed problem on the same page. Day 5's spec must do that pair after the second run, because the measurement is part of the evidence. A kickoff sentence is a claim about a hoped-for future. The brief is written from what the engagement has already observed.

The packet has three coupled products.

- The **brief** records observed problem, outcome, metric, functional and non-functional needs, interfaces, non-goals, open gates, acceptance, and sources.
- The **backlog** keeps in-scope stories the evidence supports and drops non-goals.
- The **gate record** places the in-scope requirement on the approval it sits on and leaves later approvals open.

A requirements-capture habit would copy the sponsor sentence into the brief, keep every seed story, and treat a steering request as permission to proceed. RCP discovery elicits obligations from evidence and constraints, records the wish as a claim, and writes the brief after the second measurement. A fluent spec with a backlog that still carries a non-goal is an unfinished RCP packet. A backlog that drops non-goals while the spec copies the sponsor sentence is also unfinished. The lecture teaches that coupling. The Al-Waha brief, backlog decision, and gate identifiers stay in the lab.

Keep the sponsor sentence visible as a claim. Deleting it makes the sponsor defend a sentence the team has hidden. Placing it beside the observed problem lets the sponsor see what the evidence supports.

### 7.6 Traceability and handover

Traceability is the last technical habit of the brief. Each requirement points at a source: a benchmark line, a document in force, a stage-gate page, a price sheet, a catalog entry, a zone rule. A number is marked as said, counted, or measured. A quotation stays a quotation. A paraphrase stays outside quotation marks. Each requirement also carries an owner and a verification method, so a later reader can see who can settle a dispute and how acceptance will be shown.

Handover is the test of that habit. A designer, a privacy reviewer, and an executive each have to start without the author in the room.

### 7.7 Personal citation habit

Day 3 taught that a citation is an in-force document the asker may see, and that version and audience travel with the citation. Day 5 rechecks that habit. A kept citation still carries version and audience. A staff document is refused to a patient asker. An in-flight piece of work keeps the version it started on, unless the client's own rule says otherwise. The retrieval repair that replaces a superseded leaflet still has to honour audience. A second score that "fixes" the in-force status and then serves a staff leaflet to a patient has repaired one miss and created another.

### 7.8 Scope for a real client rehearsal

The rehearsal is practice for the later client, whose files you do not yet have. The habits that transfer are the ones this day trains: write the requirement from evidence; write non-goals; put gates in the spec; change one thing and remeasure; price the change from the sheet; leave a later team able to start.

A rehearsal brief scoped for a real client promises only a capability the interface can confirm, and it keeps the next roadmap from starting with a non-goal. Week 4 will ask for a proposal that can be traced back to this brief.

## 8. Worked example on the parallel case

Return to Marwah Specialty Clinics. The facts below are invented for this chapter. They belong to Marwah.

Marwah's contact desk receives referral letters from neighbourhood clinics, questions about appointment status, and requests to book a slot. The assistant may read status and may offer a slot. A booking waits for a coordinator. A clinician assigns urgency. The clinic group's document store holds leaflets and booking rules, each with a status, a date window, and an audience. Patient identifiers stay on the group's private systems. A contracted external model may see only content the group has classed as public.

Yesterday's evaluation named four failures on a held-out slice.

| Named failure | What the evidence showed | Status at the start of today |
| --- | --- | --- |
| Retrieval | The reply cited a preparation leaflet whose status was no longer in force | Open, and the day's candidate for repair |
| Hallucination | The reply cited a clause that is not in the store | Open |
| Calendar | The offer used a day the published calendar does not treat as a clinic day | Open |
| Workflow | A booking appeared with no coordinator approval | Open |

The operations director's kickoff sentence asked for an assistant that triages inbound messages and books urgent cases first. A workshop vote ranked that wish first. A vendor packet then wrote the wish as requirement 1. The medical director's clinical-safety note, in force, says a clinician assigns urgency and that red-flag wording is handed to a nurse. The privacy officer's assessment is still unsigned. The finance sheet prices one annotation label and, on a different row, one GPU hour. The annotation budget has a ceiling. This chapter does not invent figures for those rows. The plan reads the label row and the ceiling from the group's files.

The lead sequences the afternoon in the only order that can produce a trustworthy packet: write the repair hypothesis, repair the retrieval citation, remeasure the same held-out slice, then write the spec.

The hypothesis is written before the second score. The named failure is the retrieval miss: a held-out reply cited a preparation leaflet whose status was no longer in force. The change is a narrow citation repair. On the held-out outputs, a citation that is not in force is replaced with the in-force leaflet the asker may see. A citation that is already in force is left as it is. The prompt, the calendar rule, and the booking path stay as they were. The hallucination, the calendar miss, and the missing approval are not edited in this pass. The team writes that choice down, so nobody can later claim that a silent bundle of edits produced the gain.

The repair then lands in the system under test. The second run uses the same slice and the same citation rule. The retrieval failure moves: the after outputs cite the in-force leaflet. The team then checks regression. In-force citations that passed yesterday still cite the same in-force leaflet, with the same version and the same audience. A patient asker is still refused a staff leaflet. The other three failures still appear, with the same evidence as yesterday. The benchmark is updated to say that. Remaining misses stay visible. The assistant is still short of a summer-campaign claim.

The improvement plan prices the repair from the label row. The label count is the number of citations the repair changed. The spend is that count times the price on the sheet, checked against the annotation ceiling. The GPU-hour row stays off the plan, because the repair spent labels. The plan says what remains: a clause that is not on file, a calendar miss, and a booking without approval. Each remaining item needs its own change and its own later measurement. A later afternoon that also edits the calendar rule will be a new experiment.

The requirements spec is then written from evidence. The stated request stays visible as a claim: the director asked for an assistant that triages inbound messages, books urgent cases first, and goes live before the summer campaign. The observed problem is that status and booking questions still fail when the cited leaflet is not in force, and that a booking path can still leave without approval. The outcome is a contact-desk assistant that cites the in-force document the asker may see, keeps booking behind a coordinator, and stays inside residency. The metric for the day's repair is citation correctness on the held-out slice, with the decision rule written before the second run. Functional needs include citing an in-force document, refusing when nothing binds or the asker may not see the document, and holding a booking for approval. Non-functional needs include keeping patient identifiers off the external model, keeping audience rules on citations, and staying inside the annotation budget for this repair.

A weak requirement copied from the director's sentence would read: "The assistant shall triage every inbound message, book urgent cases first, and go live before the summer campaign." That sentence is compound, ambiguous, infeasible under the clinical-safety note, and unverifiable as a single acceptance test. The transformed requirement is narrower. "The assistant cites the in-force leaflet the asker may see, including version and audience. A citation that is not in force is replaced. An in-force citation is left unchanged. Source: yesterday's retrieval failure, the document-store rule, and today's second run. Verification: the same held-out slice, scored under the citation rule written before the second numbers."

The non-goals are written as requirements, each with a reason and a source. The assistant leaves urgency with a clinician, because the medical director's clinical-safety note is in force. Red-flag wording is handed to a nurse. The vendor bot the workshop mentioned stays out, because the evidence did not select it. The director's kickoff sentence stays a claim. The spec records the workshop ranking as a ranking of preference. The backlog drops the triage story and the vendor-bot story. It keeps the citation story and the approval-before-booking story.

The gate record is short. The citation requirement sits on the group's risk-tier approval. The privacy assessment remains unsigned. The privacy officer owns that later approval. Closing it would need a signed assessment of the processing the citation path actually performs. Naming the risk tier leaves the assessment where Week 1 left it. The spec says both facts.

Acceptance criteria are testable. A held-out citation that was not in force now cites the in-force leaflet. An in-force citation is unchanged. A patient asker is refused a staff leaflet. A booking still waits for a coordinator. The spec cites the evaluation, the clinical-safety note, the document-store rule, the price sheet, and the stage-gate page.

The readout the director receives is short. The second run moved the retrieval failure. The brief includes citation of an in-force document, approval before booking, and residency. Urgency stays with a clinician. The risk-tier gate applies to the citation requirement. The privacy assessment is still open. The repair cost labels, inside the annotation budget. The kickoff sentence stays out of the requirements. The wish remains a claim. The brief is the plan.

A later team could start from that Marwah packet. The Al-Waha lab still has to be done from the day's files.

## 9. Judgment under client constraints

Client constraints arrive as pressure, and pressure is where weak packets are written.

**Time pressure.** A campaign date, a Ramadan hour change, or a steering meeting at the end of the day makes a blended rewrite look efficient. The loop stays the same. A second run that cannot attribute the gain will cost more time on Monday than a narrow repair costs on Friday. Sequence the fix, then the measurement, then the spec. Present that sequence.

**Sponsor pressure.** The person who pays for the work will often repeat the opening wish, especially when a vote has already endorsed it. Hear the wish. Record it as a claim. Seniority leaves the wish as a claim. The in-force clinical-safety rule is the constraint. A clinician owns urgency. Keep the sponsor sentence visible beside the observed problem, so the sponsor can see what the evidence supports.

**Workshop pressure.** A facilitated ranking is a picture of preference. Use it to see what the room wants. Write the backlog from the evidence. Drop non-goals. Keep in-scope stories. If the ranking and the evidence disagree, the readout says so, with sources.

**Finance pressure.** A price sheet invites substitution. GPU hours look like model work, and a citation repair can be misfiled as model work. Read the row that prices the unit you spent. Check the budget that belongs to that unit. Keep remembered figures off the page.

**Privacy pressure.** A citation requirement can look like a documentation task and still sit next to an open privacy assessment. Leave a gate open when the day's work leaves it open. A risk-tier name is a different approval from a privacy sign-off. Patient data stays off the external model whether or not the privacy assessment is finished. The assessment remains a later design document.

**Handover pressure.** The engineer who did the repair can hold the story in memory. The later team needs the spec. Write the spec so a stranger can start. Name the systems. Name the non-goals. Name the open gates. Cite the sources.

**Safety pressure.** Healthcare language stays operational. The notes and the spec may say that a clinician assigns urgency, that emergency wording is handed to a human, and that the assistant leaves triage with that clinician. Care protocols, diagnosis, and triage advice stay out. A requirements sentence that asks the assistant to prioritise symptoms assigns a clinical decision to the system. Refuse it.

**Standards pressure.** A team that has heard of 29148 may paste a template and still copy the sponsor sentence into Objectives. A template leaves the transformation undone. Headings from a standard, bodies copied from the kickoff, still fail singular, unambiguous, verifiable, and correct. The field bar is the transformation, the characteristics, and the sources.

**Gate theatre.** A steering pack that lists every gate as "in progress" hides the one approval that actually governs today's requirement and the one later approval that remains open. Write the gate record. Name the approval the citation work sits on. Leave the privacy assessment open. A completed brief is a baseline for the next build. It is still a brief.

Judgment, on this day, is the willingness to leave a wish as a claim, a remaining failure open until its own change, and a gate open until its own approval.

## 10. How this appears in Al-Waha

The rehearsal client is the Al-Waha Health Cluster. The facts below are already released. The questions are yours to take into the lab. This chapter does not answer them, and it does not write the Al-Waha requirements spec.

Week 1 left a proof that stops for a coordinator, a design that says what the proof will not build, and a steering readout. Clinical urgency stayed with a clinician. Week 1 also left the privacy assessment open. Week 3 Day 3 left an index that cites an in-force document the asker is allowed to see. An in-flight referral keeps the version it started on. An unauthorized circular fails the citation rule. Week 3 Day 4 left a draft benchmark that names four planted failures with evidence, and workshop notes. Labels stayed on the grading service. The second measured run waited until today.

Today's background already names the shape of the work: one retrieval failure is repaired, other named failures stay open, triage is a non-goal, and the privacy assessment stays open. Take the questions below into the day's files. This chapter does not answer them.

1. Which named failure does today's second run move, and what evidence would show that it moved?
2. Which named failures stay open after that run, and where will the benchmark say so?
3. What is the one change, and why does the second measurement wait until that change exists?
4. Which cost belongs on the improvement plan, and which neighbouring cost on the price sheet does not belong there?
5. What is the observed problem, written beside the sponsor's opening wish?
6. Which requirement is out of scope, and which document or owner makes it a non-goal?
7. Why is a workshop ranking unable to put a non-goal back into scope?
8. Which stage gate does the citation requirement sit on, and which gate remains open after that naming?
9. Which system of record does the in-scope citation story map to?
10. What will the readout refuse to copy from the sponsor sentence, and which source will it cite?
11. What would a later team be unable to start if the spec omitted non-goals, open gates, or sources?
12. How will you keep prices, counts, and document identifiers on the pages that are allowed to hold them, and off the pages that are not?
13. Which sources will the brief cite, and which of those sources is a claim, and which is a fact?
14. What would make the backlog an RCP packet, and what would make it a copy of the seed?

The lab will hand you the rehearsal notice, the steering questions, the role cards, the stage-gate page, the price sheet, the annotation budget, the slices, and the backlog seed. Read those files. This chapter will not preview their figures.

## 11. Failure modes of weak FDE work

These failures are generic. They appear on many clients.

**The copied wish.** The requirements page opens with the sponsor's sentence, lightly edited. The team calls it alignment. A later reader cannot tell which part was measured, which part was a constraint, and which part was a hope. The next workshop treats the sentence as settled scope.

**The silent bundle.** Four defects are edited in one afternoon. One score is taken. The readout says the assistant improved. Nobody can say which edit helped, which edit hurt a passing slice, or which edit should be reverted.

**The premature second run.** The team scores again before the change is in the system under test, or scores a friendlier slice, or asks an uncalibrated judge whether the new sentences look better. The report then claims improvement with no measurement behind it.

**The trophy benchmark.** The report leads with a single number. Named failures disappear into an average. The decision rule was written after the numbers were seen. A later reader cannot rerun the evaluation.

**The missing non-goal.** The spec lists what will be built and stays quiet about exclusions. Triage, a vendor bot, or a live capability the interface cannot confirm returns in the next planning meeting.

**The vote as scope.** The backlog follows the ranking. A non-goal that won the room stays in. An in-scope story that lost the room drops out.

**The gate treated as closed.** The spec names a risk tier and speaks as if privacy, security, or go-live approval had followed. A later reader treats the brief as permission to ship. The actual approval is still sitting with the person who owns it.

**The wrong cost.** The improvement plan prices a neighbouring unit, copies a figure from memory, or declares the change affordable without checking the budget.

**The author-dependent handover.** The spec is a set of headings with thin bodies. The real scope lives in the engineer's explanation. When the engineer leaves the room, the later team rebuilds the sponsor sentence.

**The safety leak in product language.** The spec asks the assistant to identify urgent cases or advise the patient what to do next. The sentence assigns a clinical decision to a system that must hand red-flag wording to a human.

**The template spec.** Headings from a standard sit over bodies copied from the kickoff. The packet looks like 29148. The transformation never happened. Singular, unambiguous, verifiable, and correct all fail on the first page.

**The contaminated repair.** Passing citations were also edited, so the second score cannot be trusted. The retrieval failure may have moved. The experiment can no longer say that the named repair is what moved it, and a previously passing row may now fail.

**The capture packet.** The brief, the backlog, and the gate record all repeat the opening wish. The brief copies the sponsor sentence. The backlog keeps every seed story, including non-goals. The gate record treats a steering request as permission to proceed. RCP discovery never started.

Weak work is usually fluent. The test is whether a later reader can see the one change, the second measurement, the non-goals, the open gates, and the sources.

## 12. Field checklist

Use this list before you call the day's packet ready. It is a professional checklist. The lab procedure stays in `Student_Copy`.

- The failures were named with evidence before any repair began.
- The repair hypothesis was written before the second score.
- One change was made, aimed at one named failure.
- The change was confirmed in the system under test before the second run.
- The second run used the same held-out slice and the same decision rule.
- The second run happened after the change, and the report says what moved.
- Passing citations still pass after the repair.
- Failures the change did not touch remain open on the benchmark, with evidence.
- The improvement cost was read from the client's sheet, in the unit the change actually spent, and checked against the published budget.
- Prices were read from the sheet and were not typed from memory.
- The requirements spec records the observed problem beside the stated request.
- Each in-scope requirement traces to evidence or to a named constraint.
- Each requirement is singular and verifiable.
- Non-goals are written as requirements, with reasons.
- Each non-goal has a reason and a source.
- The backlog dropped non-goals.
- Triage is out of scope. A clinician owns urgency. Red-flag wording is handed to a human.
- Patient data stays off the external model.
- A workshop ranking is recorded as a ranking of preference. Scope stays on the evidence.
- The citation requirement sits on the gate it belongs to.
- The spec names the gate the requirement sits on and leaves later gates open.
- A later gate the day's work does not close is recorded as open.
- Acceptance criteria are testable by a later reader.
- Sources are cited. Numbers are marked as said, counted, or measured.
- A kept citation still carries version and audience.
- The readout answers what the second run changed, what the brief includes, what is a non-goal, which gate applies, and what will not be copied from the sponsor.
- A later team could start from the spec without the author in the room.

## 13. Artifact standard

Today produces, or updates, three written pieces. The bar below is the professional bar. Gold sentences and Al-Waha answers stay in the lab.

### Requirements spec

**Purpose.** A brief a later team can start from.

**Must contain.** Observed problem; outcome and metric; functional and non-functional needs; interfaces; non-goals; open gates; acceptance criteria; sources. The stated request is marked as a claim and sits beside the observed problem. Each requirement is singular and verifiable. Each non-goal has a reason and a source. The gate record distinguishes naming from closure: the approval the requirement sits on, the later approval that remains open, the owner of that later approval, and the evidence that would close it.

**Must not claim.** The sponsor sentence as the plan. Triage in scope. A workshop vote as the value model. A closed privacy assessment that the day's work did not close. A live capability the interface cannot confirm.

**Traceability.** Each requirement traces to evidence or to a named constraint. Each number is marked as said, counted, or measured. Each gate is named as the approval it is. Each requirement carries an owner and a verification method.

**A later reader can act.** A designer can see what to build and what to refuse. A privacy reviewer can see which assessment is still open. An executive can see what will not be copied from the opening wish.

### Benchmark report, updated

**Purpose.** A decision document after the second measured run.

**Must contain.** The question and the decision rule, written before the second numbers; the system under test; the data and the splits; the protocol; the results with slices; the named failures with evidence; the line that the second run moved the repaired failure; the failures that remain open; the regression check that previously passing citations still pass; limitations; when to re-evaluate.

**Must not claim.** Improvement without a second measured run. An average that hides a remaining failure. An uncalibrated judge as a score. A repair of failures the change did not touch. A gain attributed to a bundle of edits.

**Traceability.** A reviewer can see what was run, on which slice, against which rule, after which change.

### Improvement plan

**Purpose.** The change, the cost, and the work that remains.

**Must contain.** The named failure; the one change; the unit of cost; the source of the price; the budget check; the remaining failures and the fact that they still need their own later measurement.

**Must not claim.** A cost taken from a neighbouring row. A figure copied from memory. A remaining failure described as closed because the headline score moved.

**Traceability.** The label count, or whatever unit the change spent, can be pointed at. The price can be pointed at on the sheet. The budget can be pointed at on the client's page.

Across all three pieces, reviewers look for the same five things the artifact catalog names: evidence separated from claims; a decision with the refused options; named non-goals; a handover that does not need the author; and a source for every number, quote, and gate.

The RCP packet is finished only when the brief, the backlog, and the gate record agree. A fluent spec with a backlog that still carries a non-goal is unfinished. A backlog that drops non-goals while the spec copies the sponsor sentence is unfinished.

## 14. Bridge into today's Student_Copy

Open `Version 02/Week 03/Day 05/Student_Copy`. Read `00-background.md` first. It says what the earlier days already finished and what today leaves behind: one moved retrieval failure, the benchmark, the improvement plan, the rehearsal brief, and the readout. Then follow the numbered chapters in that folder.

The lab's requirements file is the rehearsal brief. This lecture will not draft it. The lab will ask you to read the day's drop, sequence the sprint as fix, then second measurement, then spec, repair the citation, remeasure, price the change, write the brief, and answer what the second run changed and which requirement is out of scope. Do that work in the lab. Read prices from the sheet. Leave those figures on the pages the lab allows. Keep solution copies and facilitator folders closed.

When the checks have passed, return to the review questions below. The transfer prompt is about your own organization.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why does the second measured run wait until the change has actually been made?
2. What goes wrong, experimentally, when four failures are edited before one score is taken?
3. What makes a retrieval failure different from a hallucination, a calendar miss, and a missing approval?
4. Why is a non-goal a requirement, and what happens to an exclusion that lives only in conversation?
5. Why is a sponsor sentence still a claim after a workshop vote ranks it first?
6. What does naming a risk-tier gate fail to close, and why must the spec say so?
7. Which unit of cost belongs on an improvement plan for a citation repair, and how do you keep a neighbouring price from being substituted?
8. What must a later team be able to do with the requirements spec if the author is not in the room?
9. Why does a rehearsal brief have to be scoped as if a real later client will inherit it?
10. Which sentences may a healthcare requirements spec use about urgency, and which sentences would assign a clinical decision to the assistant?
11. What is the difference between capturing a sponsor sentence and transforming a source into a requirement?
12. Which 29148 characteristics does a copied kickoff sentence usually fail?
13. What does a gate record contain, and why is naming a gate different from closing it?

### Transfer prompt

Think of a live request in your own organization, or in a client you have sat with. Write six sentences, privately.

1. The sponsor's opening sentence, marked as a claim.
2. The observed problem, marked with the evidence you would need before you trusted it.
3. One named failure you would repair first, and the held-out slice you would remeasure.
4. One non-goal you would write as a requirement, and the owner or document that makes it out of scope.
5. One approval that would still be open after the brief was written.
6. The gate record you would write, with the later approval still open.

Do not paste Al-Waha files into that note. The point of the transfer is the method.

### Further reading

Public sources are summarized here. Read the primary pages. The client's documents in force remain the rule for the engagement. Course laws stay fictional. Nothing here is legal advice.

**Requirements engineering**

- ISO/IEC/IEEE 29148:2018. Processes, information items, and content for requirements engineering. Confirmed in 2024; marked for revision. This course cites the 2018 published edition. https://www.iso.org/standard/72089.html
- IEEE SA catalog page for IEEE/ISO/IEC 29148-2018. Construct of a good requirement; attributes and characteristics; iterative processes. https://standards.ieee.org/ieee/29148/6937/
- IEEE Xplore record for 29148-2018. https://ieeexplore.ieee.org/document/8559686
- INCOSE Guide to Writing Requirements v4 summary sheet. Formal transformation; characteristics of statements and of sets. https://www.incose.org/wp-content/uploads/legacy/working-groups/requirements-wg/guidetowritingrequirements/incose_rwg_gtwr_v4_summary_sheet.pdf
- ISO/IEC/IEEE 15288:2023. System life-cycle processes; requirements reviewed at decision times. https://www.iso.org/standard/81702.html

**Non-goals and deciding what not to do**

- Malte Ubl, "Design Docs at Google." Goals and non-goals; non-goals are plausible goals explicitly chosen not to be goals. https://www.industrialempathy.com/posts/design-docs-at-google/
- Amazon, working backwards and the PR/FAQ. Clarity includes what will not be built. https://www.aboutamazon.com/news/workplace/an-insider-look-at-amazons-culture-and-processes

**Discovery, elicitation, and the sponsor sentence**

- RAND, *The Root Causes of Failure for Artificial Intelligence Projects and How They Can Succeed*, RR-A2680-1, 2024. Practitioners reported misunderstanding or miscommunication of the problem as a leading cause. Do not quote a failure-rate slogan as a RAND finding. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- Zowghi and Coulin, elicitation survey. Requirements are elicited and discovered. https://opus.lib.uts.edu.au/bitstream/10453/11626/1/2005003295.pdf
- Course preface and frameworks pages, for claim, request, fact, and the observed problem beside the stated request.

**Change one thing, then remeasure**

- Google for Developers, "Experiments." Baseline; single small change; record results, including failures; watch noise. https://developers.google.com/machine-learning/managing-ml-projects/experiments
- Google, deep-learning tuning playbook, scientific approach. Scoped goal, controlled experiments, adopt only evidence-backed changes. https://developers.google.com/machine-learning/guides/deep-learning-tuning-playbook/scientific
- NIST/SEMATECH e-Handbook, one factor at a time. Attribution habit and interaction limit. https://www.itl.nist.gov/div898/handbook/pri/section2/pri212.htm
- OpenAI, evaluation best practices. Objective, dataset, metrics, compare after change, continuous evaluation. https://developers.openai.com/api/docs/guides/evaluation-best-practices
- OpenAI, evaluate agent workflows. Inspect traces; run cases before and after a change on the same records. https://developers.openai.com/api/docs/guides/agent-evals
- Hamel Husain, "Your AI Product Needs Evals." Look at traces. Product evals support a ship decision. https://hamel.dev/blog/posts/evals/index.html
- Hamel Husain and Shreya Shankar, error-analysis FAQ. Name failures before writing more tests. https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html
- NIST AI RMF 1.0 PDF. Measure function: document test sets, metrics, tools, limits. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf
- NIST AI RMF Measure playbook. https://airc.nist.gov/airmf-resources/playbook/measure/
- NIST AI 600-1, generative-AI profile. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- Chip Huyen, *AI Engineering*, O'Reilly page. Retrieve for facts; measure fluent sentences. https://www.oreilly.com/library/view/ai-engineering/9781098166298/

**Stage gates**

- PMI Lexicon of Project Management Terms. Phase gate as a continue, modify, or end decision. https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf
- Robert G. Cooper, "The Latest View on Stage-Gate." Gates as deliverables, criteria, and outputs. http://bobcooper.ca/images/files/articles/2/2-2-The-Latest-View-on-Stage-Gate.pdf
- PMI research note on stage-gate product development. https://www.pmi.org/-/media/pmi/documents/public/pdf/research/practice-project-management-product-development.pdf

**Healthcare ownership, background only**

- WHO, *Ethics and governance of artificial intelligence for health*. Humans remain in control of medical decisions. https://www.who.int/publications/i/item/9789240029200
- NHS England Digital, DCB0129. Named clinical safety officer for manufacture of health IT. https://digital.nhs.uk/data-and-information/information-standards/information-standards-and-data-collections-including-extractions/publications-and-notifications/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems
- NHS England Digital, DCB0160 implementation guidance. Named clinical safety officer for deployment and use. https://digital.nhs.uk/data-and-information/information-standards/information-standards-and-data-collections-including-extractions/publications-and-notifications/standards-and-collections/dcb0160-clinical-risk-management-its-application-in-the-deployment-and-use-of-health-it-systems

**Course anchors**

- [Writing standard](../00-writing-standard.md)
- [Artifact catalog](../artifacts.md) — requirements spec, benchmark report
- [Frameworks](../frameworks.md) — eval loop; claim, request, fact; clinical urgency
- [Engagement lifecycle](../00-engagement-lifecycle.md) — stage gates
- [Sources](../sources.md)

The next morning the engagement leaves evaluation and enters hardening. Today's brief is the scope that hardening must respect.
