# T15 — Problem framing and use-case selection

This topic is about **problem framing and use-case selection**. The decision it trains is: go, reshape, or stop. The engineer writes the sponsor sentence as a hypothesis, places the observed problem beside the stated request, and scores each candidate use case on value, feasibility, data, and the harm of a wrong answer.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Problem framing** turns a sponsor's proposed solution into a named operational problem that can be measured, owned, and either pursued or refused. **Use-case selection** ranks and gates candidate jobs after that framing. A **use case** is one job, for one named user, against one decision, with a named harm if the answer is wrong. A product name that bundles several jobs is a candidate list.

The decision has three outcomes.

- **Go.** The observed problem is real, value can be named with a denominator, the work is feasible inside current constraints, the data exist or can be obtained at a named grain, and the harm of a wrong answer is bounded by a human owner, a reversible write, or a measured gate.
- **Reshape.** The sponsor's request points at a real pain, and the requested form is the wrong job, user, clock, system of record, or owner. The engineer writes a narrower or different use case that still serves the observed problem.
- **Stop.** The request would take a decision a named person already owns, would require data the client cannot lawfully or operationally give, would create harm the engagement cannot bound, or would spend the calendar on a problem the files do not support. Stop is a complete professional result. It is written with the evidence so a later reader can reopen it if the facts change.

A **sponsor sentence** is the leader's proposed solution, often with a product name, a date, and a reach claim attached. Treat that sentence as a **hypothesis**: a proposed explanation of the problem and a proposed hire for several jobs. A hypothesis earns a test.

A **stated request** is what the sponsor, a vendor, or a workshop asked the team to build. An **observed problem** is the difficulty the floor, the files, and a baseline support. The two sit on the same page. The stated request stays visible so the sponsor can see the connection. Later design, measurement, and scoping serve the observed problem.

Four tests decide go, reshape, or stop.

1. **Value.** What client outcome moves if this job is done well, on which unit, over which window, against which current process?
2. **Feasibility.** Can a smallest approach that can work be built, operated, and handed over inside the calendar, the zones, the gates, and the people who will run it?
3. **Data.** Where does the fact live, at what grain, on which clock, with which quality, and with which access the morning can actually earn?
4. **Harm of a wrong answer.** Who is hurt, how badly, how quickly, and who remains accountable when the system is wrong, late, silent, or confidently fluent?

Weak work treats the sponsor sentence as the problem, lists features, and starts a demo. Strong work writes the hypothesis, watches the work, names the observed problem, scores the four tests, and records go, reshape, or stop with the evidence that would change the decision.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a client outcome. Outcome ownership starts when the team agrees which problem the outcome belongs to. A product-name frame asks later measurement to confirm a wish. A symptom listing treats every line as an artificial-intelligence job. A frame that hides harm can ship a fluent system into a decision a person already owns.

RAND's 2024 interviews named misunderstanding of intent and purpose as a leading reported cause of artificial-intelligence project failure. Treat that as interview evidence. The request that arrives is usually a solution. Test it as a hypothesis about a problem nobody has yet written down beside it.

[T13](T13-discovery-interviews.md) produces quotations, floor nouns, and claims. [T04](T04-outcome-metrics.md) produces a success event with a denominator. Framing sits between those habits and approach choice. Without it, interviews become a transcript of the org chart, and metrics score a job the desk does not have.

Week 1 loads this skill twice. Day 01 hears the ask and marks the sponsor sentence as a claim. Day 02 brings leaders' numbers and named problems. The team must decide which jobs are real, which are definitions or clocks, and which a person already owns.

The competency under the heaviest load is **discover the real problem**. Framing also names the decision, the user, the system of record, and the harm of a wrong answer so that **choose the smallest approach that can work** has an honest job. A language model is a later candidate.

Skipping the frame later appears as a proof that answers the wrong question, a readout that copies the sponsor, and a handover the client cannot run.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Write a sponsor sentence in the sponsor's words, with the date and the product name attached, and mark the whole sentence as a hypothesis and a claim.
2. Unpack a product sentence into jobs-to-be-done, and name users as people.
3. Place the observed problem beside the stated request, and keep claims, requests, and facts in their course meanings.
4. Separate a symptom listing, a definition problem, a clock problem, an identity problem, and a person-owned decision.
5. Score a candidate use case on value, feasibility, data, and the harm of a wrong answer, and say which missing evidence would block a go.
6. Choose go, reshape, or stop, and write the refused option with the reason.
7. Name the system of record, the current process as rival, and the success metric with a denominator before ranking use cases.
8. Treat a leader's money figure, a vendor containment percent, and a board chart as claims until a held file or a baseline supports a size.
9. Mark blocked work when a named person already owns the decision, including clinical urgency in a health setting.
10. Produce a framing note a later reader can use: hypothesis, stated request, observed problem, four tests, decision, reopeners, and non-goals.
11. Brief an executive in outcome language and a staff engineer in failure-mode language, using the same page.
12. Transfer the method to a later client whose nouns, clocks, and owners will differ.

## 4. Prerequisites

Read these topics first.

- [T13 — Discovery interviews and watching the work](T13-discovery-interviews.md). Framing uses interview notes that keep quotations apart from interpretation, and that record a past instance, a document, a clock, and an owner. A frame written only from the kickoff slide learns the sponsor's version of the work.
- [T04 — Outcome ownership and success metrics](T04-outcome-metrics.md). Value is an outcome with a unit, a window, a success event, and a denominator. A hoped-for reduction with no offered-work denominator is a claim.

Helpful neighbors, which this topic does not replace: [T03](T03-engagement-lifecycle.md), [T14](T14-workflow-mapping.md), [T16](T16-baselines-measurement.md), [T17](T17-scoping-sow.md), [T18](T18-stakeholder-mapping.md), and [T26](T26-approach-families.md).

Course words keep the meanings in the [glossary](glossary.md). A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **baseline** is the simple score a heavier method has to beat. A **system of record** is the system that holds the fact. A **stage gate** is a required approval on the path from idea to go-live. A document is **in force** when its status, dates, and site make it the rule today. A **zone** is a place a system can run.

This topic teaches the transferable decision. Lab steps and rehearsal-client answers stay in the course files.

## 5. Mental model

Hold seven pictures.

**The sponsor sentence is a hypothesis.** Write it in their words, with the date, product name, reach claim, and money figure attached. Unpack the verbs. Name who currently does each job.

**The stated request and the observed problem share a page.** If they disagree, both stay visible. Hiding the wish, or copying it into the problem line, skips the transformation discovery exists to perform.

**A listing is a symptom.** Several lines will be definitions, clocks, identity jobs, or owned decisions. Rank after those distinctions and after the four tests.

**Four tests, then a decision.** Strong value with weak data is a reshape or a stop. Strong data with unbounded harm is a stop, or a reshape that leaves the write with a person. All four tests passing can support a go, still inside the open stage gate.

**The current process is the rival.** Value, feasibility, data, and harm are all judged against how the desk works today.

**Go, reshape, or stop is a written decision.** The page holds the hypothesis, the pair, the four tests, the outcome, the refused option, and the reopener.

**Framing precedes family and precedes build.** Measurement and approach choice follow an honest frame. A thin slice waits for a use case that has gone or been reshaped.

The loop is short. Hear the ask. Write the hypothesis. Interview and watch. Collect nouns and verbs. Write the observed problem beside the stated request. Score the four tests. Choose go, reshape, or stop. Name the reopener. Stop at the gate you are actually in.

## 6. Decision rules

Use these rules when the room is impatient and a product name is already on a slide.

**Rule 1. Copy the sponsor sentence, then mark it as a hypothesis.** A date and a product name are part of the hypothesis. Weak move: paraphrase the wish into a charter.

**Rule 2. Unpack jobs, and name users as people.** "Every branch" describes reach. Weak move: treat the product name as the job list.

**Rule 3. Write the observed problem beside the stated request.** Weak move: hide the wish, or copy the wish into the problem line.

**Rule 4. Keep claim, request, and fact in their course meanings.** A confident sentence stays a claim until a held file or a measurement supports it. Weak move: promote a leader's figure because the speaker sounded certain.

**Rule 5. Score value with a denominator.** Name the unit, the window, the success event, and the current process. Weak move: rank use cases by the sponsor's annual impact figure alone.

**Rule 6. Score feasibility inside the client's constraints.** Calendar, zones, residency, stage gates, staffing, and the systems the client runs. Weak move: treat a vendor pilot at another site as proof this desk can run the same path.

**Rule 7. Score data by system of record, grain, clock, quality, and access.** Weak move: accept a board median as the size of the problem before the start event is named.

**Rule 8. Score the harm of a wrong answer before the attractiveness of a fluent reply.** Name who is hurt, whether the write is reversible, and who remains accountable. Weak move: treat a human-in-the-loop sentence as a control before the write path is named.

**Rule 9. If a named person already owns the decision, stop the automation of that decision.** In a health setting, a clinician assigns urgency. The assistant hands emergency wording to a human. Weak move: leave person-owned work unmarked because the sponsor asked for it.

**Rule 10. Reshape when the pain is real and the requested form is the wrong job.** Weak move: build the requested chatbot because the sponsor will recognize it.

**Rule 11. Stop when the files do not support the problem, the data cannot be obtained, or the harm cannot be bounded.** Write the stop. Weak move: keep a weak use case alive to protect the relationship.

**Rule 12. Rank after the four tests, and keep the sponsor's ranking marked as theirs.** Weak move: copy the sponsor sentence into the first line of the ranking.

**Rule 13. Prefer the smallest use case that can move the named outcome.** Weak move: bundle every listed pain into one assistant because the kickoff used one sentence.

**Rule 14. Write the evidence that would change go, reshape, or stop.** Weak move: treat today's decision as permanent because the workshop voted.

**Rule 15. Stop at the open stage gate.** Intake can name a problem, users, and a sponsor. Weak move: write go-live language because the framing note felt complete.

**Rule 16. Keep identifying text and secrets out of prompts, tickets, and the repository.** A paste is a copy. Weak move: paste a sample claim letter so an assistant can "understand the domain."

## 7. Foundations at working depth

### 7.1 Hypothesis, claim, and the product sentence

The sponsor sentence usually hides four claims: that the named pain is the real pain, that the named product is the right hire, that the named users will use it, and that the named date is a delivery fact rather than a sequencing constraint.

A **job-to-be-done** is the progress a person is trying to make in a situation. Write the verbs, name who currently does each verb, and ask what blocks the progress. Arrival lists the jobs. Framing decides which jobs are candidates and which stay with their owners.

**Nouns and verbs** are the floor's names for objects and actions. Collect them beside the sponsor's vocabulary so the design can find the circular the clerk stamps, the clock the desk uses, and the owner who decides.

NIST's AI Risk Management Framework Map function asks for intended purpose, users, setting, constraints, impacts, and whether a non-artificial-intelligence path exists. Map is context work. Framing uses it as a checklist and leaves the gate and the model unchosen.

### 7.2 Stated request beside observed problem

| Line | What it holds | Status |
| --- | --- | --- |
| Stated request | The asked-for hire, in their words | Claim |
| Observed problem | The difficulty the floor, the files, and a baseline support | Fact, or a claim still waiting for a file |
| Gap | What the request assumed, and what the observation showed | Judgment, marked as judgment |
| Decision | Go, reshape, or stop | Written, with reopeners |

Keep quotations exact. Mark every number as **said**, **counted**, or **measured**. Two disagreeing documents stay as two accounts. A document in force beats a wish. ISO/IEC/IEEE 29148 treats a requirement as a transformation of sources. The sponsor sentence is a source. Framing is the first transformation.

### 7.3 Symptom, definition, clock, identity, and owner

Name the kind of work before scoring the four tests.

**Symptom.** The desk reports delay, bounce, empty chairs, or repeat calls. The cause still has to be observed.

**Definition.** Two people use one word for two events. "Missed," "returned," "settled," and "urgent" need a written rule, a marker, and a clock before a size can be trusted.

**Clock.** A wait figure starts at the wrong event. **Event time** is when the business fact happened. **Processing time** is when a system recorded it. Name the clock, the population, and the open cases before quoting a median.

**Identity.** Two rows may be one person, or one person may still hold two identifiers. A false merge is usually worse than a missed link. Possible matches stay in a review bucket.

**Owner.** A named professional already decides. Residual work may still exist: prepare the file, fetch the live status, cite the document in force, or record the person's decision. The owned decision stays with the person.

Several listed artificial-intelligence problems are definition, clock, or identity jobs. They can still be high value, and they often reshape onto a query, a rule, a matching workflow, or a named clock.

### 7.4 Value

Value is a change in a named client outcome. [T04](T04-outcome-metrics.md) supplies the metric habit. A usable value statement names the user, the unit, the success event, the window, the denominator, the current process as rival, and the slice that must stay visible beside any average.

A sponsor money figure sits in the claims table. Count each saving once. Value includes adoption, including people who work by phone. Google's Rules of Machine Learning tell a team to design metrics first. Framing uses that rule immediately.

### 7.5 Feasibility

Feasibility asks whether this client can run the use case. Check the calendar, the systems that actually exist, zones and residency, the people who will operate the path, the open stage gate, and whether a query, rule, workflow, table, or in-force document can do the job. Identifying fields stay in the allowed zone. Logs, traces, embeddings, backups, and vendor telemetry are copies.

OpenAI's public writing names the **deployment gap**: the distance between a capable-looking model and a working path inside client constraints. Framing makes that gap visible before a model is asked to cross it.

### 7.6 Data

Ask six questions: which system holds the fact; what one row represents; which event starts and stops the interval; whether identifiers, labels, open cases, and sources can be trusted; whether today's task can earn a least-privilege grant; and where a later prompt, log, index, or export would place the field.

A thin slice can support a go when it can test the observed problem. Stop or wait when the fact lives only in memory, the only extract is an oversized archive, or identifying text would have to leave the allowed zone. Chip Huyen warns against a generative model when a cheaper method already holds the fact. Framing records where the fact lives.

### 7.7 Harm of a wrong answer

Name the wrong answer in operational language: a false status, a false completeness decision, a delayed payment, a leaked identifier, a merge of two people, a jumped queue, a citation that is not in force, or a write that skipped the owner. Then name who is hurt, severity, speed, reversibility, accountability, and detection.

A high-harm use case can still go when a person owns the write, the system abstains on thin evidence, and evaluation names the failure. It stops when a fluent sentence would take the owned decision.

In a health setting, a clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care. This topic gives no care protocol. WHO guidance that humans remain in control of care decisions is background only.

NIST AI 600-1 names confabulation, information security, data privacy, and harmful bias. Use those names as harm-test prompts. A named risk leaves the assessment open.

### 7.8 Go, reshape, or stop

**Go** means the four tests can be answered well enough for the next movement allowed by the open gate. Go still names non-goals, the rival, and the harm bound.

**Reshape** keeps a real pain and changes the hire: a status chatbot becomes a live lookup; a completeness model becomes a checklist with a confirming person; an urgency ranker becomes a prepared file an officer still decides; a chart explainer becomes a named clock and a query; a bundled assistant becomes one thin job; a public-model path keeps identifying fields in the allowed zone.

**Stop** means the engagement will not pursue this use case now: an owned decision with no residual job, an unsupported listing, data that cannot be obtained, unbounded harm, or a platform the observed problem does not need. A later circular, interface, rule, or measurement can reopen the choice.

Robert Cooper's Stage-Gate language treats a gate as deliverables, criteria, and a go, kill, hold, or recycle decision. The client's in-force gate list remains the approval.

### 7.9 Ranking after framing

Remove stops from the build list and keep them on the page as refused work. Place reshapes in their new form. Rank remaining go candidates by value with a denominator, then by harm bound, then by feasibility and data readiness. Prefer a use case whose measurement can be designed now, and a thin slice the client can operate. Keep the sponsor's ranking marked as the sponsor's ranking. A workshop vote is a claim about preference.

Amazon's Working Backwards habit asks a team to decide what not to do. Non-goals belong on the framing note: work that could reasonably have been in scope and is explicitly out, with the reason.

### 7.10 What framing leaves for later movements

Framing names the decision, the user, the system of record, and the harm. Family assignment, printed baselines, and the statement of work belong later. A note that already names a language model as the solution has skipped the four tests.

## 8. Worked example on a parallel case

The case below is invented. Names, figures, and documents belong to this parallel insurer. Identifying claim text stays out of prompts.

### 8.1 Hear the hypothesis

You arrive at **Mira Mutual**, a regulated insurer with four regional claim offices and a central intake desk. Renewal season is nine weeks away. The Director of Claims, Hana Qureshi, meets you with a sentence already on a slide:

> An AI claims desk, live before the renewal window, that reads every file, answers every policyholder, and decides which claims are fraudulent.

You copy the sentence in her words, with the date and the product name attached. You mark the whole sentence as a claim and as a hypothesis. You unpack four verbs: read a file, answer a policyholder, decide fraud, and be live before renewal. You name users as people: policyholders, brokers, intake clerks, adjusters, contact-center agents, and the fraud officer. "Every file" is reach.

A vendor account manager offers a containment figure of 68 percent from a national insurer pilot, and states that the pilot is not Mira Mutual. **Containment** is the share of conversations a bot handles without a person. You keep the figure attached to that pilot. You have yet to watch intake, see the packet checklist that is in force, or read the rule that assigns fraud decisions.

### 8.2 Watch the work

You sit with an intake clerk. Floor nouns include packet, checklist, bounce, broker, register, settlement, and hold. A **bounce** is a packet returned because a required paper is missing or a policy number fails the register match. A **hold** waits for a named paper.

Last Tuesday's first ten packets: six broker scans; three of those lacked the repair invoice the checklist in force requires; two policy numbers failed because the broker typed a group number; one complete packet waited because the invoice used a second spelling of the claimant. The clerk says, "The desk is drowning in reading." That sentence is a claim about cause. You request a counted extract.

The fraud officer and the claims rule in force both leave the referral decision with a named officer. You write no fraud grade. The contact-center lead says most calls ask where a claim stands, and some ask which papers are still missing.

### 8.3 Write stated request beside observed problem

| Id | Stated request or listing | Observed problem, as far as this morning's evidence goes |
| --- | --- | --- |
| M1 | The AI desk should read every file. | Packets bounce because required papers are missing or the policy number fails the register match. |
| M2 | The AI desk should answer every policyholder. | Policyholders call to ask where a named claim stands, and which papers are still missing. Status is a live register fact. |
| M3 | The queue is untrusted. | The same claimant appears under two spellings. Possible matches are parked on paper. |
| M4 | Settlement is too slow. | The board chart prints a median days-to-settlement. The start column is still unnamed. |
| M5 | Monthly intake plans miss the busy weeks. | Intake volume rises before renewal. The volume table exists. No forecast has been scored. |
| M6 | The desk should decide which claims are fraudulent. | A named fraud officer owns the referral decision. Residual work may include assembling the file the officer reads. |

You write the director's sentence beside this table, still marked as a hypothesis. You leave "the desk is drowning in reading" as the clerk's claim. The next request is a counted bounce extract, the chart's start column, and the volume table.

### 8.4 Score the four tests

The figures below are invented for Mira Mutual. The board pack prints a median of 14 days to settlement and names the column `logged_at`. The column name is a fact about the held pack. The median is a said number. The operational register, started at first complete packet, shows a counted median of 23 days among settled claims, and still holds 41 claims open with no settlement date. The director's office claims an annual impact of 3.2 million riyals. That figure stays in the claims table.

**M1, bounced packets.** Value: share of packets complete on first intake, unit the packet, denominator packets received, rival the current clerk checklist. Feasibility: the checklist is in force, and a person can confirm a bounce. Data: packet images, checklist version, and register match, with identifying scans kept in the allowed zone. Harm: returning a complete packet delays a legitimate claim; accepting an incomplete packet wastes adjuster time. Both harms are reversible if a person confirms the return. Decision: **reshape**. The observed problem is a completeness and register-match job. The reshaped use case names missing checklist items and a failed policy-number match, and holds the return for clerk confirmation.

**M2, status and missing papers.** Value: share of status questions answered with the live register state, and share of missing-paper questions answered with the checklist in force and the received packet. Feasibility: a live read is feasible if the interface exists; a nightly file would reshape the promise. Data: claim register, checklist store, and packet record. Harm: a false status or a false missing-paper list is fast and visible. A fluent sentence that invents status is a high-harm form of the same job. Decision: **reshape**. Status must be fetched from the register. Missing papers must cite the checklist in force and the packet.

**M3, two spellings.** Value: share of queue rows that resolve to one claimant, with possible matches parked for review. Feasibility: a matching rule and a review bucket are operable by the current clerks. Data: claimant name, policy number, and any stable identifier the register holds. Harm: a false merge joins two people's claims and is usually the worse error. Decision: **go**, as a linkage and review job. A silent merge is refused.

**M4, days to settlement.** Value: a trusted median on a named clock, with open cases counted beside it. Until the clock is named, value cannot be ranked against other jobs. Feasibility: naming the clock and querying the register is feasible this week. Data: the mart the chart reads and the operational register already disagree. Harm: a board decision on a processing-time median can fund the wrong intervention. Decision: **reshape**. The first job is to name event time, processing time, and open cases, then query.

**M5, monthly intake plans.** Value: a monthly intake count close enough for staffing. Rival: last year's same month, once the volume table is held. Feasibility: a seasonal baseline is feasible if the table exists. Harm: understaffing at renewal is usually reversible within a week if the desk watches the live queue. Decision: **go**, after the table is held. Framing records the job and leaves family choice to measurement.

**M6, fraud decision.** The sponsor's money figure stays a claim. Automating the referral decision fails the ownership constraint in the rule in force. Investigation papers are a higher classification, and today's grant excludes them. A false fraud flag delays payment and marks a policyholder. Accountability sits with the named officer. Decision: **stop** the requested use case that would decide fraud. A possible later reshape, still unapproved, would prepare the file the officer reads, with no grade and no referral write. The reopener is a written rule that moves a narrow, fully specified class by a query, leaving residual judgment with the officer.

### 8.5 Rank, refuse, and write the reopeners

The later thin-slice list is short: name the settlement clock; reshape completeness; reshape status and missing papers; go on linkage; go on monthly intake after the volume table is held. M6 stays stopped. The director's ranking stays marked as theirs.

You refuse a single AI claims desk as the frame, the vendor percent as Mira Mutual's result, the board median as a measurement, a fraud-deciding model, and a build of the opening product name. Reopeners include a counted bounce extract, a live register interface, a stable claimant number, a board clock decision, a structural intake break, and a written fraud rule. Pilot and go-live approvals remain later acts.

### 8.6 What a weak pass would have done

A weak pass would have copied the director's sentence into the problem line, sketched a chat window, and asked a model to flag fraud. The Tuesday slice would have been treated as a measurement. The vendor percent would have been localized. The board median would have been quoted without a clock. Later measurement would have been asked to confirm a hypothesis nobody had tested.

## 9. Judgment under client constraints

**Time.** A renewal window, a peak season, or a board date is a sequencing constraint. Write the date inside the hypothesis. Keep the four tests.

**Politics.** Several sponsors may name different problems. Keep each sentence as that speaker's claim. Map who owns the outcome, the data, and the harm.

**Vendors.** Keep a figure attached to the site that produced it. Score the four tests on this desk.

**Access.** Ask for the slice today's framing and measurement need. Write the refusal of identifying history the morning cannot justify.

**Politeness.** Keep the stated request visible. Show the observed problem and the four tests. Offer the reshaped use case as the path that still serves the pain. A stop needs the same courtesy and a firmer page.

**Healthcare.** If the client is a health cluster, a clinician assigns urgency. Emergency wording is handed to a human. A sponsor wish that the assistant set urgency is a stop on that decision, written as a claim. This topic gives no care protocol.

**Law and public background.** Course laws are fictional. Real Saudi public context may appear only as background. The rule you follow is the document the client has issued and that is in force. Nothing here is legal advice.

**Assistants.** Coding assistants may help draft a framing note from your own sentences. They may not see identifying claim text, credentials, or unpublished papers. A generated frame is another claim until it is traced to held files.

**Gates.** Write the decision the open gate can carry. Leave later-gate language unwritten.

Judgment in this topic is visible refusal, written into an artifact. Refuse to treat the hypothesis as the plan. Refuse a value rank with no denominator. Refuse a go on data you do not hold. Refuse a use case whose harm has no owner. Refuse to hide a stop.

## 10. Where this appears in an FDE engagement

Framing appears whenever a proposed solution arrives before the observed problem has been written down. Arrival can already refuse a person-owned decision and a build of the product name. The measurement morning uses the four tests to decide which jobs deserve a baseline. Later, a thin slice, a change request, a workshop, a requirements brief, a proposal, and a handover all return to the same pair and the same decision.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. Topics do not solve Al-Waha. On the course days that need this topic, hear the ask, keep claims marked as claims, write the observed problem beside the stated request, and choose go, reshape, or stop from the files you hold. Family assignment, wait figures, prices, and scores stay in those files. A clinician assigns urgency. The assistant does not. Weeks 5 and 6 are a different client. The nouns change. The decision does not.

## 11. Failure modes

**The hypothesis becomes the plan.** The sponsor sentence is copied into the problem line, the charter, or the readout.

**The wish is hidden.** The team deletes the sponsor sentence. The sponsor then defends a sentence the page no longer shows.

**The listing is treated as the inventory of artificial-intelligence jobs.** Every symptom receives a model. Definition, clock, identity, and owner distinctions are skipped.

**Users are named as facilities.** Harm and workflow cannot be named.

**Value has no denominator.** Use cases are ranked by a sponsor money figure, a vendor percent, or a hoped-for reduction.

**Feasibility is a vendor pilot.** Another site's containment is treated as this desk's path.

**A display is treated as data.** A board median is quoted before the clock is named. Open cases disappear.

**Harm is a slogan.** "Human in the loop" is written before the write path, the owner, and the reversibility are named.

**Reshape is avoided.** The requested chatbot is built because the sponsor will recognize it.

**Stop is avoided.** A weak use case stays alive to protect the relationship.

**A vote becomes the value model.** A workshop ranks the opening wish first.

**The gate is skipped.** Framing language includes a go-live date the open approval has not asked for.

**The floor is never reached.** Interviews stop at the sponsor. The observed problem is the org chart's version of the work.

**Protected text enters a prompt.** A sample letter is pasted so an assistant can draft the frame.

**The reopener is omitted.** Today's stop or reshape is treated as permanent.

The opposite habit is a written hypothesis, a pair of stated request and observed problem, four tests, a go, reshape, or stop, and a reopener.

## 12. Field checklist

- Copy the sponsor sentence in their words. Keep the date and the product name. Mark the sentence as a hypothesis and a claim.
- Unpack the sentence into jobs. Name users as people.
- Collect nouns and verbs from the floor.
- Interview and watch for a past instance, a document, a system, a clock, and an owner.
- Write the stated request beside the observed problem.
- Label claim, request, and fact. Mark every number as said, counted, or measured.
- Name the kind of work: symptom, definition, clock, identity, or owner.
- Score value with unit, window, success event, denominator, and current process as rival.
- Score feasibility against calendar, systems, zones, residency, operators, and the open gate.
- Score data by system of record, grain, clock, quality, access, and copies.
- Score the harm of a wrong answer: who is hurt, severity, speed, reversibility, accountability, and detection.
- If a named person owns the decision, stop the automation of that decision. In a health setting, leave urgency with a clinician.
- Choose go, reshape, or stop. Write the refused option and the reason.
- Rank after the four tests. Keep the sponsor's ranking marked as theirs.
- Write non-goals with reasons, and the evidence that would reopen each decision.
- Keep identifying text and secrets out of prompts, tickets, and the repository.
- Stop at the gate you are actually in.
- Leave a framing note a later reader can apply without calling you.

## 13. Artifact or evidence

The learner should be able to produce a **framing note**. A later reader must be able to see the hypothesis, the pair, the four tests, and the decision without the author in the room.

**Must contain.** Client, date, author, and the open gate. The sponsor sentence in their words, marked as a hypothesis and a claim. Jobs unpacked from the sentence, and users named as people. Floor nouns and verbs, marked as interview or observation claims until a file supports them. For each candidate use case: stated request, observed problem, kind of work, and the four tests. Value with a denominator, or a written statement that the denominator is still missing. Feasibility constraints, including zone and residency when identifying fields are in play. Data: system of record, grain, clock, and access still needed. Harm of a wrong answer, with owner and reversibility. Decision: go, reshape, or stop. Non-goals with reasons. Reopeners. A claims table for sponsor, vendor, and board figures. Sources: interviews, held files, and rules in force.

**Must not claim.** The sponsor sentence as the plan. A leader's money figure as a measurement. A vendor percent as this client's result. A board median as a trusted size before the clock is named. A person-owned decision as an assistant job. A closed stage gate the day's work did not close. A family assignment the files have not yet earned. Identifying sample text.

**Traceability.** Each observed-problem sentence points at an interview, a held file, or a measurement. Each said number names the speaker or the page. Each stop names the rule or the missing evidence. A later approach memo can start from this note. A later statement of work can start from the go and reshape rows.

On the Mira Mutual case, a complete framing note would show Hana Qureshi's sentence as a hypothesis; M1 and M2 as reshapes; M3 and M5 as goes after the named extracts; M4 as a clock reshape; M6 as a stop on fraud decisioning; the 3.2 million riyal figure in the claims table; and the reopeners listed in section 8.

## 14. Course lookup

Open this topic when a morning asks you to hear a proposed solution, name the real problem, or choose which jobs deserve measurement and a later build.

| Day | Why this topic is in view |
| --- | --- |
| Week 1 Day 01 | Arrival. Hear the ask. Treat the sponsor sentence as a hypothesis. Unpack jobs. Keep claims marked as claims. The observed problem is still forming. Construction waits. |
| Week 1 Day 02 | Measurement and choice. Named problems and leaders' figures arrive. Write the observed problem beside the stated request. Score value, feasibility, data, and harm. Rank without copying the sponsor sentence. |

The lecture chapter for the day still comes first. The lab still comes after the lecture. This topic does not unlock a day, and it does not contain that day's answers.

Related lookup after those mornings: [T16](T16-baselines-measurement.md), [T14](T14-workflow-mapping.md), [T17](T17-scoping-sow.md), [T56](T56-responsible-ai.md), and [T57](T57-regulation-sign-off.md).

## 15. Review, transfer, and further reading

### Review questions

1. Which hidden claims does a typical sponsor product sentence contain?
2. Why must the stated request and the observed problem both stay on the page?
3. Name the four tests, and the missing evidence that would block a go on each.
4. What do go, reshape, and stop each require on the page?
5. Give one clock listing and one person-owned decision.
6. Why does value need a denominator and a current-process rival?
7. Why can a use case fail feasibility even when a prototype can be shown?
8. Which six data questions belong on a framing note?
9. Name the harm fields, and say why speed matters.
10. Why is a workshop vote a poor value model?
11. On Mira Mutual, why was M1 a reshape, M4 a reshape, and M6 a stop?
12. Which Mira Mutual figures stayed in the claims table?
13. What evidence would reopen the Mira Mutual fraud stop?
14. In a health-cluster engagement, who owns clinical urgency?
15. What must a framing note contain, and what must it refuse to claim?

### Transfer prompt

Choose a real desk you know: a municipal permit counter, a port gate, an insurer's claims intake, a university admissions office, a benefits desk, or a factory spare-parts store. Keep rehearsal-client names off the page.

Write one page. Copy one sponsor or manager sentence you have actually heard, and mark it as a hypothesis. Unpack the jobs and name users as people. Write the stated request beside the observed problem for three candidate use cases. Score each on value, feasibility, data, and harm of a wrong answer. Choose go, reshape, or stop, and write one refused option. Name one leader figure as a claim, and name the denominator a value statement would need. Name one person-owned decision, one reopener, and the open gate if you know it.

Bring the page to the next teaching morning. Keep course-lab answers off the page.

### Further reading

These sources are summarized. Open the page when you need the primary statement.

- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, 2024. Misunderstood intent is a leading reported cause. Do not quote a failure-rate slogan as a RAND finding.
- Rob Fitzpatrick, *The Mom Test*. Ask about specific past instances.
- Nielsen Norman Group, contextual inquiry. Watch the work.
- NIST AI Risk Management Framework, Map function. https://airc.nist.gov/airmf-resources/playbook/map/
- NIST AI 600-1, Generative Artificial Intelligence Profile. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
- ISO/IEC/IEEE 29148. The sponsor sentence is a source.
- Google, Rules of Machine Learning. https://developers.google.com/machine-learning/guides/rules-of-ml
- Chip Huyen, *AI Engineering*. Do not use a generative model when a cheaper method holds the fact.
- OpenAI, "What FDE means at OpenAI," 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- Amazon Working Backwards. Decide what not to do.
- Course [glossary](glossary.md), [sources](sources.md), [T04](T04-outcome-metrics.md), and [T13](T13-discovery-interviews.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste this topic onto the slides.

1. **The decision.** Go, reshape, or stop. A framing note is the artifact.
2. **Sponsor sentence as hypothesis.** Date, product name, and money figure stay inside the claim.
3. **Unpack jobs.** Users are people. Reach is a coverage claim.
4. **Stated request beside observed problem.** Both stay visible.
5. **Five kinds of listing.** Symptom, definition, clock, identity, owner.
6. **Four tests.** Value, feasibility, data, harm of a wrong answer.
7. **Value needs a denominator.** Current process is the rival.
8. **Harm has an owner.** In health, a clinician assigns urgency.
9. **Reshape is a professional success.** Live status, checklist, clock, and linkage.
10. **Stop is a written result.** Evidence and reopener.
11. **Parallel case.** Mira Mutual: hypothesis, then six decisions. No rehearsal-client answers.
12. **Where it sits.** Week 1 Day 01 hears the hypothesis. Week 1 Day 02 scores and ranks.
13. **Failure to name.** Hypothesis copied into the plan. Vote as value. Display as data. Harm as a slogan.
14. **Close.** Write the pair. Score the four tests. Choose go, reshape, or stop.
