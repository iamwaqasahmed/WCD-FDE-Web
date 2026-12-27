# Week 3 Day 05 expert companion — Change one thing, then write the brief

Read the morning chapter first. This companion is the optional companion. It carries the remaining mechanisms, the 2024–2026 sources, and review questions. It does not solve the simulation. It does not write the Al-Waha requirements file, the Al-Waha readout, or the Al-Waha improvement cost. It prints no Al-Waha prices. Al-Waha stays questions.

The parallel case remains Marwah Specialty Clinics, a fictional private clinic group. Marwah facts in this companion are invented. They are not Al-Waha facts.

## 1. How to use this companion

The morning chapter teaches the Friday decision: change one thing, remeasure, then write a brief a later team can start from. This companion goes deeper on experiment design, the requirements construct and 29148 currency, stories versus requirements and INVEST, fit criteria, two-way traceability, MoSCoW versus the Day 4 value model, discovery in 2024–2026, and the executive readout with cost.

Use the companion after the morning lecture, or after you finish the chapter. Healthcare language stays operational. A clinician assigns urgency. The assistant hands red-flag wording to a human. Care protocols, diagnosis, and triage advice stay out.

## 2. Experiment design

Friday's repair is an experiment with a client clock. The scientific object is one named failure. Everything else in the system under test stays still for that comparison.

### 2.1 Hypothesis, factors, and levels

A **hypothesis** on this day names the failure the change will be asked to move, the edit that aims at that failure, the slice, and the decision rule written before the second numbers. On Marwah, the named failure is a held-out reply that cited a preparation leaflet whose status was no longer in force. The edit replaces a citation that is not in force and leaves an in-force citation as it is.

A **factor** is a candidate edit the team could make. The vignette named four: the prompt, the retrieval filter, a weekend or calendar rule, and the booking path. A **level** is a setting of that factor. Friday uses two levels for the teaching contrast: the edit is absent, or the edit is present.

The held-out slice, the decision rule, the scoring path, and the labels' location are **held factors**. They are not free to move between yesterday's run and today's run. A friendlier slice, a rule written after the numbers, or a development file the team has already stared at changes the experiment into a different activity.

### 2.2 Why one change attributes

Google's machine-learning project guidance asks teams to establish a baseline, make a single small change, and record the result, including a result that fails to move the metric. If four edits land together, the second score cannot say which edit helped, which edit hurt a passing row, or which edit should be reverted.

OpenAI's agent-evaluation guide asks teams to run each case before and after a change on the same saved records. Hamel Husain's eval writing asks teams to look at traces, name the first upstream failure, then change the thing the next run can prove. Day 4 named. Day 5 spends the naming.

**Regression** is part of the same experiment. The retrieval repair has two duties: replace a citation that is not in force, and leave an in-force citation as it is. A second score that rises because the team also rewrote passing rows is a contaminated experiment. Previously passing citations still have to pass, with version and audience intact. A patient asker is still refused a staff leaflet.

### 2.3 The factorial contrast Friday does not spend

NIST's engineering statistics handbook defines a full factorial design in two levels. A design in which every setting of every factor appears with every setting of every other factor is a full factorial. If there are *k* factors, each at two levels, the design has 2^*k* runs. The handbook's table is the arithmetic:

| Number of factors | Number of runs in a 2^k full factorial |
| --- | --- |
| 2 | 4 |
| 3 | 8 |
| 4 | 16 |
| 5 | 32 |

Four candidate edits, each present or absent, produce 2^4 = 16 runs. Those sixteen runs would occupy every combination, estimate main effects, and estimate interactions. Friday does not spend those sixteen runs. Each run would need the intended combination in the system under test, a scored pass of the same held-out slice, a regression check, and a cost record. The client clock buys one attributed run.

The contrast has two failure modes.

The first failure mode is the silent bundle. The team changes all four edits and scores once. That afternoon occupies one corner of the sixteen-run cube, the corner in which every edit is present, and then claims a result the cube has not measured. The second score cannot attribute the gain.

The second failure mode is the fake factorial. The team talks as if it had estimated interactions, although it scored only yesterday's system and today's system after one edit. One-factor-at-a-time occupies two neighbouring corners. It can attribute a local effect. It cannot estimate the cube.

NIST's handbook also states the known limit of one-factor-at-a-time. Changing one factor at a time attributes a local effect and can miss interactions among factors. The field form of that limit is sequence. Repair one named failure. Remeasure. Claim a measured gain only for the edit the second run can attribute. If a later week changes the prompt and the retrieval filter together, that later run is a new experiment with its own before-and-after. The readout may plan that later work. It may claim a measured gain only for the edit today's second run can attribute.

A fractional factorial scores a chosen subset of the sixteen corners. It is still more than Friday spends. Changing one thing is not the same as understanding every interaction.

### 2.4 Noise, confirmation, and remaining failures

Google warns that experimental noise can look like progress when evaluation sets are small, runs are unstable, or the pipeline changes silently. A second score on a tiny or shifting slice is weak evidence even when the team changed only one thing. The decision rule is written before the second numbers. Labels stay where the protocol put them. An uncalibrated judge is weak evidence.

**Confirm the change is in the system under test** before the second run. A second score taken while the old citation path is still serving reprints yesterday's numbers. The report then claims improvement with no measurement behind it.

Remaining named failures stay on the benchmark. A retrieval repair leaves a hallucination, a calendar miss, or a missing approval visible until each has its own change and its own later measurement. Husain and Shreya Shankar's error-analysis writing asks teams to keep looking after a repair, because a remaining family is the next day's work.

NIST AI RMF 1.0 and the generative-AI profile keep measurement attached to a named risk. The Measure function asks organizations to document test sets, metrics, tools, and limits, and to record what was measured before and after a change. The client's documents in force remain the engagement rule. A later NIST draft is background.

## 3. Requirements construct and 29148 currency

### 3.1 What the published standard is for

ISO/IEC/IEEE 29148:2018 specifies the processes that produce requirements for systems and software, the information items those processes produce, and the required contents of those items. IEEE's catalog page adds that the standard defines the construct of a good requirement, the attributes and characteristics of requirements, and the iterative application of requirements processes. The standard itself is copyrighted. This companion summarizes catalog facts and teaches the field form the course uses. It does not paste clauses.

INCOSE's Guide to Writing Requirements, version 4, is the public operational companion. A need is the result of transforming sources into an agreed expectation. A requirement is the result of transforming sources, needs, or higher-level requirements into an agreed obligation. The sponsor sentence is a source. Copying the source leaves the transformation undone.

### 3.2 Currency: 2018 remains published; DIS 29148 is not in force

The ISO catalog page for ISO/IEC/IEEE 29148:2018, fetched for this companion, lists the 2018 edition as published. It records that the publication was last reviewed and confirmed in 2024, and that this version remains current. The same page marks the standard for revision and says a successor is expected to replace it.

That successor is **ISO/IEC/IEEE DIS 29148**. DIS means Draft International Standard. The DIS catalog page lists the draft as under development, in the enquiry phase with ISO members, at stage 40.60, close of voting. The page says the draft will replace ISO/IEC/IEEE 29148:2018. A document in ballot is not a published International Standard. It is not in force.

IEEE's catalog page lists IEEE/ISO/IEC 29148-2018 as an active standard, published in 2018.

The course cites the 2018 published edition. A team that cites DIS 29148 as the current rule has cited a draft. Discovery still starts from documents in force. A draft standard is the same kind of object as a draft circular: useful as background, unused as the engagement rule. When a successor is later published, the engagement will cite the published successor. Until that publication, the 2018 edition remains the published standard.

ISO/IEC/IEEE 15288:2023 is the life-cycle neighbour. Requirements are reviewed at key decision times. The Day 5 brief is a requirements baseline for the rehearsal. Later gates remain later.

### 3.3 Construct, conditions, and constraints

A **need** is what a stakeholder requires in order to solve a problem or reach an objective. A **requirement** is a statement that translates a need, with its conditions and constraints, into an obligation on the system.

A well-formed requirement, in the standard's construct, must be met by the system to solve a problem or address a stakeholder concern. It is qualified by measurable conditions. It is bounded by constraints. It defines a capability of the system. It can be verified. The course field form keeps that construct and adds a source, a fit criterion, and a two-way trace.

A **condition** says when a requirement applies. A **constraint** is an externally imposed limit: an interface that cannot change, a law, a budget, a residency rule, a human who already owns a decision. "Patient data stays off the external model" is a non-functional constraint with a residency source. "The assistant leaves urgency with a clinician" is a non-goal written as an obligation the system must honour.

The individual characteristics catch weak packets: necessary, appropriate, unambiguous, complete, singular, feasible, verifiable, correct, and conforming. A copied sponsor sentence is usually compound, ambiguous, and unverifiable. A triage story is infeasible under the clinical-safety constraint.

The set characteristics are handover tests: complete, consistent, feasible, comprehensible, and able to be validated. A spec that omits non-goals is incomplete. A spec that keeps triage in scope and also says a clinician owns urgency is inconsistent.

**Verification** asks whether the system meets the requirement. The second citation run is a verification activity for the retrieval repair. **Validation** asks whether the requirements describe the right system. A sponsor who still wants triage has a validation conversation with the clinical-safety owner. The spec records that conversation as a non-goal with a source.

### 3.4 Syllabus decomposition sits on this construct

The syllabus asks the team to translate business problems into technical requirements, define project scope, and identify implementation priorities. Decomposition is the construct applied to a compound wish. Scope is the set characteristic of completeness, including non-goals. Implementation priorities sequence what Friday spends: one named failure first, remaining failures later, blocked decisions left blocked.

## 4. Stories versus requirements, and INVEST

### 4.1 A story is a pointer

Mike Cohn's public writing treats a user story as a pointer to a requirement. The story is a placeholder for a conversation. During that conversation, stakeholders convey the details. If more detail is needed than a conversation can carry, the story may point to a diagram, a sample, or a rule. Cohn's field test is the sentence the morning chapter already used: a user story itself is too vague to be considered a requirement.

Ron Jeffries named the three parts of a story as card, conversation, and confirmation. The card is a reminder used in planning. The conversation carries the detail. The confirmation is the acceptance test that shows the story is done. A backlog that holds only cards has stored reminders. A spec that pastes those cards as obligations has skipped the conversation and the confirmation.

The course keeps the objects apart. Stories live on the backlog. Requirements live in the spec. A seed story such as "as a coordinator I want the assistant to cite the current leaflet" can stay on the backlog after discovery, provided the spec carries the transformed requirement: the assistant cites the in-force leaflet the asker may see, including version and audience. A seed story that asks the assistant to triage inbound messages is a pointer to a conversation the clinical-safety note has already closed. The backlog drops that story. The spec writes the non-goal.

### 4.2 INVEST as a story diagnostic

Bill Wake's INVEST checklist, later taken up in Cohn's *User Stories Applied*, names six qualities of a useful story: Independent, Negotiable, Valuable, Estimable, Small, and Testable. The Agile Alliance glossary records the same six words. INVEST is a diagnostic for stories. It is a different bar from the 29148 characteristics of a requirement.

| INVEST word | Story diagnostic on this day | What it does not replace |
| --- | --- | --- |
| Independent | The citation story can be planned without waiting for a calendar repair. | A requirement still needs a source and a fit criterion. |
| Negotiable | The card leaves room to agree the citation rule in conversation. | A document in force is not negotiable. Clinical ownership of urgency is not negotiable. |
| Valuable | Someone who lives with the desk cares whether citations stay in force. | Value is the Day 4 value model, not a vote. |
| Estimable | The team can discuss the size of the citation repair. | An estimate is not a measured cost. Cost is read from the sheet after the change. |
| Small | The story can finish in the day's repair. | Smallness does not make a triage story feasible. |
| Testable | The story can be confirmed by a check. | The requirement still needs a fit criterion a later reader can run. |

INVEST helps a team decide whether a backlog card is ready for conversation. It does not turn the card into a requirement. A story can be Independent, Small, and Testable and still be out of scope, because a clinician owns urgency. Negotiable does not reopen a document in force. Use INVEST to clean the backlog, then write the requirement, the fit criterion, and the two-way trace in the spec.

### 4.3 What a later team inherits

A later engineer inherits both objects. The backlog says which conversations remain. The spec says which obligations the system must meet. If the spec contains only cards, the later team will reconstruct the kickoff from memory. If the backlog still carries a non-goal story, the next planner will treat the exclusion as unfinished business.

## 5. Fit criteria

### 5.1 The Volere measurement

Suzanne and James Robertson's Volere practice treats a fit criterion as a measurement of the requirement, so a tester can decide, without a private interpretation, whether a solution fits. Their public "Ten Tests for Requirements" puts the fit criterion first: each requirement needs a fit criterion that can be used to test whether a solution meets the requirement. A requirement that says the product has to be intuitive fails that test. A fit criterion that names a first-time user, a task, and a time bound can pass it.

The course sources page states the field form: a requirement without a measurement cannot close acceptance.

A fit criterion is attached to one requirement. It names the measurement, the slice or the check, and the rule written before the numbers. It is not a slogan. It is not a hope that the replies will look better.

### 5.2 Fit criteria on Marwah

For the citation repair, the fit criterion is the held-out citation rule. On the same held-out slice, scored under the citation rule written before the second numbers:

- a citation that was not in force now cites the in-force leaflet the asker may see;
- an in-force citation is unchanged, with the same version and the same audience;
- a patient asker is refused a staff leaflet.

The second measured run is the showing. A sentence that says "citations should be better" has no fit criterion, so acceptance stays theatre.

Non-goals also need fit criteria. "The assistant leaves urgency with a clinician" can be shown: red-flag wording is handed to a human, and the assistant assigns no urgency. "The assistant leaves the unselected vendor bot out" can be shown: the booking and citation paths do not call that bot. A non-goal with no measurement will be reopened by the next workshop as if it were taste.

Approval before booking also needs a fit criterion. A booking still waits for a coordinator. A journey that writes a booking with no approval fails, even if the customer-facing sentence sounds settled.

### 5.3 Fit criterion, acceptance criteria, and the decision rule

Keep three neighbouring objects apart.

The **decision rule** is written before the second numbers. It says what result would count as the named failure having moved, and what result would block a claim of improvement.

The **fit criterion** is the measurement attached to one requirement. For the citation requirement, the fit criterion uses that decision rule on the held-out slice.

The **acceptance criteria** in the spec collect the fit criteria a later reader will actually run. They also collect the regression checks and the non-goal checks. Acceptance is the place the spec records the measurements. The fit criterion is the measurement itself.

A requirement with a fluent body and no fit criterion cannot close. A spec with acceptance headings and no measurements cannot close either.

### 5.4 Quality requirements and unbounded language

Fit criteria are especially necessary for quality requirements. "Fast," "user friendly," "as appropriate," "better," and unbounded "all" or "never" hide weak obligations in fluent English. A later reader cannot show whether the system met the sentence. Prefer a named actor, a named obligation, a condition, and a measurement.

On a healthcare access engagement, a fit criterion never becomes a care protocol. The notes may say that red-flag wording is handed to a human. They may not say how a clinician should grade urgency.

## 6. Two-way traceability

### 6.1 Backward and forward

The glossary defines two-way traceability as backward to the source, and forward to the story, check, gate, and readout line. One-way citation of a source is half the habit.

**Backward trace** answers why this sentence is here. The source may be a benchmark line, a document in force, a stage-gate page, a price sheet, a catalog entry, a zone rule, or a named owner. A number is marked as said, counted, or measured. A quotation stays a quotation. A paraphrase stays outside quotation marks.

**Forward trace** answers where this sentence will be spent. The citation requirement points forward to the backlog story that will carry the work, the held-out check that will show the fit criterion, the gate the requirement sits on, and the readout line that will tell steering what moved.

The published 2018 standard treats requirements traceability as identification of the derivation path and the allocation path. Upward, a requirement points at the need or the parent obligation it came from. Downward, it points at the story, the check, the gate, and the later artifact that will carry it. This companion uses the course field form. A copied sponsor sentence usually fails both directions: it points at a wish, and it points at no check a later reader can run.

### 6.2 A Marwah trace, written short

Take the citation requirement from the morning example.

Backward: yesterday's retrieval failure on the held-out slice; the document-store rule that a citation is an in-force leaflet the asker may see; today's second run.

Forward: the citation story on the backlog; the held-out citation check that shows the fit criterion; the group's risk-tier approval; the readout line that says the second run moved the retrieval failure.

Take the triage non-goal.

Backward: the medical director's clinical-safety note, in force; the named owner of urgency.

Forward: the backlog decision that drops the triage story; the check that red-flag wording is handed to a nurse; the readout line that leaves urgency with a clinician.

A requirement with a source and no forward trace can still be lost between the spec, the backlog, and the readout. A readout line with no backward trace is a slogan.

### 6.3 Traceability and handover

Handover is the test. A designer follows the requirement to the story and the check. A privacy reviewer follows the citation path to the open assessment. An executive follows the readout line back to the measurement and the refused wish. A Friday spec can carry the traces in the requirement's own attributes: source, story, check, gate, readout line.

## 7. MoSCoW versus the Day 4 value model

### 7.1 Three objects that teams collapse

Day 4 taught that a workshop vote records preference, and that a **value model** is a different object. The value model names the outcome that matters, the harm of a wrong answer, the constraints that cannot be traded, the evidence that would change the ranking, and the owner of any blocked decision.

**MoSCoW** is a later label. The DSDM Agile Project Framework uses four priority words: Must Have, Should Have, Could Have, and Won't Have this time. A Must is the minimum usable subset the work guarantees. A Should is important and still leaves a viable solution if it waits. A Could is desirable and is the usual contingency. A Won't Have this time is recorded so the exclusion stays visible. DSDM also warns that a simple high, medium, or low scale is weaker, because the words lack a shared meaning.

These three objects answer different questions.

| Object | Question it answers | What it cannot do |
| --- | --- | --- |
| Workshop vote | What did this room prefer? | It cannot put a non-goal into scope. |
| MoSCoW label | What priority word did the team stamp? | It cannot override a document in force. |
| Day 4 value model | What outcome, harm, constraint, evidence, and owner decide the ranking? | It cannot be replaced by a Must stamp. |

### 7.2 Why a Must on a wish fails

A copied wish can collect every popular stamp. On Marwah, the workshop ranked triage first. A planner then marked the same sentence Must, because the sponsor had said it and the campaign date was close. The Day 4 value model still says a clinician owns urgency, the harm of a wrong answer includes an urgency decision assigned to the system, and the constraint cannot be traded. A Must label on that sentence records enthusiasm. It does not move the obligation into scope.

A Must that a document in force forbids is infeasible. Feasibility is a 29148 characteristic. A priority label does not repair infeasibility.

Won't Have this time is closer to a non-goal, and it is still incomplete. DSDM records Won't so the exclusion stays visible. The course still requires a reason and a source. A Won't with no reason will be reopened. A Won't that lives only as a label, with no fit criterion, cannot be shown.

### 7.3 The order of work

Write the value model from evidence, documents in force, and named owners. Decompose surviving problems into requirements, with non-goals. If the team uses MoSCoW, apply the labels to those requirements, after the value model. Record the workshop ranking as preference. Leave the backlog on the evidence.

Implementation priorities follow the value model, the blockers, and the named failures the second run can actually move. Friday's first implementation is the named repair. Remaining named failures stay later work. A blocked decision stays blocked.

DSDM's effort guidance for Must Have is a planning heuristic for a timeboxed increment. It is not the value model.

## 8. Discovery in 2024–2026

### 8.1 Discovery still starts from evidence

RCP discovery, on this day, turns sources already on the table into a brief, a backlog, and a gate record. The interviews happened earlier. The sources are already present: the draft benchmark, the workshop notes, the in-force clinical rule, the residency rule, the stage-gate page, the price sheet, the backlog seed, and the sponsor sentence marked as a claim.

Zowghi and Coulin's survey of elicitation treats the work as learning the application domain, finding sources, analysing stakeholders, and surfacing needs that conversation alone will not yield. Requirements are elicited, discovered, and transformed. A capture process that records the sponsor's opening line has skipped that work.

RAND's 2024 interviews with experienced AI practitioners identify misunderstanding or miscommunication of the problem as a leading reported cause of AI-project failure. The finding is what practitioners believe, from interviews. It gives no license to quote a failure-rate slogan. A senior sentence can still name the wrong problem, the wrong metric, or a decision a person already owns.

Discovery practice used in FDE writing keeps the stated request and the observed problem on the same page. The stated request stays visible so the sponsor can see the connection. The observed problem is the one the files, the baseline, and the evaluation support. Day 5 writes that pair after the second run, because the measurement is part of the evidence.

### 8.2 What 2024–2026 tools change, and what they leave unchanged

A language model can draft a requirements page from a kickoff transcript. A workshop tool can cluster sticky notes. A generated backlog can look complete by Friday afternoon. Those tools change the speed of a first draft. They leave the start of discovery unchanged.

Cambridge's 2024 review by Vogelsang and Fischbach reports precision and recall that still need expert review on requirements-engineering tasks. A 2024 research system that extracts requirements from stakeholder conversations still produced false positives and false negatives, and the authors recorded the need for expert validation. Those papers are background. They are not the engagement rule.

The engagement rule is older and still current. Discovery starts from evidence and from documents in force. A generated sentence is a claim until a source, a measurement, or a named owner supports it. A generated sentence that copies the sponsor wish is still a copied wish. A generated sentence that cites DIS 29148 as the current standard has cited a draft.

A 2024–2026 assistant can also invent a fit criterion, a gate name, or a cost figure. Treat each of those as a claim. The fit criterion has to be a measurement a later reader can run. The gate has to be an approval the client's files name. The cost has to be read from the client's sheet, in the unit the change actually spent.

### 8.3 Documents in force still beat a fluent draft

If a clinical-safety document in force says a clinician assigns urgency, that document is the constraint. A generated brief that promises triage has followed a wish against a rule in force. If a residency rule keeps patient identifiers off the external model, a generated non-functional paragraph that is silent on residency has left a constraint unwritten. If the privacy assessment is still unsigned, a generated gate paragraph that speaks as if approval had followed has closed a gate the day's work did not close.

Keep the sponsor sentence visible as a claim. Deleting it makes the sponsor defend a sentence the team has hidden. Placing it beside the observed problem lets the sponsor see what the evidence supports. A generated draft that deletes the wish has hidden the claim. A generated draft that copies the wish into Objectives has skipped the transformation.

Today runs no interview. The companion does not invent an interview artifact. The wish is recorded as a claim in the readout or in the spec's observed-problem section.

## 9. Executive readout with cost

### 9.1 Answer first

Barbara Minto's Pyramid Principle asks an executive page to answer first. The Day 5 readout answers five questions a steering reader will actually ask.

1. What did the second run change?
2. What does the brief include?
3. Which requirement is a non-goal, and why?
4. Which gate applies, and which later gate remains open?
5. What did the change cost, in the unit that was spent?

The readout is a decision document. It is not a trophy sentence. "The assistant improved" omits the named failure, the remaining failures, the open gate, and the unit of cost.

### 9.2 Cost in the unit spent

The improvement plan prices the unit the change actually spent, from the client's sheet, against the budget that belongs to that unit. If the repair changed citations, the unit is labels. The label count is the number of citations the repair changed. The spend is that count times the price on the sheet, checked against the annotation ceiling. A GPU-hour row on the same sheet is a different cost. A labeling repair is priced as labeling.

The executive readout names that unit. It does not substitute a neighbouring GPU-hour row because GPU hours sound like model work. It does not type a remembered figure. This companion prints no Al-Waha prices. The lab files hold the sheet. The readout in the lab reads those files and leaves the figures on the pages the lab allows.

Affordability is the multiplication the budget requires. A plan that declares the change affordable without checking the published budget has skipped the finance half of the readout. A plan that prices a neighbouring unit has answered a different question.

On Marwah, the finance sheet prices one annotation label and, on a different row, one GPU hour. This companion does not invent figures for those rows. The plan reads the label row and the ceiling from the group's files. The readout names labels as the unit spent.

### 9.3 What the readout refuses

The readout refuses to copy the sponsor sentence into the plan. The wish stays visible as a claim. The observed problem sits beside it. Remaining named failures stay named. The later gate stays open. A readout that treats a completed brief as go-live permission has confused a baseline with an approval.

The readout also refuses a factorial claim Friday did not earn. It may say that four candidate edits were left still, and that the second run attributes the gain to the one named repair. It may not say that the team now understands every interaction among prompt, retrieval, calendar, and workflow.

## 10. Marwah defense

Use this section to rehearse the method. The facts belong to Marwah.

Yesterday named four Marwah failures: retrieval, hallucination, calendar, and workflow. The retrieval miss is the day's candidate. The other three stay open.

A practitioner defending Friday on Marwah should be able to say the following. Decomposition produces citation of an in-force leaflet, approval before booking, residency, and the triage non-goal. The experiment changes one thing. Four binary edits would need sixteen scored runs. Friday spends one attributed run. The citation story is a pointer. The spec carries the requirement, the fit criterion, and the two-way trace. The Must stamp stays a label. The citation requirement sits on the group's risk-tier approval. The privacy assessment remains unsigned. The readout names labels as the unit spent. The kickoff sentence stays a claim.

A later team could start from that Marwah packet. The Al-Waha lab still has to be done from the day's files.

## 11. How this appears in Al-Waha, as questions

The rehearsal client is the Al-Waha Health Cluster. The facts below are already released. This companion does not answer the questions, and it does not write the Al-Waha packet.

Week 1 left a proof that stops for a coordinator, clinical urgency with a clinician, and an open privacy assessment. Week 3 Day 3 left an index that cites an in-force document the asker is allowed to see. Week 3 Day 4 left a draft benchmark that names four planted failures with evidence, and workshop notes. Labels stayed on the grading service. Today's background already names the shape of the work: one retrieval failure is repaired, other named failures stay open, triage is a non-goal, and the privacy assessment stays open.

1. Which named failure does today's second run move, and what fit criterion would show that it moved?
2. Why does Friday leave a sixteen-run factorial unspent, and what would a blended afternoon fail to attribute?
3. How will you decompose the observed problem into requirements, scope, and implementation priorities?
4. Which backlog story is only a pointer, and which spec sentence is the requirement?
5. Which INVEST words can a triage story still appear to satisfy, and why does that fail to put triage in scope?
6. What two-way trace will the citation requirement carry?
7. Why is a MoSCoW Must unable to replace the Day 4 value model?
8. If a generated draft of the brief appeared this afternoon, which documents in force would you still have to read?
9. What unit of cost will the executive readout name, and on which pages will the figures stay?
10. Which gate does the citation requirement sit on, and which gate remains open?
11. Which system of record does the in-scope citation story map to?
12. What will the readout refuse to copy from the sponsor sentence?

The lab holds the rehearsal notice, the steering questions, the role cards, the stage-gate page, the price sheet, the annotation budget, the slices, and the backlog seed. Read those files. This companion will not preview their figures.

## 12. Self-paced defense questions

Answer these privately. Do not paste Al-Waha files into the note.

1. What is a factor, a level, and a run, and why does 2^4 equal 16?
2. What can one-factor-at-a-time attribute, and what interaction can it miss?
3. Why is a silent bundle one corner of the cube rather than a measurement of the cube?
4. Why does the course still cite ISO/IEC/IEEE 29148:2018, and why is DIS 29148 unused as the rule?
5. What is the construct of a requirement, and how do a condition and a constraint differ from that construct?
6. Why is a user story a pointer, and which INVEST word fails to reopen a document in force?
7. What measurement would you attach as the fit criterion for a citation requirement, and what measurement would you attach to a triage non-goal?
8. What does a forward trace add beyond a source citation?
9. How do a workshop vote, a MoSCoW label, and the Day 4 value model differ?
10. Why does 2024–2026 discovery still start from evidence and documents in force?
11. What five questions does the executive readout answer, and why must the cost line name the unit spent?
12. Which sentences may a healthcare requirements spec use about urgency?

## 13. Primary sources

Public sources are summarized here. Read the primary pages. The client's documents in force remain the rule. Course laws stay fictional. Nothing here is legal advice.

**Experiment design**

- Google for Developers, "Experiments." Baseline; single small change; record results, including failures; watch noise. https://developers.google.com/machine-learning/managing-ml-projects/experiments
- Google, deep-learning tuning playbook, scientific approach. https://developers.google.com/machine-learning/guides/deep-learning-tuning-playbook/scientific
- NIST/SEMATECH e-Handbook, one factor at a time. Attribution habit and interaction limit. https://www.itl.nist.gov/div898/handbook/pri/section2/pri212.htm
- NIST/SEMATECH e-Handbook, full factorial designs. A 2^k design with four factors has 16 runs. https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm
- OpenAI, evaluation best practices. https://developers.openai.com/api/docs/guides/evaluation-best-practices
- OpenAI, evaluate agent workflows. Before and after on the same records. https://developers.openai.com/api/docs/guides/agent-evals
- Hamel Husain, "Your AI Product Needs Evals." https://hamel.dev/blog/posts/evals/index.html
- Hamel Husain and Shreya Shankar, error-analysis FAQ. https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html
- NIST AI RMF 1.0 PDF. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf
- NIST AI RMF Measure playbook. https://airc.nist.gov/airmf-resources/playbook/measure/
- NIST AI 600-1, generative-AI profile. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence

**Requirements construct and 29148 currency**

- ISO/IEC/IEEE 29148:2018. Published; confirmed in 2024; remains current; marked for revision. https://www.iso.org/standard/72089.html
- ISO/IEC/IEEE DIS 29148. Draft International Standard under development. Enquiry phase, stage 40.60. Not in force. https://www.iso.org/standard/94091.html
- IEEE SA catalog page for IEEE/ISO/IEC 29148-2018. Active standard. https://standards.ieee.org/ieee/29148/6937/
- IEEE Xplore record for 29148-2018. https://ieeexplore.ieee.org/document/8559686
- INCOSE Guide to Writing Requirements v4 summary sheet. https://www.incose.org/wp-content/uploads/legacy/working-groups/requirements-wg/guidetowritingrequirements/incose_rwg_gtwr_v4_summary_sheet.pdf
- ISO/IEC/IEEE 15288:2023. https://www.iso.org/standard/81702.html

**Stories, INVEST, fit criteria, and priorities**

- Mike Cohn, user stories as pointers to requirements. https://www.mountaingoatsoftware.com/agile/short-answers-to-your-big-questions-about-user-stories
- Ron Jeffries, "Card, Conversation, Confirmation." https://ronjeffries.com/xprog/articles/expcardconversationconfirmation/
- Bill Wake, INVEST. https://xp123.com/invest-in-good-stories-and-smart-tasks/
- Agile Alliance glossary, INVEST. https://agilealliance.org/glossary/invest/
- Volere, "Ten Tests for Requirements." https://www.volere.org/ten-tests-for-requirements/
- Volere requirements specification template. https://www.volere.org/templates/volere-requirements-specification-template/
- DSDM Agile Project Framework Handbook, MoSCoW prioritisation. https://www.agilebusiness.org/wp-content/uploads/2026/05/DSDM-Agile-Project-Framework-Handbook.pdf
- Malte Ubl, "Design Docs at Google." https://www.industrialempathy.com/posts/design-docs-at-google/

**Discovery 2024–2026**

- RAND, RR-A2680-1, 2024. Do not quote a failure-rate slogan as a RAND finding. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- Zowghi and Coulin, elicitation survey. https://opus.lib.uts.edu.au/bitstream/10453/11626/1/2005003295.pdf
- Vogelsang and Fischbach, challenges in applying large language models to requirements-engineering tasks, 2024. https://www.cambridge.org/core/journals/design-science/article/challenges-in-applying-large-language-models-to-requirements-engineering-tasks/1FC7666F0A0B4E7091D2D4B2D46321B5
- RECOVER, requirements generation from stakeholder conversations, 2024. https://arxiv.org/abs/2411.19552

**Executive readout and healthcare ownership**

- Barbara Minto, Pyramid Principle. Answer first. Course sources page.
- PMI Lexicon of Project Management Terms. https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf
- WHO, *Ethics and governance of artificial intelligence for health*. https://www.who.int/publications/i/item/9789240029200

**Course anchors**

- [Morning chapter](Day%2005.md)
- [Writing standard](../00-writing-standard.md)
- [Artifact catalog](../artifacts.md)
- [Frameworks](../frameworks.md)
- [Glossary](../glossary.md)
- [Sources](../sources.md)

The next morning the engagement leaves evaluation and enters hardening. Today's brief is the scope that hardening must respect.
