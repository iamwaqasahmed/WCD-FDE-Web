# T17 — Scoping, non-goals, and the statement of work

This topic is about **scoping**: writing the boundary of work so a later reader can tell what will be built, what will not be built, how done will be shown, and which dependencies still sit outside the team's control. The decision it trains is which first useful production slice to accept, which plausible work to refuse as a non-goal, which acceptance criteria can close the slice, which dependencies must be named before a date is believed, and when a demonstration must stay labeled as a demo.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Scoping** draws a written boundary around a piece of work. The boundary names the outcome the client will be able to run, the slice this engagement will actually ship, the work that could reasonably have been asked for and is explicitly out, the conditions that must be true before anyone accepts the slice, and the people, systems, and approvals the slice still depends on.

A **statement of work**, often shortened to SOW, is the narrative that records that boundary for the people who will pay for the work, staff it, and later accept it. PMI's lexicon defines a statement of work as a narrative description of products, services, or results to be delivered by the project. A **project scope statement** is the companion object: project scope, major deliverables, assumptions, constraints, acceptance criteria, and exclusions. The SOW says what will be delivered. The scope statement, or the requirements brief that carries the same facts, says how a later reader will know the delivery is done.

After discovery, after a problem has been framed, and after a success metric has been named, the engineer still has to decide:

- What is the **first useful production slice**: the smallest path that changes a named operation, inside the client's real constraints, and that a later reader can accept or refuse with evidence.
- What **will not be built** in this slice, written as non-goals with a reason and a source.
- Which **acceptance criteria** can close the slice, including the checks that show a non-goal stayed out.
- Which **dependencies** sit on the path: systems of record, partner interfaces, named owners, data access, and stage gates.
- When a showing of the work is a **demo labeled as a demo**, and when the same showing is being asked to stand in for production.

A weak engineer treats the sponsor's opening sentence as the scope. A professional engineer writes the observed problem beside that sentence, cuts the work to a slice the client's systems can keep, names the exclusions, attaches measurements, and labels every demonstration for what it is.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a client outcome. Outcome ownership means the client's operation has changed, and that someone other than the original builder can still run the path. That judgment fails when the written scope is a wish.

RAND's 2024 interviews with experienced AI practitioners named misunderstanding or miscommunication of the problem as a leading reported cause of AI-project failure. Treat that finding as what those practitioners believe. Do not quote a failure-rate slogan. A senior sentence can still name the wrong problem, the wrong metric, a decision a person already owns, or a capability the client's interface cannot confirm. If that sentence is copied into the SOW, the team will spend the engagement building the wish.

Scoping is also how an FDE stays inside the client's estate. Some facts arrive as events. Some arrive as a nightly file. Some decisions already belong to a named person. A slice that promises a live confirmation the partner cannot give will look finished in a demo and fail on the first real request.

The syllabus asks participants to define a limited and achievable project scope, to translate business problems into technical requirements, and to identify implementation priorities. Weeks 5 and 6 put that habit on a real client. The written boundary is what lets a later team start, what lets steering refuse a date the evidence cannot support, and what lets an operator know which capability was never promised.

The engagement lifecycle already states the rule: done is not a demo. Done is a working path, a named constraint, a measured result, and an artifact a later reader can use. Scoping is where that sentence becomes a document.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Separate a claim, a request, and a fact when a sponsor, a workshop, or a change request asks for more work.
2. Name the first useful production slice: the user, the start event, the system of record, the human step, the zone, and the harm of a wrong answer.
3. Write what will not be built as non-goals, each with a reason and a source, and drop those items from the backlog.
4. Attach acceptance criteria that a later reader can run, including fit criteria for in-scope obligations and checks that a non-goal stayed out.
5. List dependencies with an owner, a clock, and the evidence that would show the dependency is actually available.
6. Label a demonstration as a demo, and refuse to treat that demonstration as acceptance, as a closed stage gate, or as go-live permission.
7. Distinguish a statement of work, a requirements brief, a design note, a change request, and a steering readout.
8. Sequence a later inclusion request against the interface the client actually runs, and refuse a live capability the interface cannot confirm.
9. Write a SOW a later team can start from, without the author in the room.

## 4. Prerequisites

This topic assumes two earlier topics.

[T15 — Problem framing and use-case selection](T15-problem-framing.md) trains the decision of which problem is worth solving, which use case is in play, and which work is blocked because a person already owns the decision. Scoping starts after that choice. A slice of the wrong problem is still the wrong problem.

[T04 — Outcome ownership and success metrics](T04-outcome-metrics.md) trains the habit of naming the outcome, the unit, the clock, the success event, and the denominator. Acceptance criteria inherit that metric. A SOW that promises "faster claims" with no named unit cannot close.

You should also already be able to separate a claim, a request, and a fact, as the [frameworks](../Lecture%20Notes/frameworks.md) page states. A document in force beats a wish. A system of record beats a dashboard. A metric needs a denominator.

Neighboring topics deepen adjacent skills: [T16](T16-baselines-measurement.md) for the baseline, [T18](T18-stakeholder-mapping.md) for who can accept and operate, [T59](T59-requirements-writing.md) for requirements craft, and [T61](T61-delivery-judgment.md) for commercial trade-offs. This page stays on the boundary.

## 5. Mental model

Hold eight objects in mind, and keep them apart.

The first object is the **stated request**: the sponsor's sentence, a workshop ranking, or a change request a leader issued. It is a claim until evidence supports it. It stays visible in the SOW. It does not become the plan by being copied under a requirements heading.

The second object is the **observed problem**: the difficulty the files, the interviews, and the measurements support, written beside the stated request. RAND's interviews describe leaders who ask for a pricing algorithm when the decision they actually need is the price that protects margin. Write the observed problem from evidence, then scope the slice that can move it.

The third object is the **first useful production slice**. A slice is useful when a named user can finish a named job on a path the client can operate. It is a production slice when it runs against the systems, zones, identities, and human steps the client actually has, or when the SOW names the remaining mock as a known limit. A thin slice starts at a real event, applies the client's rules, and stops at a named human step. The first useful production slice is that thin slice after it has been sequenced against live constraints, or the next honest increment after the proof.

The fourth object is the **non-goal**: work that could reasonably have been in scope and is explicitly out, with the reason. "The system should not crash" is a negated wish. "The assistant will not settle a claim" is a non-goal when a named adjuster owns settlement. A non-goal is a requirement: the system must honour the exclusion, and a later reader must be able to show that it did.

The fifth object is the **acceptance criterion**. PMI defines acceptance criteria as the conditions that must be met before deliverables are accepted. Volere practice attaches a **fit criterion** to each requirement: the measurement that lets a tester decide whether a solution fits.

The sixth object is the **dependency**: a person, system, approval, dataset, credential, or partner interface the slice needs and does not itself create. A named dependency has an owner, a clock, and a test of availability.

The seventh object is the **demo**: a showing of a path, often on sample data, a mock, or a scripted conversation. It is labeled as a demo in the title, the opening sentence, and the readout. A demo can prove that a path exists on the sample. It cannot, by itself, prove production identity, a live partner confirmation, a closed privacy assessment, or an outcome metric with a denominator.

The eighth object is the **statement of work** itself. The SOW records the observed problem, the slice, the non-goals, the deliverables, the acceptance criteria, the dependencies, the open gates, the demo label where a showing is planned, and the sources. A later team should be able to start from it.

```
stated request (claim)
        |
        v
observed problem (evidence)
        |
        v
first useful production slice ----+---- non-goals (what will not be built)
        |                         |
        v                         v
acceptance criteria          backlog drops the non-goals
        |
        v
dependencies and open gates
        |
        +---- demo, labeled as a demo, if a showing is needed
        |
        v
statement of work a later team can start from
```

The order matters. Framing and metrics come first. The slice is cut next. Exclusions are written with the slice. Acceptance is attached before anyone builds. Dependencies are named before a date is believed. A demo, if shown, is labeled before the room treats it as done.

**Product scope** is the features of the thing being delivered. **Project scope** is the work required to deliver that product, including documentation, training, and handover. **Sequencing** is an order of work. **Promising** is a claim about capability. A professional no names the sequence that can still be kept.

## 6. Decision rules

Use these rules when a client, a workshop, a date, or your own fatigue pushes you toward a wider sentence.

**Write the observed problem beside the stated request.** Keep the sponsor sentence visible as a claim. Scope the slice from the observed problem, the documents in force, and the named owners.

**Cut to the first useful production slice.** Name the user, the start event, the system of record, the human step, the zone, and the harm of a wrong answer. If a person already owns the decision, that decision stays with the person. The slice may prepare the file. It may not take the decision.

**Write what will not be built.** Every plausible neighbour of the slice is a candidate non-goal: auto-settlement, a second product line, a live confirmation the partner cannot give, a decision a named owner already holds, a vendor path the evidence did not select. Each non-goal needs a reason and a source. Drop the non-goal from the backlog.

**A document in force beats a wish.** A draft is not in force. A superseded circular is not a citation.

**Attach acceptance criteria a later reader can run.** Each in-scope obligation needs a fit criterion. Each non-goal needs a check that the exclusion held. A success metric names numerator, denominator, window, clock, and source.

**Name dependencies before you believe a date.** For each dependency, name the owner, the clock, and the evidence of availability. An unread partner interface is an unread dependency. An unapproved stage gate is an open gate. Naming a risk tier leaves a later privacy assessment in its own state.

**Label a demo as a demo.** Put the label in the title, the first sentence, and the readout. Say which data the showing used, which systems were mocks, and which gates remain open. A demo does not close acceptance. A demo does not skip a go-live gate.

**Sequence inclusion. Promise only what the interface can confirm.** Record a change request before building it. Read the partner interface. If the partner publishes a nightly file and no live confirmation call, the honest slice is queued work against that file. A live capability waits until a live interface exists and has been proven. Say no with a sequence.

**Decompose before you prioritise.** Split a compound wish into singular obligations. Write scope, including non-goals. Then identify implementation priorities from evidence, blockers, and the value model. A workshop vote records preference. A MoSCoW label records a priority word. Neither puts a non-goal back into scope.

**A user story points. A requirement obliges.** Keep stories on the backlog. Write obligations in the brief, with a source and a fit criterion.

**Write for a later team.** Sources, fit criteria, two-way traces, owners, and verification methods are part of the test. "Call the original builder" is not an operating model.

**Evidence that would change the decision.** A live partner interface that exists and has been proven. A named owner who transfers a decision in a document in force. A measured baseline that shows the current slice cannot move the outcome. A closed gate the SOW had left open. A dependency that arrives, or a dependency that fails. Until that evidence exists, the slice, the non-goals, and the open gates stay as written.

## 7. Foundations at working depth

### 7.1 Statement of work, scope statement, and neighbouring documents

PMI's lexicon keeps several objects distinct. A statement of work is a narrative description of products, services, or results to be delivered. A project scope statement describes project scope, major deliverables, assumptions, and constraints. Acceptance criteria are the conditions that must be met before deliverables are accepted. Project exclusions identify what is excluded. The published PMBOK discussion of Define Scope treats the scope statement as the baseline for evaluating whether a later request sits inside or outside the project's boundaries.

A typical SOW names purpose, in-scope work, out-of-scope work, deliverables, acceptance criteria, dependencies, period of performance, applicable constraints, and the owner of acceptance. The field test: a later reader can state what will be delivered, what will not be delivered, how acceptance will be shown, and what the delivery still depends on.

Keep neighbouring documents in their jobs. The SOW is the delivery boundary. The requirements brief holds singular obligations, fit criteria, traces, non-goals, and open gates. The design note says why this design won. The change request records a named alteration of a running system. The steering readout is a decision request. The demo script is a labeled showing of a path.

ISO/IEC/IEEE 29148:2018 remains the published requirements-engineering standard. The ISO catalog lists the 2018 edition as published, confirmed in 2024, and marked for revision. ISO/IEC/IEEE DIS 29148 is a draft under development. A draft is not in force. Cite the 2018 published edition as the field bar for necessary, unambiguous, singular, feasible, and verifiable obligations. A copied sponsor sentence is usually compound, ambiguous, and unverifiable.

### 7.2 The first useful production slice

The engagement lifecycle calls an early movement "prove a thin slice." A thin slice starts at a real event, applies the client's rules, and stops at a named human step. The first useful production slice is the same cut after the team has to live with the client's estate.

A slice is **useful** when it changes a named operation for a named user. A fluent conversation that leaves the system of record unchanged is a showing, not yet a useful slice.

A slice is a **production** slice when the SOW is honest about the estate. A mock-backed proof can still be the right slice for a midpoint review, provided the SOW and the readout say that the proof ran against a mock. A private-cloud URL with a health probe is a different slice from that mock. A partner file path is a further slice.

Cut the slice with six questions. Who is the user, and what job do they finish? What start event begins the path? Which system of record holds the fact? Which human step remains, and who owns it? Which zone may hold the data? What harm follows a wrong answer, and which acceptance check would catch that harm?

The smallest approach that can work still governs the family inside the slice. If the fact is in a table, start with a query, a rule, or a workflow. If the answer is a document that can change, retrieve and cite. If the fact lives in a live system, call a tool. A language model is a later candidate.

A slice that tries to be the whole product spends the clock on neighbours the first user does not need. The professional cut is the smallest path that a named user can finish and that a later reader can accept.

### 7.3 What will not be built

A non-goal is a plausible goal that was explicitly excluded, with the reason. Google's design-document note is the public source: non-goals are things that could reasonably be goals. If a non-goal later arrives without trading off the goals, a designer may still choose a solution that happens to provide it. That nuance does not reopen a decision a person owns, a residency rule, or a live capability the interface cannot confirm.

Amazon's working-backwards writing treats deciding what will not be built as part of clarity. The SOW names the expensive adjacent version someone in the room assumes is included.

Write each non-goal as a requirement: the exclusion, the reason, the source, the fit criterion, and the backlog action that drops the story. Common non-goals include a decision a named person already owns; a live confirmation the partner interface cannot give; a second site or product line the current slice has not evidenced; a vendor path the evidence did not select; a write that would skip required human approval; and a heavier model when a query, a rule, or a retrieval path already clears the measured gate.

In a healthcare engagement, a clinician assigns urgency. The assistant hands emergency wording to a human. The assistant does not triage, diagnose, or advise on care. The same shape appears on other clients: an adjuster settles a claim; an inspector decides a permit; a supervisor ranks a breakdown.

A spec that lists in-scope needs and stays quiet about exclusions has left scope unfinished. Write the exclusion. Drop the story.

### 7.4 Acceptance criteria

Acceptance criteria are written before the build, in language two later readers can apply and reach the same conclusion. Volere's first test for a requirement is the fit criterion. "The desk shall be faster" cannot be shown. "On the named held-out packet set, extracted claim number, policy number, and incident date match the claims register, and a mismatch is queued for a clerk" can be shown.

A professional acceptance set has four layers.

**Outcome acceptance** uses the metric from T04. Name numerator, denominator, window, clock, and source. If the outcome is "fewer status calls," the denominator is offered calls in a named window, from a named source.

**Path acceptance** grades the state of the world. The register row, the queue row, the approval state, and the in-force document decide. A citation mark is not support.

**Non-goal acceptance** shows that excluded work stayed out. If settlement is a non-goal, a packet that reaches the assistant still leaves the settlement row empty until a named adjuster writes it.

**Regression acceptance** shows that previously accepted paths still hold after a change.

ISO/IEC/IEEE 29148 asks for verifiable requirements. "Include the second desk today" cannot close acceptance. "A daytime request at the file-only desk returns the queued status named in the interface note, and a second delivery of that request leaves one queued row" can close acceptance.

Write the decision rule before the numbers are read. An uncalibrated judge is not evidence. An average that hides a slice is not a ship decision.

### 7.5 Dependencies

A dependency is anything the slice needs and does not itself create. Unnamed dependencies are the usual reason a date in a SOW is a wish. Name six kinds: system dependencies, including the system of record and its clock; interface dependencies, including a live call, an event feed, a nightly file, or a human re-key; people dependencies, including the owner of a human step; access and residency dependencies; data dependencies; and gate dependencies. A dashboard is not the system of record. File Transfer, in Hohpe and Woolf's public pattern language, publishes a file on a business cycle. Staleness is the cost. Completeness, missed-file rule, and last-complete-file rule belong in the dependency note. Identifying fields stay in the zone the client allows. A stage gate is a required approval. A meeting is a gathering. A demo does not skip a go-live gate.

For each dependency, write the name, the owner, the clock or lead time the client actually published, and the evidence that would show the dependency is available. If the client has not published a lead time, invent none. Write "lead time unpublished" and leave the date as a claim. A dependency that fails has a degraded path, or the slice waits.

### 7.6 A demo labeled as a demo

A demo is a showing. It lets a sponsor, an operator, or a user see a path, ask a question, and notice a limit. The harm begins when the showing is allowed to impersonate a later instrument.

Label the demo in three places: the title, the opening sentence of the script, and the readout. The label names the data, the estate, the paths shown, the paths not shown, and the gates that remain open.

Keep five instruments apart. A demo asks whether this audience can see the path. A smoke test asks whether yesterday's running service still answers. A suite asks whether the named journeys still pass. An acceptance run asks whether the written criteria hold. A stage gate asks whether the named owner has approved the next movement.

A happy-path demonstration can hide a missing human step, a mock treated as a live partner, and a gate that is still open. The readout after a demo says what the showing proved, what it did not prove, and which acceptance run still has to happen. In a healthcare engagement the demo script stays operational.

### 7.7 Change, sequence, and the later inclusion

Scoping does not end when the first SOW is signed. "Include the second desk today" is a request to record. It becomes a design only after the interface, the zone, and the smoke evidence have been read, and after non-goals have been named.

NIST SP 800-128 places change control inside configuration management: request, record, analyze impact, test, approve, implement, verify, and close. A Friday inclusion of an unread partner interface is a normal change. It needs assessment, smoke of the running base, and a recorded decision.

The honest design includes the new site on the path the interface supports, and it names as a non-goal any live capability the interface cannot confirm. Sequencing says: smoke, then the change, then the readout, then the look-back. A professional no is a sequence. The team can accept the inclusion as queued work against a nightly file, refuse a live confirmation the file path cannot give, and name the later live interface that would reopen the question.

### 7.8 From brief to SOW, and from SOW to handover

Week 3 of this program asks for requirement decomposition: translate business problems into technical requirements, define project scope, and identify implementation priorities. The requirements brief is the rehearsal form of that work. The SOW is the delivery form. The facts that must survive are the same: observed problem beside stated request, slice, non-goals, acceptance, dependencies, open gates, and sources.

Two-way traceability keeps the SOW honest. Each in-scope obligation points backward to evidence or to a named constraint, and forward to a story, a check, a gate, and a readout line.

Handoff needs a summary and an owner. After the FDE leaves, the client holds the system, the runbooks, the residual risks, and a named owner for each claimed benefit. A SOW that only the author can explain has failed the handover test.

## 8. Worked example on a parallel case

The facts below are invented for this parallel case. They are not facts from the running rehearsal client.

**Al-Fanar Mutual** is a fictional regulated insurer with a motor-claims desk in Dammam and a smaller desk in Jubail. Claimants upload photographs of a police report, a repair estimate, and a policy card. Clerks retype fields into the claims register. Adjusters settle. A claimant who wants status currently calls the desk.

On the first morning the claims director asked for "an AI claims officer that settles every motor claim, ranks fraud, and goes live before the summer travel peak." That sentence was recorded as a claim. Interviews produced a different observed problem. Status calls consumed the morning. Retyped fields disagreed with the photographs. Settlement already belonged to a named adjuster, under a desk rule that was in force. Fraud ranking was a specialist queue with its own owner. Jubail published no live claims API. Each night it wrote a complete claims-status file to a drop folder.

The team framed the use case as status and intake support for motor claims at Dammam, with settlement left with the adjuster. They named the outcome metric: the share of offered status calls that the desk still had to answer by hand, in a named two-week window, from the desk's call log.

### 8.1 First useful production slice

A Dammam clerk opens a submitted motor-claim packet. The assistant extracts claim number, policy number, incident date, and plate, and writes those fields to a draft row. The clerk confirms or corrects the draft. The confirmed row lands in the claims register. A claimant who asks for status receives the status the register holds. A packet that is ready for settlement is queued for a named adjuster. The assistant writes no settlement.

The slice was useful because a clerk could finish intake of one packet, and a claimant could hear a status that matched the register. It was a production slice for Dammam because it used the Dammam register, the desk identity provider, and the adjuster roster the desk already ran. Jubail was outside this first slice. The summer-peak date stayed a claim until dependencies were named.

### 8.2 What will not be built

The SOW wrote five non-goals.

1. **The assistant will not settle a claim.** The desk rule in force leaves settlement with a named adjuster. Fit criterion: no settlement row appears without an adjuster identity.
2. **The assistant will not rank fraud.** A specialist queue already owns that decision. Fit criterion: the intake path writes no fraud score.
3. **The assistant will not promise a payout date.** Payout timing is not a fact the register holds at intake. Fit criterion: status replies cite the register status and invent no date.
4. **Jubail live confirmation is out of this slice.** The Jubail interface note describes a nightly complete file and no intraday confirmation call.
5. **Medical-necessity judgment is out.** Motor claims in this slice carry no clinical decision.

The backlog dropped the stories that asked the assistant to settle, to rank fraud, and to go live at Jubail in the first release. The director's opening sentence stayed in the SOW as a claim, beside the observed problem.

### 8.3 Acceptance criteria

The acceptance set was written before the build. On a held-out set of 40 Dammam packets the desk supplied, each confirmed field matches the register after clerk review. For 20 named claim numbers, the status sentence equals the register status at the time of the read. Settlement rows remain empty until a named adjuster writes them. The intake path writes no fraud score. After two weeks of clerk use, the share of offered status calls answered by hand is counted from the desk call log, with the offered-call denominator named. Any sponsor showing is titled as a demo, names sample packets, and lists open gates.

The 40-packet set and the 20 claim numbers are invented for this parallel case. A real desk would use the counts its own files support, marked as counted.

### 8.4 Dependencies

The SOW named six dependencies: the Dammam claims register, owned by the register owner; the desk identity provider; the adjuster roster, owned by the desk supervisor; the photograph store; privacy classification of claim packets; and the privacy assessment for the intake path, still open. Production use waits on that assessment. A demo on sample packets may still be labeled as a demo. The summer-peak date was left as a claim. No lead time was invented for the privacy officer. If register write fails, intake waits; a status read may still be possible if read access holds.

### 8.5 A demo labeled as a demo

The director asked to "see it working" for a steering visitor. The team agreed to a showing and labeled it.

**Demo: Dammam motor-claim intake on sample packets.** This showing uses four sample packets the desk classed as training samples. It runs on the development estate. It shows extraction, clerk confirmation, a register status read, and a queue for a named adjuster. It does not show Jubail. It does not show settlement. It does not show production credentials. It does not close the privacy assessment. It does not measure the outcome metric. Acceptance remains the held-out packet set and the call-log count named above.

The visitor saw a clerk confirm a plate the extractor had misread. That moment showed the human step. The readout after the demo repeated the label, named the open privacy assessment, and asked steering to accept the Dammam slice as the first production path, with Jubail left for a later sequenced change.

### 8.6 A later inclusion, sequenced

Two weeks later the director asked to "include Jubail today." The team recorded the request, smoked the Dammam path, and read the Jubail interface note. The note described a nightly complete file, rename-on-complete, last complete file wins, and no intraday confirmation call. A missed night left the previous file in place, labeled stale.

The sequenced change included Jubail as queued work against that file. A daytime Jubail status request returned the last loaded complete file, with the file date shown. A daytime request that needed a settlement confirmation stayed queued. The SOW amendment named live Jubail confirmation as a non-goal of this change. The Jubail demo, when shown, was again labeled as a demo.

A later engineer who opened the Al-Fanar SOW could see the observed problem, the Dammam slice, the five non-goals, the acceptance criteria, the six dependencies, the open privacy assessment, the demo label, and the Jubail amendment. The author did not need to be in the room.

## 9. Judgment under client constraints

Client constraints arrive as pressure. Pressure is where weak scope is written.

**Date pressure.** Believe a date only after dependencies are named. If a dependency has no published lead time, invent none. Offer the slice the estate can keep.

**Sponsor pressure.** Hear the wish. Record it as a claim. A document in force still beats the wish.

**Workshop pressure.** A facilitated ranking is a picture of preference. Write the backlog from the evidence.

**Symmetry pressure.** Because Dammam has a live register write, a later reader may assume Jubail can confirm live. The interface is the fact. Two desks in one insurer can have two clocks.

**Demo pressure.** Label the demo. Repeat the open gates. Ask for the acceptance run.

**Safety and ownership pressure.** When a person already owns a decision, the SOW leaves that decision with the person. On a healthcare client, a clinician assigns urgency, emergency wording is handed to a human, and the assistant does not triage. On the insurance parallel, the adjuster settles.

**Privacy pressure.** Leave a gate open when the day's work leaves it open. A demo on sample packets does not close a privacy assessment.

**Handover pressure.** Write the SOW so a stranger can start. Name the systems, the non-goals, the open gates, the fit criteria, and the owners.

**Change pressure.** A Friday inclusion is ordinary scope. Record it. Smoke the running base. Read the interface. Sequence the work. Refuse a live capability the interface cannot confirm, and name the sequence that can still be kept.

**Commercial pressure.** A billable SOW can be honest professional services. Accountability that ends when the SOW ends is a nearby role. The FDE still owns the production outcome after the document is signed.

Judgment, on this topic, is the willingness to leave a wish as a claim, a non-goal written down, a dependency unpublished as unpublished, a gate open until its own approval, and a demo labeled as a demo.

## 10. Where this appears in an FDE engagement

This topic appears whenever an engagement has to turn discovery into a boundary a later reader can use: after problem framing, when a proof is shown, when a running system receives an inclusion request, when a requirements brief is written, and again on a real client in Weeks 5 and 6.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic does not answer Al-Waha questions. It does not write an Al-Waha statement of work, readout, requirements brief, or change decision. It does not name Al-Waha clinic codes, hashes, prices, wait figures, or measurements.

On the rehearsal, the idea typically comes under load on two mornings. Week 2 Day 05 asks the team to sequence a change against the interface the client actually runs, and to tell steering what the deployment still cannot confirm. Week 3 Day 05 asks the team to write a brief a later team can start from, with scope, non-goals, and acceptance. Open the lecture chapter for that day first. Then open the day's files. Do not look for the day's answers on this page.

Questions a practitioner can carry into either morning, without treating this page as a solution:

- What was asked, and which sentence is still a claim?
- What is the observed problem, written beside that claim?
- What is the first useful production slice the current estate can keep?
- What will not be built, and which document or owner makes each exclusion a non-goal?
- Which acceptance criteria can a later reader run?
- Which dependencies and which gates are still open?
- If a showing is planned, where is it labeled as a demo, and what does the label say the showing cannot prove?
- If a later inclusion is requested, which interface note decides what can be confirmed, and which sequence can still be offered?

Healthcare language on the rehearsal stays operational. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

## 11. Failure modes

Weak scoping fails in ordinary ways. These modes are generic.

**The copied wish.** The SOW opens with the sponsor's sentence, lightly edited.

**The unbounded slice.** The first release tries to settle, rank, confirm live, and cover every site. The first user still cannot finish the first job.

**The silent exclusion.** The SOW lists what will be built and stays quiet about what will not.

**The negated wish as a non-goal.** "The system should be reliable" is written as an exclusion. No plausible capability was actually refused.

**The missing fit criterion.** The deliverable reads well. No measurement is attached. Acceptance becomes a meeting.

**The demo as acceptance.** A visitor sees a happy path on sample data. The readout treats the showing as done.

**The unread interface.** An inclusion request is implemented as a live capability because another site has a live call.

**The unnamed dependency.** The date is printed. The register write, the identity path, or the privacy assessment has no owner and no availability evidence.

**The vote as scope.** A workshop ranking or a MoSCoW Must puts a non-goal back into the backlog.

**The story pasted as a requirement.** A backlog card is copied into the SOW. The card was a pointer.

**The author-dependent handover.** The real scope lives in the engineer's explanation.

**The safety leak in product language.** On a healthcare client, the SOW asks the assistant to identify urgent cases.

**The generated SOW.** A 2024–2026 tool drafts the boundary from the kickoff transcript. The draft is a claim until it is traced.

**The change without a record.** A Friday sentence is built before it is written down. Smoke is skipped. The interface is skipped.

Weak work is usually fluent. The test is whether a later reader can see the slice, the non-goals, the acceptance criteria, the dependencies, the open gates, and the demo label.

## 12. Field checklist

Use this list before you call a scope ready. Course labs remain the procedure for the rehearsal client.

- The stated request is visible and marked as a claim.
- The observed problem sits beside that request, with evidence.
- The first useful production slice names user, start event, system of record, human step, zone, and harm of a wrong answer.
- What will not be built is written as non-goals, each with a reason, a source, and a fit criterion.
- Non-goal stories are dropped from the backlog.
- A person who already owns a decision still owns it. On a healthcare client, a clinician owns urgency.
- Acceptance criteria can be run by a later reader. Outcome metrics name numerator, denominator, window, clock, and source.
- Dependencies name owner, clock or unpublished lead time, and availability evidence.
- Open gates stay open. A demo does not close a gate.
- Any showing is labeled as a demo in the title, the opening sentence, and the readout.
- A later inclusion is recorded, smoked, and sequenced against the interface the client actually runs.
- A live capability is promised only where a live interface exists and has been proven.
- Sources are cited. Numbers are marked as said, counted, or measured.
- A later team could start from the SOW without the author in the room.

## 13. Artifact or evidence

The learner should be able to produce a **statement of work** for a first useful production slice, or a scope amendment for a later inclusion. Rehearsal answers stay in the labs.

**Purpose.** A delivery boundary a later team, an operator, and a steering reader can use.

**Must contain.** Artifact identity; stated request marked as a claim; observed problem with sources; first useful production slice with user, start event, system of record, human step, zone, and harm of a wrong answer; deliverables, including operator notes; what will not be built, with reason, source, and fit criterion; acceptance criteria, including outcome metric with denominator, path checks, non-goal checks, and regression checks; dependencies with owner, clock or unpublished lead time, availability evidence, and degraded path; open gates; demo plan, if a showing is intended, labeled as a demo; sources, with numbers marked as said, counted, or measured.

**Must not claim.** The sponsor sentence as the plan. A live capability the interface cannot confirm. A decision a named person already owns. Acceptance closed by a demo. A gate closed by a meeting, a risk-tier name, or a completed brief. A date believed before dependencies are named. A draft standard as the published rule.

**Traceability.** Each in-scope obligation traces backward to evidence or to a named constraint, and forward to a story, a check, a gate, and a readout line. Each non-goal traces to a document in force or to a named owner.

**A later reader can act.** A designer can see the slice. An operator can see the human step and the degraded path. A privacy reviewer can see the open assessment. An executive can state the ask, the exclusions, and what a demo did not prove.

A short **scope amendment** for a later inclusion carries the same bar in smaller form: recorded request, interface read, sequenced slice, non-goals of the change, acceptance, dependencies, and readout of what the change still cannot confirm.

## 14. Course lookup

Open this topic when a morning needs the boundary: slice, non-goals, acceptance, dependencies, and a demo labeled as a demo.

| Day | Why this topic is typically needed |
| --- | --- |
| Week 2 Day 05 | A change request asks to include a further site. The morning needs honest scope: sequence the work the interface can keep, name what the deployment does not yet do, and refuse a live capability the partner cannot confirm. |
| Week 3 Day 05 | The rehearsal brief is written. The morning needs scope, non-goals, acceptance criteria, and a packet a later team can start from. |

The [course map](course-map.md) lists the other topics those days typically need. The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

Week 2 Day 05 also typically needs [T41](T41-legacy-feeds.md) and [T61](T61-delivery-judgment.md). Week 3 Day 05 also typically needs [T47](T47-error-analysis.md) and [T59](T59-requirements-writing.md). Before Weeks 5 and 6, reread this topic without the rehearsal files. The method should still make sense on a different client.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does scoping train, and which objects must the written boundary keep apart?
2. Why does the stated request stay visible as a claim?
3. What makes a slice useful, and what makes it a production slice?
4. What is a non-goal, and why is "the system should not crash" a weak exclusion?
5. What does a Volere fit criterion add to a requirement?
6. Why does an outcome metric need a denominator?
7. Name four kinds of dependency, and the facts you write for each one.
8. What can a demo prove, and what must the demo label say it cannot prove?
9. Why is a demo a different instrument from a smoke test, a suite, an acceptance run, and a stage gate?
10. A leader asks to include a second site today. Which documents do you read before you change the consumer?
11. Why can a team sequence inclusion of a site and still refuse to promise a live confirmation there?
12. How does a statement of work differ from a requirements brief, a design note, a change request, and a readout?
13. Which evidence would reopen a non-goal, and which evidence would let you believe a date?
14. On a healthcare client, which sentence in a SOW assigns a decision the assistant must leave with a clinician?
15. What must a later team be able to start from, without the author in the room?

### Transfer prompt

Think of a live request in your own organization, or in a client you have sat with. Write the boundary privately. Do not paste rehearsal files into that note.

1. The sponsor's opening sentence, marked as a claim.
2. The observed problem, marked with the evidence you would need before you trusted it.
3. The first useful production slice: user, start event, system of record, human step, zone, and harm of a wrong answer.
4. Three things that will not be built, each with a reason and a source.
5. Acceptance criteria a later reader could run, including one non-goal check.
6. Four dependencies, each with an owner and the evidence that would show availability.
7. The demo label you would put on a sponsor showing, including what the showing could not prove.
8. One later inclusion you would sequence, and the live capability you would refuse until the interface could confirm it.

### Further reading

Public sources are summarized here. Read the primary pages when you need the full argument. Course laws stay fictional. Nothing here is legal advice.

- PMI Lexicon of Project Management Terms. https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf
- PMI PMBOK discussion of Define Scope and the project scope statement. https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pmbok-guide-6th-edition-errata-4th-printing.pdf
- ISO/IEC/IEEE 29148:2018. https://www.iso.org/standard/72089.html
- IEEE SA catalog page for IEEE/ISO/IEC 29148-2018. https://standards.ieee.org/ieee/29148/6937/
- ISO/IEC/IEEE DIS 29148. Draft under development. Not in force. https://www.iso.org/standard/94091.html
- Malte Ubl, "Design Docs at Google." https://www.industrialempathy.com/posts/design-docs-at-google/
- Volere, "Ten Tests for Requirements." https://www.volere.org/ten-tests-for-requirements/
- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, 2024. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- Working Backwards, on deciding what not to build. https://workingbackwards.com/blog/how-amazons-pr-faq-process-defines-what-not-to-build/
- NIST SP 800-128. https://csrc.nist.gov/pubs/sp/800/128/upd1/final
- Hohpe and Woolf, File Transfer. https://www.enterpriseintegrationpatterns.com/patterns/messaging/FileTransferIntegration.html
- Google SRE, testing for reliability. https://sre.google/sre-book/testing-reliability/
- [Frameworks](../Lecture%20Notes/frameworks.md), [artifact catalog](../Lecture%20Notes/artifacts.md), [engagement lifecycle](../Lecture%20Notes/00-engagement-lifecycle.md), [writing standard](00-writing-standard.md)

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste this topic onto the slides.

1. **The decision.** Scope is a written boundary: slice, exclusions, acceptance, dependencies, demo label.
2. **Claim beside problem.** Keep the sponsor sentence. Scope from the observed problem.
3. **First useful production slice.** User, start event, system of record, human step, zone, harm.
4. **What will not be built.** Non-goals are plausible goals, excluded with a reason and a source.
5. **Acceptance.** Fit criteria a later reader can run. Outcome metrics need a denominator.
6. **Dependencies.** Owner, clock, availability evidence. Invent no lead time.
7. **Demo labeled as a demo.** A showing is not acceptance, not a closed gate, not go-live.
8. **Sequence versus promise.** Include the site on the path the interface can keep. Refuse a live capability it cannot confirm.
9. **Parallel case.** Al-Fanar Mutual: Dammam intake, adjuster settles, Jubail file path, labeled demo.
10. **Failure.** Copied wish, silent exclusion, demo as done, unread interface, unnamed dependency.
11. **Artifact.** A SOW a later team can start from. Amendment for a later inclusion.
12. **Course lookup.** Week 2 Day 05 and Week 3 Day 05. Questions go to the day's files. This topic holds no rehearsal answers.
