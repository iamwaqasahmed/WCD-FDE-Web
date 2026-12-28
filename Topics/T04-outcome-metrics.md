# T04 — Outcome ownership and success metrics

This topic is about **outcome ownership**. The decision it trains is whether the client's operation has changed, and whether the engagement should go, reshape, or stop. What you refuse is a happy sponsor as the outcome, a hoped-for reduction with no denominator, and a metric the client cannot rerun after you leave. Evidence that would change the decision is a named measurement: baseline, target, numerator, denominator, window, clock, and source, read beside adoption and cost per completed task.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Outcome ownership** is the course meaning of done. The client's operation has changed. Software delivered, a demo shown, or a sponsor pleased are neighbouring events. They can accompany a changed operation. They do not replace it.

A **success metric** is a number or a state the team can rerun. The course frame is five parts: numerator, denominator, window, clock, and source. This topic adds the two figures that make a before-and-after honest: the **baseline**, the current measured level of that same metric, and the **target**, the level the engagement is trying to reach, written before the later window opens.

The decision this topic trains has three parts.

1. Name the outcome as a changed operation, with an owner, a unit, and a success rule.
2. Write every claimed success as a metric the client can rerun: baseline, target, numerator, denominator, window, clock, and source. Read adoption and cost per completed task beside that metric.
3. Choose **go**, **reshape**, or **stop** from that evidence. A later file, a later window, or a later cost sheet can change the choice. Write what would change it.

A **claim** remains their sentence, or a figure they published. A **request** remains what you will do next. A **fact** remains a sentence you can point at in a file, a log, or a measurement you hold. A leader's hoped-for reduction stays a claim until the seven parts are named and the figure is counted or measured.

The topic sits in Cluster A, the profession. It teaches the bar later topics assume: done is a changed operation, and a changed operation is a metric with a denominator. [T16](T16-baselines-measurement.md) and [T19](T19-systems-of-record.md) deepen measurement design and systems of record.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a client outcome after the engineer leaves. [T01](T01-forward-deployed-engineer.md) states that test. [T03](T03-engagement-lifecycle.md) places measurement early, because a family chosen before the metric is a fashion choice, and a thin slice scored against a wish cannot defend a later gate.

Palantir's public description of a Delta measures the role by impact on the customer's goal. OpenAI's public FDE postings name success as adoption, workflow impact, and evaluations the customer can rerun. OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, starts the field job with the outcome and treats a demo as unfinished production. Those pages are summarized in [sources](sources.md). Published vendor percentages on them remain the vendor's claims.

Junior FDE work often measures success by features shipped and treats a happy sponsor as the outcome. A sponsor can be sincere and still describe a different clock, unit, or job from the floor. A vendor can report **containment**, the share of conversations a bot handles without a person, from a national pilot that is not this client. A board chart can print a median whose start column is a processing-time stamp.

RAND's 2024 practitioner interviews treat misunderstood intent as a leading reported cause of artificial-intelligence project failure. Do not quote a failure-rate slogan as a RAND finding. If the team cannot say what changed, who owns that change, and how a later reader would rerun the figure, the intent is still a wish.

Week 1 Day 02 is the first morning when leaders' numbers arrive. A figure on a page is a claim until a baseline prints it, or until you can point at the number in a file and still mark it as their figure. The same bar returns later on requirements, proposals, and handover.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. State outcome ownership as a changed client operation, and name the owner of that change.
2. Separate a happy sponsor, a demo, containment, and a login count from adoption of the named task.
3. Write a success metric with baseline, target, numerator, denominator, window, clock, and source.
4. Mark every figure as said, counted, or measured, and keep a hoped-for reduction in the claims table.
5. Name event time apart from processing time, and keep open cases visible beside a completed-task rate.
6. Distinguish the course **baseline**, the simple rival a heavier method must beat, from the outcome baseline, the current measured level of the success metric.
7. Write adoption as named users completing the named task on a channel they can reach, from a source the client can rerun.
8. Compute cost per completed task with retries, failed attempts, and human rework in the numerator, using the success check named before the measure.
9. Choose go, reshape, or stop from the metric, adoption, cost, harm, and remaining gates, and write the evidence that would change the choice.
10. Produce a metric card a later reader can rerun without calling you.

## 4. Prerequisites

Read these topics first.

- [T01 — What a forward deployed engineer is](T01-forward-deployed-engineer.md). You should already be able to state the role as one client, a production outcome, and a system the client can run. Outcome ownership is the "done" half of that role.
- [T03 — The FDE engagement lifecycle](T03-engagement-lifecycle.md). You should already be able to place measurement before the thin slice, and to treat a stage gate as a required approval. A metric written after the build cannot defend the gate the lifecycle is approaching.

You should also be able to separate a claim, a request, and a fact. That frame is in the [glossary](glossary.md).

Later topics deepen neighbouring skills: [T16](T16-baselines-measurement.md) for measurement design, [T19](T19-systems-of-record.md) for the system that holds the fact, [T51](T51-cost-capacity.md) for cost, and [T62](T62-adoption-training.md) with [T63](T63-handover.md) for adoption and ownership after you leave.

## 5. Mental model

Hold eight pictures.

**Done is a changed operation.** The desk completes more of the files it is offered. The clerk finishes the named task on a live morning. The client can rerun the figure after you leave. A shipped feature, a green demo, and a pleased sponsor can sit beside that change. They are not the change.

**A success metric is a rerunnable sentence.** Someone who did not build the system can recompute the figure from a named source, on a named clock, inside a named window. A percentage that hides its denominator is a slogan. A hope from a workshop is a claim.

**The seven parts travel together.** Baseline, target, numerator, denominator, window, clock, and source. Drop any one part and a later reader cannot tell whether the operation moved, whether the move is large enough, or whether the figure belongs to this client.

**The denominator is the offered work.** Valid events that could have met the success rule: offered calls, first notices received, applications lodged, files the desk was asked to finish. A count of successes with no offered-work denominator can rise because volume fell, because hard cases were parked, or because the window was chosen after the result.

**The clock decides the figure.** **Event time** is when the business fact happened. **Processing time** is when a system recorded it. A wait, a cycle time, or a "within two days" rule is untrusted until the start event is named. Open cases still waiting belong beside a median or a completion share.

**Adoption is use of the named task.** Named users complete the named task on a channel they can reach, inside the operating window, from a source the client can rerun. Coverage is reach. A login is a session. Containment is a handling share. A happy sponsor is a political fact about the sponsor. Each of those can be recorded. None of them is adoption of the outcome.

**Cost belongs on the completed task.** Cost per token is a starting unit. Cost per completed task divides all spend on a batch of tasks by the tasks that passed the success check named before the measure. Failed attempts, retries, and human rework stay in the numerator. A cheap failed file still spent.

**The close of a measurement window is a decision.** Go, reshape, or stop, from the card, adoption, cost, harm, and remaining gates. Write the evidence that would reopen the choice.

The working loop: mark the hoped-for outcome as a claim; name the operation, owner, and success rule; write the seven-part metric; measure the baseline on that same card; after a window, recompute from the source; read adoption and cost per completed task; then go, reshape, or stop.

## 6. Decision rules

Use these rules when a steering room wants a percentage, a vendor wants a containment figure, or a sponsor wants the demo treated as done.

**Rule 1. Name the operation before the metric.** What changes on the floor? Who owns that change after you leave? What unit is counted? A metric written for a product name measures the product name.

**Rule 2. Write the seven parts before the later window opens.** Baseline, target, numerator, denominator, window, clock, and source. A target chosen after the result is a story.

**Rule 3. The denominator is valid events that could have met the success rule.** Offered work. Parked files, abandoned starts, and still-open cases stay visible. A denominator that keeps only the easy slice is a selected sample.

**Rule 4. Name the clock before you trust the figure.** Event time and processing time answer different questions. If two sources disagree, keep both accounts until someone with authority settles the business clock.

**Rule 5. Mark every number as said, counted, or measured.** A leader's figure is said. A count from a held file is counted. A recomputation you can defend from a named file and a named clock is measured. A said number stays out of a measured cell.

**Rule 6. Keep the course baseline and the outcome baseline as two objects.** The course baseline is the simple rival a heavier method must beat. The outcome baseline is the current measured level of the success metric. A heavier method that beats a dummy and still leaves the operation at the old level has not owned the outcome.

**Rule 7. Write the target before the later window, with the harm of a miss.** Name who set it, and whether it is a stage-gate figure or an engineering aim. Pair it with a guardrail that must not worsen.

**Rule 8. Keep a slice visible beside the average.** Site, channel, language, first-time versus repeat, broker versus direct. An average that hides a broken slice is a poor ship decision.

**Rule 9. Adoption is completed named tasks by named users.** Record sponsor satisfaction, demo attendance, logins, coverage, and containment as what they are. Ask for the source that shows the named users finishing the named task.

**Rule 10. Cost per completed task uses the success check named before the measure.** All spend on the batch stays in the numerator. A looser check makes the ratio look better. Price external cells at the rate in force. Freeze no brochure price.

**Rule 11. Count each benefit once.** Two lines that describe the same avoided work are one saving. Cash-releasing savings and reallocated staff time are different kinds of benefit. Name the benefit owner.

**Rule 12. A person-owned decision stays blocked.** On a health-cluster engagement, a clinician assigns urgency. The assistant does not triage. A claimed annual impact leaves that row blocked.

**Rule 13. Go, reshape, or stop is a written decision.** Go needs the metric, adoption, cost, harm, and remaining gates. Reshape changes one thing and remeasures on the same card. Stop is a complete outcome when the evidence says the work should not proceed.

**Rule 14. The client must be able to rerun the metric after you leave.** Name the owner, the source, the clock, and the window the client will use next quarter. Write what would change the decision.

## 7. Foundations at working depth

### 7.1 Outcome ownership

Outcome ownership means the client's operation has changed. Neighbouring roles in [T02](T02-nearby-roles.md) can share a building and still own a different object. An FDE owns a production outcome for this client, and leaves something the client can run.

The operation is a floor fact: files completed, waits shortened on a named clock, misses reduced on a named unit, status answers that match the live record, hours answers that cite the document in force. A language-model score, a token count, and a demo script become outcome measurements only when they are tied to that floor fact.

Name the **outcome owner**, the person who will still answer for the claimed change after the engagement. A sponsor often funds the work. The floor often lives with the work. Finance often asks whether the saving is cash or reallocated time. "The team" is not an owner. An assistant is not an owner.

A **stage gate** is a required approval on the path from idea to go-live. A demo leaves the gate open. Outcome ownership supplies the evidence the gate can read: a named metric, a measured window, remaining risks, and an owner.

### 7.2 The seven-part metric card

Write the success metric as a card.

| Part | What it holds | A weak substitute |
| --- | --- | --- |
| Baseline | Current measured level of this same metric, on this clock and source, before the change | Last year's slogan; a vendor figure from another site |
| Target | The level the engagement is trying to reach, written before the later window | "Improve"; a target chosen after the result |
| Numerator | Count of events that met the success rule | A count of logins, demos, or fluent replies |
| Denominator | Count of valid events that could have met the rule | Successes only; closed files only; the easy slice |
| Window | The period the count covers | "Recently"; a window chosen after the result |
| Clock | Event time, processing time, a drill clock, or a published operating window | An unnamed timestamp; a mix of two clocks |
| Source | The file, board, register, drill, or measurement the figure came from | A slide; a workshop hope; a vendor page |

Google SRE practice treats a **service level indicator** as a carefully defined quantitative measure, often the ratio of good events to valid events. A **service level objective** is a target for that indicator over a named window. Availability of a service and completion of a floor task are different indicators. Both still need a numerator, a denominator, a window, and a source.

ISO/IEC/IEEE 29148 treats a requirement as measurable and verifiable. A success metric is the fit criterion of the outcome.

Write the success rule before you count. What counts as completed, missed, returned, answered, or still open? Who assigned that state? Which guideline was in force? Two clerks who mark "complete" by different clocks have produced two labels under one column name.

### 7.3 Numerator, denominator, window, clock, source

The **numerator** is the count of events that met the success rule. The **denominator** is the count of valid events that could have met it. A metric without a denominator is a slogan.

Valid events are the offered work, after a written exclusion rule. A test file, a duplicate already counted, or a claim the desk is not licensed to take can be excluded. An exclusion written after the result, to drop the hard cases, is a selected sample.

A hoped-for reduction with no offered-call denominator is a claim. "Abandoned calls fell" can be true as a raw count and still hide a fall in offered calls. Keep the raw counts beside the rate. A rate of 76 percent from 312 of 410 is a different object from 76 percent from 76 of 100. Invent no percentage the file does not hold.

Open cases belong in the definition. A completion share that scores only files closed inside the window can rise because the desk parked the hard work. If the success rule is "completed within two operating days," a file still open on day three misses that rule for the window, even if it later completes.

The **window** names start, end, timezone, and whether it is a calendar period, a rolling period, or a drill interval. Mixing a drill clock with an operating-week clock produces a figure nobody can rerun. A drill result can still be a metric if it is stated as a drill result and still names the seven parts.

The **clock** is the time base. A "within two operating days" rule has to name the start event: first notice received, papers complete, fee paid, or row keyed. A clerk's typing date is a processing-time start. A board chart that names a start column has named a clock. Whether that clock is the business clock is a second question.

The **source** is the system, file, board, drill, or measurement the figure came from. The **system of record** holds the fact. A number on a slide is a display. A **mart** can be the table the chart reads and still disagree with the operational register. If they disagree, name both. Identifying rows stay in the zone allowed to hold them.

### 7.4 Baseline, target, and said, counted, measured

The course word **baseline** means the simple score a heavier method has to beat. The current human process is the first rival. Dummy, heuristic, keyword, closed list, seasonal naive, mean, and last-value naive lines are further rivals. [T16](T16-baselines-measurement.md) teaches that set.

The **outcome baseline** is the current measured level of the success metric, on the named clock and source, before the change. Measure it on the same card the later window will use: same success rule, same denominator rule, same clock, same source. A baseline on processing time and a later figure on event time cannot be subtracted. A heavier method can beat a dummy classifier and still leave the outcome baseline unmoved, because the desk never used the score.

The **target** is written before the later window. A board target, a stage-gate figure, and an engineering aim can be three numbers. Keep them labeled. Google SRE writing treats 100 percent as the wrong reliability number for most services. Floor operations have the same honesty. Pair the target with a **guardrail**: rework, wrong-desk rate, harm from a wrong status, or cost per completed task. A target met by breaking a guardrail is a reshape, or a stop.

A **said** number is copied from a leader, a vendor, or a slide. A **counted** number is a count you made from a file you hold. A **measured** number is a recomputation you can defend from a named file and a named clock. A column name can be a fact while the number beside it remains a claim. A vendor figure stays attached to the site that produced it. If the file holds a group and withholds a count, the card holds the group and withholds the count.

### 7.5 Slices, guardrails, and leading indicators

A **slice** is the subset that must stay visible beside the average. Name the slices before the later window. An average completion rate can rise while one site, one channel, or one language falls.

A **leading indicator** moves earlier than the outcome: clerk use of the new path, share of files with a complete first notice, share of handoffs that carried a summary. It is still a different card. Logins can lead adoption and still fail to prove that the named task was finished.

Keep model metrics and outcome metrics on separate cards. Accuracy, miss-recall, MAE, and containment answer engineering questions. The outcome card answers whether the operation changed.

### 7.6 Adoption versus a happy sponsor

**Adoption** is named users completing the named task on a channel they can reach, inside the operating window, from a source the client can rerun. Write four facts: the group, the channel, the evidence of use, and the file.

A **happy sponsor** is a political fact. The person who asked for the work is pleased with a meeting, a demo, a vendor slide, or a containment figure. Record the sentence. Keep the outcome card separate.

| Offered count | What it actually measures | What it leaves open |
| --- | --- | --- |
| Sponsor satisfaction | The sponsor's view of the engagement | Whether the floor finished the named task |
| Demo attendance | Who sat in the room | Whether anyone used the path on a live morning |
| Login or session count | That a session started | Whether the task completed, and whether the right group logged in |
| Containment | Share of conversations a bot handled without a person | Correctness, citation, safe handoff, and completed work |
| Coverage or network map | That a path or a signal exists | Whether the named group used the path |
| Training attendance | Who sat through a briefing | Whether knowledge became ability on a live task |

Prosci's ADKAR model is background for individual change. Invent no ADKAR score. Phone-only users, broker offices, night shifts, and a second language are adoption facts. A portal completion rate that ignores a group the desk still serves is a selected sample. After you leave, adoption has an owner.

### 7.7 Cost per completed task

Cost per token is a starting unit. The rate in force is today's sheet. Yesterday's key is superseded. Freeze no vendor brochure price. Job pages and vendor prices date quickly.

**Cost per completed task** divides all spend on a batch of tasks by the tasks that passed the success check named before the measure. The FinOps Foundation's public AI guidance uses the neighbouring name **cost per successful outcome**: total cost of all runs, divided by runs that meet the quality bar. Failed and discarded runs still count as cost. A cheaper model that needs retries, longer prompts, or human repair can cost more per completed task than a dearer model that finishes the work.

The numerator includes retries, failed attempts, preempted recomputes, judge or routing calls, cache charges, local GPU-hours, clerk time, and rework. A table that prices only successful tokens hides the real cost. A looser success check makes the ratio look better. Cost per attempted task and cost per completed task answer different questions.

Keep meters apart. External tokens, local compute, and clerk time are three meters. Residency and cost are separate gates. A path can be cheap and still forbidden. A path can be allowed and still unaffordable. Report cost per completed task beside the outcome card. A completion rate that rose while cost doubled is a different decision from a completion rate that rose while cost fell.

### 7.8 Go, reshape, or stop

A measurement window closes with a decision. Write one of three words, with the evidence.

**Go.** The measured outcome metric has moved from the baseline toward the target, on the same card. Adoption shows named users finishing the named task. Cost per completed task sits inside the gate finance named. Guardrails held. Harm of a wrong answer is bounded. Remaining stage gates are named. The client can rerun the metric. Go is permission to proceed to the next named movement. A demo with a pleased sponsor supports go only when the card also holds.

**Reshape.** The job is real, and the current path is the wrong shape. Common reshapes: the clock was wrong; the denominator dropped open cases; one slice failed; the channel the floor uses was missing; the family was heavier than the job; the success rule was inconsistent; cost missed the gate because retries hid in the numerator; adoption failed because training never reached ability. Change one thing. Remeasure on the same card.

**Stop.** A person already owns the decision. The current process already meets the target on the honest card. The harm of a wrong answer is unacceptable and unbounded. The metric cannot be rerun from a source the client holds. Cost cannot clear after an honest reshape. The work would require a document that is not in force, or a zone the client forbids. Stop is a professional outcome. Write the reason, the refused path, and the evidence that would reopen the work.

A stage gate can still say no-go after an engineering go. PMI stage-gate language treats a gate as a go, no-go, or specified-further-work decision. Reshape is that specified-further-work habit, applied to a metric card.

### 7.9 Benefits, double counting, and handover

A **benefit** is a measurable improvement, perceived as positive by a stakeholder, and contributing to an objective. Name the benefit owner. If two savings lines describe the same avoided work, they are one saving. Cash-releasing savings reduce a budget. Reallocated staff time is a different kind of benefit. A claimed annual impact stays in the claims table until a measurement you hold supports a size.

Handover includes the metric. After the FDE leaves, the client holds the system, the runbooks, the residual risks, and a named owner for each claimed benefit. "Call the original builder" is a failed operating model. A metric the client cannot rerun is a trophy.

## 8. Worked example on a parallel case

Return to an invented insurer, Naseem Mutual. The figures below are invented for this parallel case. They are distinct from any rehearsal-client file. Identifying claimant text stays out of prompts.

Naseem Mutual runs a claims intake desk in two cities. A first notice of loss arrives by portal, by broker email, or by phone. An intake clerk checks required papers, names the next desk, and either completes intake or returns the file. The Director of Claims Operations asks for "an AI intake assistant, live before the motor season, that clears the backlog and cuts incomplete files by 40 percent." You mark that sentence as a claim. The date, the product name, and the 40 percent sit inside the claim.

### 8.1 Name the operation and the owner

The operation is intake completion: an offered first notice becomes a file the next desk can take, with required papers present, inside two operating days of first notice. The outcome owner is the intake supervisor. The sponsor funds the work. Finance will ask whether any later saving is cash or reallocated clerk time. A duty officer already owns which files jump the queue. That priority call stays blocked.

The success rule: a first notice is complete when required papers are present, the next desk is named, and both facts are recorded within two operating days of first notice received. A file still open on the third operating day misses this rule for the window. Test files and duplicate first notices already counted are excluded.

### 8.2 Write the metric card and measure the baseline

| Part | Intake completion at Naseem Mutual |
| --- | --- |
| Baseline | To be measured on this card, current process, before the slice |
| Target | 82 percent of offered first notices complete intake within two operating days. Board aim. Guardrail: return-and-rework share must not rise above the baseline share. |
| Numerator | First notices that met the success rule |
| Denominator | First notices offered in the window, after the written exclusions |
| Window | Twenty operating days for the baseline; ten operating days for the first slice |
| Clock | Event time of first notice received. Operating days are the desk calendar. |
| Source | The intake register. The board cycle-time chart is a display and names a different start column. |

You measure the baseline on twenty operating days of the current process. The register holds 1,240 offered first notices after exclusions. Of those, 868 met the success rule. The outcome baseline is 868 / 1,240 = 70.0 percent. Ninety-four files were still open. Two hundred seventy-eight were returned for missing papers. You keep those counts beside the rate.

The board chart prints a median of 1.4 days to complete intake and names the column `keyed_date`. The column name is a fact. The median is a said number until you recompute it. The register, started at first notice received, prints a median of 3.1 days among files that completed, and still holds the 94 open files. You name both clocks. You leave "intake time improved" unwritten.

A vendor note gives a containment of 68 percent from a national insurance pilot and states that the pilot is not Naseem Mutual. Containment is a handling share. Intake completion is a different card. The sponsor's office claims an annual impact of 3.2 million riyals. That figure stays in the claims table.

### 8.3 Adoption, cost, and the first slice

The first slice runs on the invented city desk for ten operating days. The register holds 410 offered first notices after exclusions. Of those, 312 met the success rule. The slice rate is 312 / 410 = 76.1 percent. Thirty-one files were still open. Sixty-seven were returned. The return-and-rework share is 67 / 410 = 16.3 percent. The baseline return-and-rework share was 278 / 1,240 = 22.4 percent. The guardrail held.

Adoption on the city desk: 24 intake clerks. Eighteen completed at least one live file on the new path. Eleven completed at least ten live files. The sponsor attended the demo and wrote that the room was pleased. You record the sponsor sentence. You do not place it in the adoption cell.

Six broker offices still email PDFs. Zero of those six used the new path. You write the group, the channel they actually used, and the file. You invent no broker percentage of "digital readiness."

Cost on the baseline window: clerk time 1,860 hours at 42 riyals, plus rework 410 hours at 42 riyals, totals 95,340 riyals. Cost per completed intake: 95,340 / 868 = 109.8 riyals.

Cost on the slice: model and tool spend 6,420 riyals, including retries and failed extractions; clerk time 290 hours at 42 riyals; rework 95 hours at 42 riyals. Total 22,590 riyals. Cost per completed intake: 22,590 / 312 = 72.4 riyals. A looser check that counted "assistant replied" would have raised the count of completions and lowered the cost figure. You refuse that looser check. The rates are invented for this parallel case. On a live engagement you read today's sheet.

### 8.4 Go, reshape, or stop

The slice moved completion from 70.0 percent to 76.1 percent on the same card. The board aim of 82 percent is unmet. Cost per completed intake fell. The rework guardrail held. City-desk clerks used the path. Broker offices did not. The board chart still uses `keyed_date`. The priority call stays blocked.

You write **reshape**. The job is real. The current slice is the wrong shape for a go: the target is unmet, the broker channel is unused, and the board clock still disagrees with the register. You change one thing first: give broker first notices a path the offices can actually use, and keep the same card. You leave the family, the success rule, and the clock unchanged for that next window. A later window at or above 82 percent on the same card, with broker use visible, guardrails held, and cost still inside the finance gate, would support a go to a wider slice. A later window that shows city completion rising only because hard broker files were parked would support a stop of the current path, or a further reshape of the denominator.

You refuse a go on the demo, the sponsor's 40 percent as a measurement, the vendor containment as Naseem Mutual's completion, the board median as the outcome baseline, a cost figure that prices only successful tokens, and a ranking that copies the sponsor sentence into the plan.

## 9. Judgment under client constraints

Leaders' numbers arrive with politics attached. The largest hoped-for saving is a ranking input. The first engineering act may still be to name a clock. Mark the sponsor's ranking as the sponsor's ranking.

A board chart is a political object. Name the column. Keep the printed median as a claim until you recompute it. Write that a wait improved only when a measurement you hold, on a named clock, supports the sentence. Containment, correct completion, correct status, a cited document, and a safe handoff are separate measurements.

A happy sponsor can keep an engagement funded. Record the relationship. Keep it from closing the metric. Interview the people who live with the work. The floor's nouns often name the true unit and the true clock.

If the client is a health cluster, a clinician assigns urgency. The assistant routes emergency wording to a human. These notes give no care protocols. Identifying sample text stays out of prompts. Residency and classification come first.

Cost is a gate of the same rank as quality. A path that meets the completion target and misses the cost gate is a reshape or a stop. A path that meets the cost gate by sending identifying fields to a forbidden zone is refused. Today's rate is the rate in force.

Open cases stay visible. A small slice prints its counts. An empty slice invents no rate. Name the calendar the desk actually uses. A window that silently drops the busy days is a selected sample. When two documents disagree, keep two accounts until someone with authority settles the business clock.

Judgment on this topic is the card and the three-word decision.

## 10. Where this appears in an FDE engagement

This topic appears whenever a client asks whether the work succeeded, and whenever a later artifact needs a figure a reader can rerun.

On arrival, the sponsor sentence is a claim. The metric card can still be drafted as empty parts. On the measurement morning, leaders' figures arrive, and the approach memo names a metric before a family. On a thin slice, the same card scores the proof, and the close is go, reshape, or stop. Later mornings multiply clocks and sources, keep model scores and outcome scores on separate cards, and require a metric the client can rerun. Adoption includes every group the desk still serves. Value is counted once.

The rehearsal client of this program is the fictional Al-Waha Health Cluster. This topic does not answer Al-Waha questions, assign Al-Waha families, or invent Al-Waha measurements. When a course morning uses this idea, open the day's lecture and the day's files. Treat every Al-Waha figure as a claim until those files support a counted or measured sentence. Ask, of each hoped-for success: what is the baseline, the target, the numerator, the denominator, the window, the clock, and the source? Who owns the benefit? What would adoption look like on the floor? What is cost per completed task? Would the evidence support go, reshape, or stop?

A later client is a different client. The same card applies. The names change. The seven parts do not.

## 11. Failure modes

These failures are generic. They leave rehearsal-client answers to the day's files.

The sponsor sentence becomes the metric. The denominator is never named. The window is chosen after the result. The clock is unnamed. The source is a slide. A happy sponsor is treated as the outcome. Logins or "assistant replied" counts are treated as completed tasks, and the success rule loosens after the figures arrive.

The board clock and the register clock are mixed. Open cases disappear. The course baseline or the outcome baseline is skipped. Cost per token is treated as cost per completed task, with retries and rework left out of the numerator. Two savings lines count the same avoided work. Go is declared on a demo. Reshape changes three things in one morning. The metric lives in the builder's notebook. The board aim is silently rewritten after the later window prints.

The opposite habit is a named operation, a seven-part card, adoption as use, cost per completed task, and a written go, reshape, or stop.

## 12. Field checklist

- Name the operation, the unit, the success rule, and the outcome owner.
- Mark the sponsor sentence, the vendor figure, and every hoped-for reduction as claims.
- Write baseline, target, numerator, denominator, window, clock, and source before the later window.
- Define valid events and exclusions before counting. Keep open cases visible.
- Name event time and processing time. If two sources disagree, keep both accounts.
- Mark every number as said, counted, or measured. Invent no percentage.
- Measure the outcome baseline on the same card the later window will use.
- Keep the course baseline on its own line when a heavier method is proposed.
- Write the target with its owner, and pair it with a guardrail that must not worsen.
- Keep slices visible: site, channel, language, and any group the desk still serves.
- Write adoption as group, channel, evidence of use, and file. Record sponsor satisfaction on a separate line.
- Compute cost per completed task with retries, failed attempts, and rework in the numerator. Use today's rate.
- Count each benefit once. Name the benefit owner.
- Mark person-owned decisions as blocked. In a health setting, leave clinical urgency with a clinician.
- Close the window with go, reshape, or stop. Change one thing on a reshape. Remeasure on the same card.
- Name the owner who will rerun the metric after you leave.
- Keep identifying rows out of prompts, tickets, and public notebooks.
- Write the evidence that would change the decision.

## 13. Artifact or evidence

The learner should be able to produce a **metric card** a later reader can rerun without calling the author.

The card contains: the operation; the outcome owner; the success rule; the exclusion rule; baseline; target; numerator; denominator; window; clock; source; slices; guardrails; said, counted, or measured on every figure; adoption as group, channel, use, and file; cost per completed task with the success check named; the go, reshape, or stop decision; the refused readings; and the evidence that would change the decision.

Weak cards omit the denominator, hide open cases, mix clocks, treat a slide as the source, or declare go from a demo. When the engagement is closing, add a short decision note with remaining gates and the owner who will rerun the metric next quarter. Identifying rows stay out.

## 14. Course lookup

Week 1 Day 02 typically needs this topic. That morning, leaders' numbers arrive. A figure on a page is a claim until a baseline prints it, or until you can point at the number in a file. Match each problem to an approach family only after the metric is named. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not unlock the day and does not contain lab answers.

Open this topic again when a later morning asks for an outcome, a denominator, adoption, or a success metric. The [course map](course-map.md) lists the topics each day typically needs. Use T04 for outcome ownership and the seven-part card. Use [T16](T16-baselines-measurement.md) for baseline rivals and measurement design.

## 15. Review, transfer, and further reading

### Review questions

1. What does outcome ownership mean, and who owns the claimed change after the FDE leaves?
2. Which seven parts belong on a success-metric card, and which five of those parts does the course frame already name?
3. Why is a hoped-for reduction with no offered-work denominator a claim?
4. How do event time and processing time change a completion figure? Why do open cases stay visible?
5. What is the difference between the course baseline and the outcome baseline?
6. Why must the target be written before the later window?
7. What does adoption measure, and what does a happy sponsor measure?
8. Why are containment, logins, coverage, and training attendance unfinished adoption evidence?
9. What belongs in the numerator of cost per completed task? Why must the success check be named before the measure?
10. When do you go, reshape, or stop? Why does a reshape change one thing?
11. Why must the client be able to rerun the metric after handover?
12. On the Naseem Mutual parallel case, why was the first slice a reshape?
13. In a health-cluster engagement, who owns clinical urgency, and what does a claimed annual impact do to that row?
14. What must a metric card contain so a later reader can rerun it?

### Transfer prompt

Choose a real desk you know: an insurer's claims intake, a municipal permit counter, a port gate, a benefits office, a factory spare-parts desk. Keep Al-Waha names off the page.

Write one page.

- Name the operation, the unit, the success rule, and the outcome owner.
- Write one metric card: baseline, target, numerator, denominator, window, clock, and source. If you cannot yet measure the baseline, write the empty parts and name the file that would fill them.
- Mark one leader or vendor figure you have heard as a claim, and name the denominator it omitted.
- Write adoption as group, channel, use, and file. Write the sponsor's satisfaction on a separate line.
- Name the meters that would enter cost per completed task on that desk.
- Choose go, reshape, or stop for a thin slice you can imagine, and name the evidence that would change the choice.
- Name one group the desk still serves that a portal metric would miss.

Bring the page to the next teaching morning. Keep Al-Waha figures and family assignments off the page.

### Further reading

These sources are summarized. Open the page when you need the primary statement. Job pages and vendor prices date quickly.

**Course frames.** Metric with a denominator. [glossary](glossary.md). [sources](sources.md).

**Palantir, Dev versus Delta.** https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87

**OpenAI, What FDE means at OpenAI, 22 October 2026.** https://openai.com/index/forward-deployed-engineering-means/

**Google SRE SLOs.** https://sre.google/sre-book/service-level-objectives/ and https://sre.google/workbook/implementing-slos/

**FinOps Foundation, AI FinOps overview.** Cost per successful outcome. https://www.finops.org/wg/finops-for-ai-overview/

**ISO/IEC/IEEE 29148; NIST AI RMF Measure.** https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10

**RAND, 2024.** Do not quote a failure-rate slogan as a RAND finding.

**Saudi public background.** The rehearsal client is fictional. Public Saudi pages are background, never legal advice.

## 16. Instructor slide spine

Twelve lean slides. One idea each. Do not paste the topic onto the slides.

1. **Done is a changed operation.** Outcome ownership. Owner named. Demo and sponsor sit beside the change.
2. **Seven-part card.** Baseline, target, numerator, denominator, window, clock, source.
3. **Denominator or slogan.** Offered work. Open cases visible. Hoped-for reduction stays a claim.
4. **Name the clock.** Event time. Processing time. Two sources can disagree.
5. **Two baselines.** Outcome baseline: current level. Course baseline: simple rival.
6. **Target before the window.** Board aim labeled. Guardrail beside the target.
7. **Adoption is use.** Group, channel, finished task, file. Happy sponsor on a separate line.
8. **Cost per completed task.** Retries and rework in the numerator. Success check named first. Today's rate.
9. **Go, reshape, or stop.** Same card. Change one thing. Write the reopener.
10. **Naseem Mutual slice.** 70.0 to 76.1. Target 82 unmet. Brokers unused. Reshape.
11. **Failure modes.** Slogan metric. Happy sponsor as done. Loosened success rule. Trophy number.
12. **The artifact.** A card a later reader can rerun. Client holds the owner after you leave.
