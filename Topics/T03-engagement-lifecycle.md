# T03 — The FDE engagement lifecycle

This topic is about **the path from first arrival to a system the client can run**. The decision it trains is: which movement the engagement is in, which approval is still open, what evidence would let the next movement start, and when the work is finished.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **forward deployed engineer** embeds with one client, owns a production outcome, and leaves a path the client can operate. That sentence from [T01](T01-forward-deployed-engineer.md) is the job. This topic is the map of the work that sentence requires.

An **engagement lifecycle** is the ordered set of movements an FDE engagement must complete. The movements in this library are: arrive, discover, measure, prove, connect, test, deploy, evaluate, harden, adopt, hand over, and send learning home. Each movement has a job, a kind of evidence, and a way of looking finished while remaining unfinished.

A **stage gate** is a required approval on the path from idea to go-live. A gate is an approval. A meeting can host the decision. The decision is the gate. The client's in-force document names the gates. A borrowed company lifecycle leaves that list in place.

**Done** means a path the client can operate. A demo, a scored proof, a signed-in prototype, a deployed URL, and a happy sponsor are each evidence of some earlier movement. The engagement outcome is the operable path.

The decision this topic trains has four parts.

1. Name the movement you are actually in.
2. Name the gate that is still open, and stop there.
3. Name the evidence that would change the next decision.
4. Refuse work that belongs to a later movement, or to a later gate, until the current one is closed.

A weak engineer treats the sponsor's product sentence as the plan, treats a Friday gathering as a closed gate, and treats a working demo as done. A competent engineer keeps the map, the gate, and the operable path in view at the same time.

The lecture front matter groups the twenty-day rehearsal into a shorter list of movements so the weeks read as one engagement. This topic unpacks that map into twelve, so each decision stays visible. A client may group the work differently. The client's gates still decide when work may proceed.

## 2. Why an FDE needs it

Enterprise work arrives as a solution. RAND's 2024 interviews with experienced AI practitioners named misunderstanding of intent as a leading reported cause of AI-project failure. That finding is interview evidence. The useful teaching point is narrower: the first sentence is usually a proposed hire for several jobs. If that sentence becomes the plan, every later movement inherits an untested solution.

OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, names the **deployment gap** as the distance between what a model appears able to do and what people can reliably use at work. A capable model, a fluent demo, and a vendor figure can all sit on the far side of that gap. The lifecycle is how an FDE crosses it inside one client's systems, constraints, and operators.

Accountability after the meeting is the third reason. A consultant can leave when a recommendation is handed over. An FDE remains accountable until the client can run the path. Each movement can fail in a characteristic way, from a floor that was never reached to a handover that still says "call the original builder."

Time is the fourth reason. New files arrive. A choice that was reasonable on Monday can be incomplete by Thursday. The lifecycle is the habit of asking, each morning, which movement the new file has reopened, and which gate the new file has left open.

Public practice agrees on the destination and differs on the grouping. Palantir's original description still holds: embed, build against the client's systems, keep ordinary engineering discipline, and send field patterns back. Palantir's 2020 S-1 states the field-to-platform loop. OpenAI treats success as adoption, workflow impact, and evaluations the customer can rerun. The FDE Council's 25 October 2026 delivery-lifecycle note, updated 20 November 2026, groups the work as discover, design, build and evaluate, deploy, adopt, hand over, and feed learning back, and states that the stages loop when new evidence arrives. The Council's Professional Capability Framework, public draft v0.5, is a competency map. Its domain numbers are identifiers, and they sit outside any project sequence. This topic keeps the twelve movements because each one trains a distinct decision.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Name the twelve movements of an FDE engagement, and state the job of each.
2. Distinguish a movement from a stage gate, and treat a gate as a required approval.
3. Stop at the gate you are actually in, and leave later-gate language unwritten.
4. State what "done" means for the engagement: a path the client can operate.
5. Separate a claim, a request, and a fact at each movement, and keep a figure marked as said, counted, or measured.
6. Explain why discovery, measurement, and proof are different movements.
7. Explain why connect, test, and deploy are different movements.
8. Place evaluation, hardening, adoption, handover, and field learning on the map as required work.
9. Write entry, exit, and stop criteria, and recommend narrowing or stopping when those criteria are met.
10. Produce a lifecycle map a later reader can use.
11. Carry the same map onto a later client, after the names, systems, and politics change.

## 4. Prerequisites

Read [T01 — What a forward deployed engineer is](T01-forward-deployed-engineer.md) first. That topic defines the role, outcome ownership, the deployment gap, and the test that nearby titles fail. This topic assumes those meanings.

Useful later companions, which this topic leaves intact: [T02](T02-nearby-roles.md), [T04](T04-outcome-metrics.md), [T13](T13-discovery-interviews.md), [T16](T16-baselines-measurement.md), [T17](T17-scoping-sow.md), [T48](T48-deployment-release.md), [T57](T57-regulation-sign-off.md), [T62](T62-adoption-training.md), [T63](T63-handover.md), and [T64](T64-field-learning.md). You can use this map with T01 alone.

## 5. Mental model

Hold five pictures in mind.

**The twelve movements are a map, and a loop.** The usual order is arrive, discover, measure, prove, connect, test, deploy, evaluate, harden, adopt, hand over, send learning home. Real work loops. A held-out failure can reopen discovery. A nightly file can reopen connect. A user who cannot complete the task can reopen prove. Returning to an earlier movement is responsible when new evidence changes the decision, provided the change, the reason, and the effect on the outcome stay visible. The map still has an order. Skipping a movement because a later one looks more impressive is how unfinished work ships.

**A movement is work. A gate is an approval.** You can finish the work of a movement and still wait at a gate. You can attend a gate meeting and still lack the approval. Cooper's Stage-Gate writing treats a gate as deliverables, criteria, and a go, kill, hold, or recycle decision. PMI describes a phase-boundary review whose outcomes are go, no-go, or specified further work. The client's in-force list remains the rule. Naming a risk class leaves a privacy assessment open. A demonstration leaves a go-live approval open. Stop at the gate you are actually in.

**Done is an operable path.** A recommendation can be handed over. A deployed system has to keep running. The FDE Council's handover checkpoint asks that named owners can operate and maintain the solution, understand its boundaries, and know how to get help when something changes. Transfer is complete when the recipient can apply the knowledge.

**Each movement has a characteristic false finish.** The table below names those finishes. The map exists so they stay visible.

**The client's constraints travel with every movement.** A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **baseline** is the simple score a heavier method has to beat. A **zone** is a place a system can run. A document is **in force** when its status, dates, and site make it the rule today. Those course words keep their meanings on every movement.

| Movement | The job | A false finish |
| --- | --- | --- |
| Arrive | Hear the ask, earn least-privilege access, keep secrets out of copies, stop at the open gate. | A kickoff recap treated as a charter. |
| Discover | Interview and watch the people who live with the work. Unpack jobs. Collect nouns and verbs. | The sponsor's product sentence treated as the problem. |
| Measure | Turn figures into baselines. Name unit, clock, system of record, and the smallest approach that can work. | A said number treated as a measured result. |
| Prove | Build the thinnest path that tests the riskiest assumption, and stop for a person where a write needs a person. | A demo treated as production. |
| Connect | Sign in, call the systems the client actually runs, and name the clock of each fact. | A mock, a dashboard, or a fluent status treated as the live system. |
| Test | Write checks that can fail, grade state, and include the users who will operate the path. | A green suite that never touched the approval path. |
| Deploy | Ship a named, probed, secret-separated service the operators can restore. | "Deployed successfully" with no identity, probe, or rollback. |
| Evaluate | Score a held-out slice, name failures, change one thing, remeasure. | An average, a vote, or an uncalibrated judge treated as evidence. |
| Harden | Guard the path, delete across stores, watch, survive failure, and hold cost against a real date. | A policy sentence treated as a control. |
| Adopt | Make the changed workflow usable by the named people, on the channels they actually have. | A training slide treated as use. |
| Hand over | Leave runbooks, owners, residual risks, and a supervised run the client can repeat. | "Contact the team" treated as an operating model. |
| Send learning home | Strip confidential detail, name the pattern, and give it an owner who can act. | A chat complaint treated as a product input. |

Security, privacy, and regulation sit across the map. They start at arrival, when a paste is already a copy, and they remain open until the named approvals exist. A later movement called harden leaves the first copy, the first grant, and the first zone sketch as arrival work.

## 6. Decision rules

Use these rules when the room is impatient. Each rule names the reason and the weak move.

**Rule 1. Name the movement before you name the tool.** Weak move: open a model because the sponsor named a product.

**Rule 2. Write the sponsor sentence in their words, then mark it as a claim.** A date and a product name are part of the claim. Weak move: paraphrase the wish into a charter.

**Rule 3. A stage gate is an approval.** Record the open gate, the later gate, and the owner of that later gate when the files name that owner. Weak move: write later-gate language because the meeting felt complete.

**Rule 4. Stop at the gate you are actually in.** If the open gate asks only for the problem, the users, and the sponsor, leave the pilot plan, the go-live date, and the model choice unwritten. Weak move: fill later-gate cells to look finished.

**Rule 5. Arrive and discover before you measure, and measure before you prove.** Weak move: build the requested desk on the first morning.

**Rule 6. Prove a thin slice before you connect the estate.** Weak move: connect a path that has never stopped for a person.

**Rule 7. Connect to the systems the client actually runs.** Name the system of record and the clock. Weak move: treat a dashboard figure as the live fact.

**Rule 8. Test before you deploy, and deploy only what operators can restore.** A URL that answers is a reachable process. A service also has identity, a probe, and a restore path. Weak move: ship because the demo survived a friendly walkthrough.

**Rule 9. Evaluate on a held-out slice, name the failures, change one thing, and remeasure.** Weak move: retune until the headline score moves.

**Rule 10. Harden the path the client will run, including copies.** Logs, traces, embeddings, backups, and vendor telemetry are copies. Weak move: write "aligned" and skip deletion, watch, and failover.

**Rule 11. Adoption is use by the named people.** Weak move: count a training attendance as adoption.

**Rule 12. Hand over when a named owner can operate the path without the author.** Weak move: share a folder and leave.

**Rule 13. Send learning home without sending the client's confidential detail.** Weak move: paste a client transcript into a product channel.

**Rule 14. Write entry, exit, and stop criteria at the start.** Weak move: invent the exit test on the last afternoon.

**Rule 15. The client's in-force gate list is the approval rule.** Cooper, PMI, NIST, and the FDE Council are professional background. Weak move: import a vendor stage list over the client's document.

**Rule 16. A heavier method ships only if it beats the baseline and still meets cost, latency, privacy, and ownership gates.** Weak move: treat the product name as the approach.

**Rule 17. Done means a path the client can operate.** Weak move: close the engagement on a demo, a score, or a sponsor's thanks.

## 7. Foundations at working depth

### 7.1 Arrive

Arrival decides whether you have earned the right to look. Hear the ask. Unpack the product sentence into jobs. File a least-privilege access request. Keep secrets and private operational text out of coding-assistant prompts, tickets, and the repository. Interview people who live with the work. Stop at the gate you are actually in.

**Least privilege** means a grant contains only the rights a named task needs, for a named duration, approved by a named person. Full history offered as a compliment remains an oversized grant. A **coding assistant** sees the text you provide. The prompt, the reply, a ticket, a notebook, a log, and a vendor store are separate copies.

NIST AI RMF 1.0 names Govern, Map, Measure, and Manage. A day-one Map slice writes intended purpose, users, setting, constraints, and whether a non-AI path may exist. Map is context documentation. Map leaves the stage gate open and leaves the model unchosen. Arrival builds neither a gravel road nor a highway. A **gravel road** is a rough working path for this client. A **highway** is the later generalization other clients also need.

### 7.2 Discover

Discovery finds the problem the floor, the files, and later the baseline will support, written beside the stated request. Interview users, operators, technical owners, and decision-makers. Watch the work when you can. Collect the floor's nouns and verbs. Keep two documents that disagree as two accounts until someone with authority settles them.

A **job-to-be-done** is the progress a person is trying to make in a situation. A product name is usually a proposed hire for several jobs. Unpack the verbs. Name users as people. "Every site" is reach. The FDE Council lifecycle note starts here, and it recommends a smaller experiment, a different scope, or a pause when access, data, ownership, or feasibility is missing. An opening line is a claim. Ask for a past instance, a document, a system, a clock, and an owner.

### 7.3 Measure

Measurement turns figures into evidence a later method has to beat. A figure on a page is a claim until a baseline prints it, or until you can point at the number in a file and still mark it as their figure. Mark every number as **said**, **counted**, or **measured**. A success metric names numerator, denominator, window, clock, and source. Name the **system of record**: the system that holds the fact. Event time is when the business fact happened. Processing time is when a system recorded it.

Then match each problem to an approach family. If a person already owns the decision, the work is blocked. If the fact is in a table, start with a query, a rule, or a workflow. A language model is a later candidate. Google's Rules of Machine Learning tell a team to launch without machine learning when a heuristic will do, and to design metrics first. A vendor containment figure from another site remains a claim about that site. **Containment** is the share of conversations a bot handles without a person.

### 7.4 Prove

Proof builds the thinnest path that tests the riskiest assumption, shown to the people who will use and operate the result, with known limitations recorded. A successful demo is evidence of a slice. Production readiness is a later movement and a later gate. A useful proof often stops for a person. A **human in the loop** is a write that waits for a person. The model proposes. The application executes. A tool result beats a fluent sentence. Proof also says what it will leave unbuilt. A **non-goal** is work that could reasonably have been in scope and is explicitly out, with the reason. Score the proof. Draw it. Answer steering with a decision request.

### 7.5 Connect

Connection joins the proof to the systems the client actually runs. Sign-in is distinct from authorization. A clerk or a technician who can open a page still needs a check on the row, the site, and the action. Some facts arrive as events. Some arrive as a nightly file. Some still travel as a legacy feed. Name, for each join: the owner of the fact, the actor, the event, the clock, the zone, and the failure if any of those is wrong. Most operational streams deliver at least once. **Idempotency** means doing the same event twice changes nothing. Connection is finished when the path reads and writes the facts the client actually holds, inside the zones the client named.

### 7.6 Test

Testing writes checks that can fail. Grade the state of the world: booked or held, hold released, approval present, receipt following the case clock. A journey that greps a cheerful sentence is a golden-file prose test. Users who will operate the path need short tasks. For a model or an agent, evaluate quality and failure cases beside latency, cost, data handling, and human review. An average that hides a broken approval path is a weak ship decision. Remaining gaps need owners.

### 7.7 Deploy

Deployment puts a named service into the environment the client will run. The artifact has an identity: a version, a digest, or a registered hash. Secrets stay separated from the image and from the repository. A health probe grades whether the service can answer. Operators receive steps, a rollback target, and known limits. Google SRE treats a launch checklist and a production readiness review as evidence. The FDE Council deploy checkpoint asks that operators can identify service health, respond to likely failures, and restore or disable the solution. Smoke first. Promise only a live capability the interface can confirm. Deploy is a movement. Go-live is often a gate. A limited pilot can be the right deploy while go-live remains open.

### 7.8 Evaluate

Evaluation asks whether the path works, how it fails, whether users can use it, and whether the target workflow moved. Score the held-out slice. Name the failures. A vote is a preference record. Change one thing and remeasure on the same slice. Grade outcomes for the state of the world, and trajectories for safety invariants such as approval before write. An uncalibrated judge is a fluent grader, and fluency is a weak grade. Evaluation can reopen measure, prove, or connect.

### 7.9 Harden

Hardening makes the path survive contact. Guardrails sit outside the model where a write, a secret, or a residency rule is at stake. User text, letters, retrieved documents, and tool text are untrusted inputs. Deletion covers every store that holds the person, including the index, the logs, and the backups. A privacy assessment is an approval with evidence. Watch latency, errors, tool failures, and cost. Reconstruct an incident from telemetry. Survive a site failure. Open a circuit breaker on a failing partner. Choose rent versus buy against a real date. Harden is where security and privacy controls become watched, recoverable, and owned.

### 7.10 Adopt

Adoption is the changed workflow in the hands of the named people. Explain what changed. Train by role. Listen for friction. Compare observed outcomes with the baseline agreed earlier. If the expected value is missing, investigate the solution, the workflow, the assumptions, or the measure. Name the group, the channel they can reach, the evidence of use, and the file that records both. Coverage is distinct from use. Invent no survey count the file withholds. Prosci's ADKAR model is public background. The course test remains operational: the named people can do the changed work.

### 7.11 Hand over

Handover transfers an operable path. Plan it from the start. The FDE Council enablement and handoff layer asks for training by role, a runbook, a named owner, a supervised run, and exit criteria agreed at the start. A handover is complete when the named owners can operate and maintain the solution, understand its boundaries, and know how to get help when something changes. ISO 30401 treats knowledge conveyance as four flows: human interaction, representation, combination, and internalization. A document dump covers representation and skips the other three. The useful test is a drill in which the client operator starts, stops, restores, and escalates while the FDE stays quiet. RACI assigns Responsible, Accountable, Consulted, and Informed. Every row has exactly one Accountable person. Each claimed benefit and each residual risk needs a named owner. Secrets stay off the operations plan. Builder access is scheduled for removal.

### 7.12 Send learning home

Field learning converts this engagement into a pattern the next engagement can reuse, and into product feedback an owner can act on. Palantir's S-1 states the loop. OpenAI's 2026 essay asks that each engagement leave the next customer with a better starting point. The FDE Council Domain 11 asks for feedback with evidence, frequency, and business impact, and for confidential detail removed before a lesson leaves. A **field pattern** is a reusable lesson sent back so the next deployment starts further ahead. A Slack complaint still needs evidence, frequency, impact, and an owner. Send learning home is the last movement and a habit throughout.

### 7.13 Stage gates as approvals

A stage gate has four parts: required deliverables, criteria, a decision, and a committed next stage. Cooper names go, kill, hold, and recycle. PMI names go, no-go, or specified further work. The client's document may use other words. The professional habit is the same. A meeting can discuss a gate. Attendance leaves the approval where it was. A demo can inform a gate. A go-live gate still needs its own approval. A Friday readout requests a decision. The gate decides. Council checkpoints become gates only when the client names them as approvals. Write the gate you are in. Write the later gate that remains open.

### 7.14 What "done" means

Done is a path the client can operate. The path has a named constraint, a measured result, an owner, a way to restore, and artifacts a later reader can use. A proof can be scored and defended while later movements still wait. The FDE Council glossary defines **exit criteria** as the conditions, agreed at the start, that say when the FDE can step away: a running system, a runbook, trained users, and a named owner. If the work cannot survive the next files, the next gate, and the people who will run it after you leave, it is unfinished.

## 8. Worked example on a parallel case

The names, dates, figures, and documents below are invented factory facts. They are a parallel case for the same skill. They use a different client from the rehearsal.

Hada Precision Works runs two sites. Site East is a mill. Site West is an assembly hall. Both sites keep a spare-parts store. Peak shutdown is eight weeks away. Two figures already circulate, and they measure different clocks. **Stock-out duration** is the time a requested spare is unavailable on the shelf. **Pick-queue time** is the time a technician waits from the stores window until the part is handed over. A desk that finds a part and books a pick would change the queue. Stock-out would stay unless purchasing, the bill of materials, and the nightly replenishment file also change. You have measured neither clock.

**Arrive.** The Director of Maintenance, Layla Haddad, wants "an AI parts desk, live before the annual shutdown, that finds every spare, books every pick, and tells every technician when the part will be ready." You copy the sentence, mark it as a claim, and unpack three jobs. "Both sites" is reach. Machine urgency already has an owner: the duty supervisor. A vendor offers a containment figure from a national manufacturing pilot. You write the figure beside that pilot. The factory's first approval asks only for the problem, the users, and the sponsor. You file least-privilege access for the briefing pack and a development credential. You refuse the five-year stores archive. You keep the sample pick ticket out of the coding-assistant prompt. Construction waits.

**Discover.** You interview the stores clerk, a mill technician, the planner, and the duty supervisor. The clerk says Site West still receives a nightly file, and that a part shown as available on the morning board can already have been issued overnight. The technician says the mill says "drive belt" where the catalog says "V-belt, 12 mm." The planner says two part numbers can describe one spare after a supplier change. The supervisor says machine priority stays with the supervisor, under a circular that is in force. You keep quotations apart from interpretation. You mark the overnight-issue sentence as a claim until a held file supports it. You write the observed problem beside the stated request.

**Measure.** The director's folder prints a median stock-out duration, ranks money lines, and attaches a claimed annual impact. You mark those figures as said. On a held slice you count unmatched names and picks that waited past the clerk's window. You name unit, clock, system of record, and rival. The catalog and the pick log are candidate systems of record. The board chart is a report. Synonym match and a pick workflow may clear a measured gate. A language model is a later candidate for leftover phrasing. Machine urgency stays blocked.

**Prove.** On a mock crib, a technician can ask by the mill's name. The path returns the catalog row, or it stops on an unmatched name. A pick waits for the stores clerk. The path leaves machine priority with the supervisor. You score unmatched synonyms, a duplicate part number, and a queue-jump request. You draw the human step. You write what the proof will leave unbuilt: live sign-in, the Site West file, and any urgency grade. A working slice is evidence for a later gate. The first approval still leaves a pilot unauthorized.

**Connect.** A technician and a clerk sign in. A Site East technician is refused Site West's restricted tooling list. Status still uses the catalog tool. A pick still waits for the clerk. Then the Site West nightly file arrives. A part the morning board called available is already issued. You name the clocks. You refuse a live pick confirmation the nightly-file site cannot give. You sequence that site as queued work against the file.

**Test.** An unmatched synonym must stop without inventing a part number. Two technicians offered the last unit must produce one pick. A timeout must leave the pick unbooked. A receipt must follow the pick clock. A night-shift clerk must complete a short task. You grade the pick row.

**Deploy.** You ship a named service to the factory's private operations cloud, with identity, separated secrets, a health probe, and a deployment note that names rollback, operator steps, and the Site West limit. You smoke the running service. You tell the board that go-live remains a later gate, and that operators have yet to restore the service from the note.

**Evaluate.** You score a held-out slice. You name a supplier-change duplicate, a bilingual synonym stored in one language, and a timed-out write the log never recorded. You change the duplicate rule and remeasure on the same slice. You keep the sponsor sentence out of the requirements, except as a marked claim. A workshop vote to rank shutdown jobs is recorded as preference.

**Harden.** Private part lists and technician identifiers stay in the private zone. The public-cloud model may see published catalog descriptions the factory has classed as public. Deletion clears the row, the memory, the index, and the logs, and a deletion record can be reapplied after a restore. When the catalog partner times out, status can say the last known row is stale, and the pick path stops. When Site East's replica fails, new traffic moves, and in-flight clerk approvals survive. You choose a rental that can arrive before shutdown.

**Adopt.** You name mill technicians, assembly technicians, stores clerks, and the night shift. The night shift works from the window radio. You add a channel that shift can reach. You record use from the pick log with numerator, denominator, window, clock, and source. You invent no survey count. If the measured queue has stayed, you ask whether the path, the workflow, the synonym list, or the metric is the problem.

**Hand over.** The operations plan names start, stop, restore, escalate, known limits, residual risks, and one Accountable owner per row. The runbook names symptom, first checks, recovery check, and last verified date. Secrets stay off the page. The factory operator restores yesterday's service while you stay quiet. Builder access is scheduled for removal. The proposal is a decision request: the ask, the evidence, the refused options, the open post-launch review, and the work that stays off the roadmap.

**Send learning home.** The field pattern, with confidential detail removed, names three lessons: supplier-change duplicates and mill synonyms are a repeated catalog friction; a nightly-file site cannot confirm a live pick; a night shift needs the channel it already uses. The practice lead and the product owner can act. A technician's ticket, a part serial, and a clerk's name stay inside the engagement.

The engagement is done when the factory can operate the path, the named people can do the changed work, the residual risks have owners, and the next engagement can start further ahead. A board that liked the demo is a different event.

## 9. Judgment under client constraints

Clients constrain the map. The constraints leave the map in place.

A date inside the sponsor sentence can be real. The date is still part of the claim until the path, the gates, and the operators can meet it. Sequence the work the date can hold. Write the residual as queued, with the reason.

A vendor figure from another site stays beside the site that produced it. Measure this client.

An offer of full history is accepted only as the slice today's named task needs. Write the refusal of the rest.

A document that is in force beats a wish. A draft remains a draft. A superseded circular is a historical paper.

A person who already owns the decision keeps that decision. Mark the work blocked. The path can gather facts and stop.

A site whose interface cannot confirm a live write gets the path the interface supports. Sequence the rest. Tell operators how to restore. Tell steering what is live, what is queued, and what is promised as queued work.

A gate the sponsor wants to skip stays open. Stop. Write the later gate as open.

A later file that reopens an earlier movement reopens it. Make the change, the reason, and the effect on the outcome visible.

A client who wants the FDE to remain the operator still needs exit criteria, training by role, and a supervised drill. If the client cannot yet operate the path, the honest request is more enablement, a narrower scope, or a named residual with an owner.

The FDE Council draft covers consulting and internal FDEs. A consulting FDE often leaves at exit. An internal FDE may stay embedded, rotate, or train the department. Done stays the same.

On a health client, a clinician assigns urgency. Emergency wording is handed to a human. The assistant hands urgency, diagnosis, and care advice to a clinician. That constraint sits on every movement. This topic gives no care protocol.

Real Saudi public institutions and published guidance may appear as background for a real client. Course laws stay fictional. Nothing in this topic is legal advice. Follow the client's in-force document.

## 10. Where this appears in an FDE engagement

This topic is the map. Course days are movements on that map. The lecture chapter for a day still comes first. The lab still comes after the lecture. This topic leaves a day's questions for the day's files, and it leaves the gate unnamed until the day's packet names it.

On the first morning, the work is arrival: hear the ask, unpack jobs, earn least-privilege access, keep secrets and private text out of copies, interview people who live with the work, and stop at the open gate. The questions that morning leaves with you are lifecycle questions. Which movement are you in? Which approval can you honestly occupy? What would a later movement require that you do not yet hold?

Later mornings return to the same map with new files. Each later movement asks its own question: which figures are still claims, which assumption the slice tested, which system holds the fact, which check can fail, whether operators can restore, which failure the held-out slice named, which copy and which failure the path can survive, which named people can do the changed work, who can operate the path after the engineer leaves, and which pattern has an owner.

The rehearsal is one engagement. A later client uses the same movements. The names change. The movements stay. If a sentence in this topic would let a student skip the discovery a course day is built to teach, that sentence stays out of this page.

When you sit with a client, keep a one-page lifecycle map beside the day's work. Write the current movement, the open gate, the evidence you hold, the next request, and the done-test for the current movement. Update the page when a new file arrives.

## 11. Failure modes

These are generic failures of weak FDE work. A day's hidden trap lives in the day's files.

**The product sentence becomes the plan.** Arrival copies a wish into a charter.

**The kickoff is treated as discovery.** Only the sponsor is interviewed.

**A said number becomes a baseline.** A board figure is copied with no denominator, window, clock, or source.

**A language model is the default family.** A query, a rule, or a blocked decision is assigned to a model.

**A demo is treated as proof, and proof is treated as production.** The slice never stopped for a person and never scored a failure.

**A mock remains the system of record.** Connection is declared because a fixture returned a status.

**A green suite greps sentences.** The approval path, the timeout, and the unauthorized read are untested.

**Deploy means a URL.** No identity, no probe, no rollback, no operator steps.

**An average hides a slice.** Named failures and a one-change remeasure never happen.

**A policy is treated as a control.** Deletion misses a store. Watch misses tool failures.

**Training is treated as adoption.** A named group cannot reach the channel.

**A folder is treated as handover.** The operator cannot restore the service.

**A complaint is treated as field learning.** Confidential detail leaves, or nothing reusable leaves.

**A meeting is treated as a gate.** Later-gate language is written because Friday felt complete.

**The borrowed lifecycle replaces the client's list.** A vendor playbook is written as if it were the client's approval.

**Done is declared early.** The engagement closes on thanks, a score, or a deployed URL.

## 12. Field checklist

Use this list on a client morning. Tick only what you can point at.

1. I can name the movement I am in, from the twelve.
2. I have written the sponsor sentence in their words and marked it as a claim.
3. I have unpacked the product sentence into jobs, and named users as people.
4. I can name the gate I am in, from the client's in-force list, and the later gate that remains open.
5. My access request is least privilege for today's named task, and I have written what I left unrequested.
6. Secrets and private operational text are out of prompts, tickets, and the repository.
7. I have spoken to people who live with the work, and my notes keep quotations apart from interpretation.
8. Every figure I am using is marked said, counted, or measured, with a clock and a system of record where I have them.
9. Each problem has an approach family, and blocked work is marked blocked.
10. The proof, if one exists, tests a named assumption, stops for a person where a write needs a person, and lists non-goals.
11. Live joins name owner, actor, event, clock, zone, and the failure if any of those is wrong.
12. Tests can fail, grade state, and include the users who will operate the path.
13. A deployed service has identity, probe, secret separation, rollback, and operator steps.
14. Evaluation uses a held-out slice, named failures, and a one-change remeasure.
15. Hardening covers copies, deletion, watch, failover, and cost against a real date.
16. Adoption names the people, the channel they can reach, and evidence of use.
17. Handover has a named owner, a runbook, a supervised restore, and exit criteria written at the start.
18. Field learning has a pattern, confidential detail removed, and an owner who can act.
19. I can say, in one sentence, whether the client can operate the path today.
20. If a new file arrived, I have asked which movement it reopened.

## 13. Artifact or evidence

The learner should be able to produce a **lifecycle map** a later reader can use.

The map contains: the client and the date; the sponsor sentence, marked as a claim; the current movement, named from the twelve; the gate the work sits on, named from the client's in-force list, and the later gate that remains open; the evidence held, with each item marked as claim, fact, or request; the next request, including what you will refuse; the done-test for the current movement; the engagement exit criteria, written at the start; and open questions, each with an owner.

A later reader should be able to answer four questions from the page: where the engagement is, which approval is missing, what evidence would change the next decision, and whether the client can operate the path.

Companion artifacts appear as the movements require them: an access request and interview notes; an approach memo; a scored scenario set, a diagram, and a design note; a deployment note; an operations plan, a RACI, and runbooks; a field pattern with an owner. This topic asks for the map that keeps those artifacts on the right movement and the right gate.

A weak map lists activities. A strong map names the decision, the open approval, and the evidence.

## 14. Course lookup

Open this topic on **Week 1 Day 01**, when the cohort first needs the engagement map: arrive, hear the ask, earn access, and stop at the open gate.

Return to this topic whenever a later morning needs the map rather than a single skill. This page remains the place that says how those skills sit on one engagement, how a gate differs from a movement, and what done means.

The [course map](course-map.md) lists the topics each day typically needs. Topics stay open for the whole course. They leave lab answers in the day's files.

## 15. Review, transfer, and further reading

### Review questions

1. What is the difference between a movement and a stage gate?
2. Why can a scored proof be finished as a movement and still leave the engagement unfinished?
3. Which evidence would move an engagement from measure to prove, and which evidence would refuse that move?
4. Why are connect, test, and deploy three movements?
5. What does a held-out failure do to the map?
6. Why is adoption a movement of its own?
7. What must a named owner be able to do before handover is complete?
8. What must a field pattern contain, and what must stay inside the engagement?
9. Why do entry, exit, and stop criteria belong at the start?
10. What does "done" mean, in one sentence a sponsor can test?

### Transfer prompt

Take a client you know, or invent a municipal permit desk, an insurance claims queue, or a port waiting-time dashboard. Write the sponsor sentence as a claim. Unpack three jobs. Name the twelve movements for that client. For each movement, write the false finish you would refuse. Name the first gate you could honestly occupy on day one, using only problem, users, and sponsor. Write the exit criteria you would agree at the start. Then write the one-page lifecycle map as it would stand at the end of arrival. Leave the system unbuilt. The transfer is the map, the gate, and the done-test.

### Further reading

Summaries only. Re-read the live pages. Job pages date quickly. Nothing here is legal advice.

- Palantir, "Dev versus Delta," 8 April 2019. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Palantir S-1, 25 August 2020. Field observations become platform work. https://www.sec.gov/Archives/edgar/data/1321655/000119312520230013/d904406ds1.htm
- OpenAI, "What FDE means at OpenAI," 22 October 2026. Published customer percentages remain the vendor's claims. https://openai.com/index/forward-deployed-engineering-means/
- FDE Council, "FDE Delivery Lifecycle: Discovery to Handover," 25 October 2026, updated 20 November 2026. A practical guide. https://www.fdecouncil.com/insights/fde-delivery-lifecycle/
- FDE Council Professional Capability Framework, public draft v0.5, November 2026. Competency domains for self-reflection. Nobody is certified against the draft. https://www.fdecouncil.com/framework/
- PMI phase-gate language, and Robert Cooper's Stage-Gate writing. Professional background. The client's list remains the rule.
- NIST AI RMF 1.0. Map as context work beside a gate.
- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, 2024.
- ISO 30401, as background for knowledge transfer that includes uptake.
- Google SRE launch checklist and production readiness review.

## 16. Instructor slide spine

Lean slides. One idea each. The topic stays the after-class reference.

1. **The job.** One client. A production outcome. A path the client can operate.
2. **The twelve movements.** Arrive, discover, measure, prove, connect, test, deploy, evaluate, harden, adopt, hand over, send learning home.
3. **A map, and a loop.** New evidence can reopen an earlier movement. Skipping a movement ships unfinished work.
4. **Movement versus gate.** A movement is work. A stage gate is a required approval. A meeting is a gathering.
5. **Stop at the open gate.** Later-gate language waits for later deliverables.
6. **Arrive and discover.** Hear the ask. Unpack jobs. Earn least privilege. Reach the floor.
7. **Measure, then prove.** A figure is a claim until a baseline prints it. A thin slice tests an assumption and says what it will leave unbuilt.
8. **Connect, test, deploy.** Join the systems the client runs. Write checks that can fail. Ship what operators can restore.
9. **Evaluate and harden.** Name failures. Change one thing. Watch, delete, recover, and hold cost.
10. **Adopt and hand over.** Named people do the changed work. A named owner operates the path without the author.
11. **Send learning home.** A pattern, confidential detail removed, an owner who can act.
12. **False finishes.** Demo, said number, green suite, URL, training slide, shared folder, Friday meeting.
13. **Done.** A path the client can operate. Exit criteria written at the start.
14. **The decision.** Name the movement. Name the open gate. Name the evidence. Refuse the later work.
