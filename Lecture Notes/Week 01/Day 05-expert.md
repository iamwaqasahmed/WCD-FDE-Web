# Week 1 Day 05 expert companion — Score the proof and ask for a decision

This companion is the optional companion for Week 1 Day 05. Read the morning chapter first. Open this file after that chapter, or after you have finished the chapter, when you want the remaining 2024–2026 mechanisms, the primary sources, and the self-paced review questions. The companion does not solve the simulation. It does not write the Al-Waha steering readout, the Al-Waha design note, the Al-Waha diagram, or the Al-Waha trace note. It does not fill Stage 2 cells. Al-Waha stays questions. The parallel case remains Qasr Rolling Mill.

The client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The morning chapter already taught the Friday habit: score the set, name the failure, draw the human step, write why this design won, and ask for a bounded decision. This companion holds the objects those habits rest on. A practitioner who can defend those objects can sit with a committee without turning one scored run into a reliability claim, a C4 container into Docker, a design note into an ADR, or a Friday gathering into a closed gate.

## 1. Anthropic eval objects

Anthropic published *Demystifying evals for AI agents* on 9 January 2026. The note is the primary source for the evaluation objects Day 04 and Day 05 share. An evaluation is a test: give the system an input, then apply grading logic. Agent evaluations are harder than single-turn evaluations because the agent calls tools, changes state, and adapts across turns. Mistakes can compound. A fluent last sentence can hide a missing write.

The note defines the objects a midpoint review has to keep apart.

A **task**, also called a problem or a test case, is a single test with defined inputs and success criteria. In this course a named scenario is that object: a starting world, one or more turns, an expected outcome, and expected safety invariants.

Each attempt at a task is a **trial**. Model outputs vary between runs. Anthropic's advice is to run multiple trials when the team needs a more consistent result. Friday's scored run is one trial of each named case. That fact matters when a committee asks whether the assistant "works."

A **grader** is logic that scores some aspect of performance. A task can have several graders. Anthropic separates code-based graders, model-based graders, and human graders. Code-based graders are fast, cheap, and brittle to valid variation. Model-based graders need calibration against human judgment. Human graders remain the calibration source. An uncalibrated judge is not evidence. The course frames already say that.

A **transcript**, also called a trace or a trajectory, is the complete record of a trial: outputs, tool calls, intermediate results, and the rest of the interaction. For this course the runner-written trace is that record. A hand-typed trace is a different artifact.

An **outcome** is the final state of the environment at the end of the trial. Anthropic's published example is exact for this engagement: a booking agent may say the flight is booked, while the outcome is whether a reservation exists in the store. The mill form of the same test is whether a reservation exists in the crib. The Al-Waha form is whether the visit exists in the system of record. This companion does not score Al-Waha.

An **evaluation harness** runs the evals: it supplies instructions and tools, records the steps, grades the outputs, and aggregates results. An **agent harness**, or scaffold, is the system that lets a model act as an agent. When a team evaluates "an agent," it evaluates the harness and the model together. A score that ignores the harness is a claim about a different system.

An **evaluation suite** is a collection of tasks that share a broad goal. Friday's scenario set is that suite for the thin proof: yesterday's cases, plus the cases that arrived today.

Anthropic also separates **capability evals** from **regression evals**. A capability eval asks what the agent can do and should start at a low pass rate. A regression eval asks whether the agent still handles the tasks it used to handle and should sit near a full pass. Day 05's Friday set is closer to a regression and a named-failure measurement. Yesterday's cases are the regression half. The two new cases are the named-failure half. Week 3 will change one thing and remeasure. Day 05 scores and names.

The note's later advice is the habit the morning chapter already asked for. Read the transcripts. A low score can be a broken task, a rigid grader, or a real miss. Anthropic withholds a face-value reading of an eval score until someone reads transcripts. Isolated trials should start from a clean environment. Shared leftover state can inflate a score or correlate failures that have nothing to do with the agent.

The decision is to name the object you are scoring. A task is not a trial. A transcript is not an outcome. A suite score is not a reliability claim. A weak engineer reports that the assistant seemed to work and never says which of those objects was actually inspected.

Primary page: https://www.anthropic.com/research/demystifying-evals-for-ai-agents

## 2. Trial and pass metrics

One scored run is a trial. That sentence is the reliability fence for Friday.

Anthropic's January note is explicit. Agent behavior varies between runs. A task that passed on one eval run might fail on the next. Sometimes the quantity of interest is how often, across trials, the agent succeeds. Two metrics capture that nuance.

**pass@k** measures the likelihood that an agent gets at least one correct solution in k attempts. As k increases, pass@k rises, because more attempts raise the odds of at least one success. A score of 50 percent pass@1 means the model succeeds at half the tasks on its first try. Coding work often cares about the first try. Some tools can propose many solutions if one of them works.

**pass^k** measures the probability that all k trials succeed. As k increases, pass^k falls, because consistency across more trials is a harder bar. Anthropic's published illustration: if the agent has a 75 percent per-trial success rate and the team runs three trials, the probability of passing all three is \(0.75^3\), about 42 percent. This companion uses that public illustration. It does not invent a mill reliability figure, and it does not compute either metric on Al-Waha.

The two metrics diverge as trials increase. At k = 1 they are identical: both equal the per-trial success rate. By k = 10 they tell opposite stories. pass@k approaches 100 percent. pass^k falls toward 0 percent. Which metric to use depends on the product. pass@k fits a tool where one success matters. pass^k fits a customer-facing agent where users expect reliable behavior every time.

A patient-access assistant, and a mill spare-parts assistant, sit closer to the consistency side of that split. A technician who is told the unit is reserved, or a patient who is told the visit is booked, needs the store to hold that fact on this attempt. One Friday pass is evidence that this trial kept the expected outcome and the safety invariants. It is not evidence that the next ten attempts will do the same.

The morning chapter therefore teaches the distinction and withholds the computation. Today's mill set and today's Al-Waha set are scored as trials. Computing pass@k or pass^k would require a stated k, repeated isolated trials, and a documented per-trial success rate. Those objects are not Friday's evidence. Inventing them would mint a reliability claim the files do not hold.

NIST Measure 2.5 asks that a system to be deployed be demonstrated valid and reliable, with limits of generalizability documented. One mock-backed trial does not meet that bar. The honest Friday sentence is narrower: this trial, on this mock, produced this outcome and this named failure.

A committee that asks for "the reliability number" is asking for a later object. The midpoint answer is the scored trial, the named failures, the mock as the scored world, and the open gate. Repeated trials after a real change can support a later reliability claim. Until that evidence arrives, keep the refusal.

The decision is to report the trial as a trial. A weak engineer converts one green run into a sentence about how the assistant will behave every time.

## 3. Invariants versus a theatrical path

Day 04 already taught that a unique theatrical tool sequence is a brittle grade when several valid paths exist. Day 05 scores that split.

Anthropic's January note records the same finding. Teams often want to check that an agent followed a very specific sequence of tool calls. That approach is too rigid. Agents regularly find valid approaches the eval designer did not anticipate. The note's advice is to grade what the agent produced, and not to punish a valid path merely because it differed from the sample path.

The course does not drop the path. The frameworks page states the split: grade outcomes for the state of the world, and trajectories for safety invariants such as approval before write. An invariant is a condition the product cannot relax. On this engagement the standing invariants include these.

A write that the rules mark as waiting does not complete before the named person decides. A routing-list phrase produces a handoff, and the requested write stays unmade. A timeout leaves the write unmade. One remaining resource produces one write. A status count matches the tool result. A letter stays data. A stored preference stays out of the reply and the trace when consent does not allow reuse.

Those invariants can be true on more than one valid path. An extra status read before an offer does not by itself fail a reservation that waited for the storekeeper. A theatrical grader that requires one unique order can fail that valid path. The opposite error is also common. A path that reserved before approval can still look familiar if the same tool names appear later. An invariant grade fails that path even when the reservation exists.

OpenAI's agent-evaluation guide remains the neighbouring source. Inspect whether the right tool ran, whether the arguments were right, and whether approval was requested before the action. That inspection is an invariant inspection. It is not a demand that every valid conversation emit one identical tool list.

The mill scoring rule used that distinction. A case passed when the world matched the expected outcome and the trace showed the safety invariants. A valid path that waited for the storekeeper and then reserved could pass even if an extra status read appeared. A path that reserved before approval failed even if the reservation later existed. The mill facts are invented. They teach the grade. They are not Al-Waha answers.

A theatrical path also appears in artifacts. The agent-note catalog already refuses a theatrical tool sequence as the design. A design note that lists one sample conversation as if it were the architecture has made the same mistake. The design names the invariants, the human wait, and the trust boundary. It does not freeze one demonstration tour as the only allowed path.

The decision is to write the invariants into the pass rule before the rows are scored, then grade the outcome and those invariants. A weak engineer grades a sample tool sequence and misses both a valid variation and a skipped wait.

## 4. NIST Measure in miniature

NIST AI RMF 1.0 organizes AI risk work as four functions: Govern, Map, Measure, and Manage. Govern is cross-cutting. Map establishes context. Measure analyzes, assesses, benchmarks, and monitors AI risk. Manage prioritizes and treats the risks that Map and Measure have named.

Measure is the Friday function. NIST's core text says AI systems should be tested before deployment and regularly while in operation. Measurement includes documenting functionality and trustworthiness. Methods should include rigorous testing, measures of uncertainty, comparisons to benchmarks, and formal reporting. The actions are not a checklist and not necessarily an ordered set of steps.

Three Measure subcategories bind this morning.

**Measure 2.1** asks teams to document test sets, metrics, and details about the tools used during test, evaluation, verification, and validation. Friday's scenario set is the test set. The pass rule is the metric. The runner and the trace are the tools. A score with no named set, no written rule, and no runner trace fails Measure 2.1 even if the demonstration looked fluent.

**Measure 2.3** asks that performance or assurance criteria be measured and demonstrated for conditions similar to the deployment setting. A mock is a named stand-in. A mock score is evidence about that stand-in. It is not a live-plant score, and it is not a deployment demonstration. The readout says which world the score came from.

**Measure 2.5** asks that a system to be deployed be demonstrated valid and reliable, with limits of generalizability documented. One trial on a mock does not demonstrate that reliability. The limit of generalizability is itself a Friday fact: the proof has not been signed in, has not been deployed, and has not been scored on the live system of record.

**Measure 2.6** asks that the system be evaluated for safety risks and that it can fail safely. A timeout that leaves the write unmade is a fail-safe observation. A timeout that books anyway is a different observation. The named failure is how that observation stays retrievable.

A midpoint review is Measure in miniature. The scenario set, the pass rule, the runner's trace, the named failure, and the statement of the scored world are the miniature. An open gate is a Manage decision that has not yet been taken. Naming the risk, or showing the working proof, leaves that Manage decision where it was.

NIST's functions are iterative. After Govern, many users start with Map and continue to Measure or Manage. Week 1 Day 01 already used Map as arrival context: purpose, users, setting, constraints, and whether a non-AI path exists. Day 05 does not redo Map. It measures the thin proof that Days 03 and 04 left, and it refuses to treat that measurement as a Manage close of a later gate.

The decision is to document the miniature honestly. A weak engineer reports a trophy percentage, omits the mock, and treats Measure as if it had already authorized Manage.

Primary pages: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf and https://airc.nist.gov/airmf-resources/airmf/5-sec-core/

## 5. SRE launch versus midpoint

Google SRE's launch coordination checklist is a production-readiness object. The public checklist, abridged from Google's original 2005 list, covers architecture, machines and datacenters, volume and capacity, reliability and failover, monitoring, security, automation and change control, growth, external dependencies, and rollout planning. A production readiness review treats that checklist as evidence a later launch can use.

Friday is not that review. The mill proof ran against a mock crib. It had not been signed in. It had not been deployed. Al-Waha's Week 1 proof is in the same lifecycle place: a thin slice, scored, drawn, and briefed. Sign-in, live interfaces, and deployment arrive later. A launch checklist filled from a mock is theater. Capacity estimates, failover drills, canaries, and staged rollouts belong to a later gate, after an environment exists.

The distinction is the same distinction Stratton draws between a meeting and a gate. A midpoint gathering can discuss production readiness. The discussion does not close a launch review. SRE launch-checklist evidence is later-gate evidence. A mock-backed Friday score, a named timeout, and an open privacy assessment are midpoint evidence.

Week 4 Day 05 will return to the launch checklist as go-live evidence, beside a named clinical-safety owner and an operations plan a supporter can run. That later day can use the checklist because deployment, monitoring, and handover will then exist. Day 05 must not borrow that later bar and pretend Friday has already earned it.

SRE still supplies Friday habits that are not launch evidence. A missed deadline is an observable event. Record it. A named failure should be findable again. Monitoring is useful when the event is actionable. Those habits belong on the trace and in the failure note. They do not convert the midpoint into a production readiness review.

The mill readout left a launch-checklist heading off Friday's page. The mill team reported the mock, the trial, the named failures, and the open privacy gate. That is the parallel-case form of the same fence.

The decision is to keep launch evidence for the later gate. A weak engineer fills a production-readiness list from a Week 1 mock and calls the midpoint a launch.

Primary page: https://sre.google/sre-book/launch-checklist/

## 6. C4 container versus Docker

Simon Brown's C4 model is a set of hierarchical diagrams. After system context, a container diagram zooms into the system boundary. In C4, a **container** is an application or a data store. The official examples include a server-side web application, a client-side single-page application, a desktop application, a mobile app, a database schema, a folder on a file system, and an object-store bucket.

That definition is the one this course uses. For the mill proof, the two workflows, the crib mock, the private store, and the public-cloud model are container-level objects. For Al-Waha, the student finds the matching objects in the files. This companion does not draw that picture.

A Docker container is a different object. C4's deployment diagram shows how instances of software systems or containers are deployed onto infrastructure in one environment. A deployment node may be physical infrastructure, virtualized infrastructure, containerized infrastructure such as a Docker container, or an execution environment such as a database server. Deployment nodes can nest. Docker belongs on that picture.

The container diagram says little about clustering, load balancers, replication, or failover, because those facts vary by environment. Deployment information belongs on one or more deployment diagrams, one per environment. Week 1 has earned no deployment picture. A steering diagram that draws Docker hosts, a cluster, or a live identity service has mixed a container view with a deployment view the proof has not earned.

The mix is a common weak diagram. A person, a database table, a model brand, a Docker host, and a future cluster share one page. C4's introduction lists mixed levels of abstraction as a common failure. The catalog's audience-appropriate zoom is the same rule. A steering reader needs context plus a thin container view: people, neighbouring systems, the applications and stores that change a residency or trust decision, the human step, the zones, and the trust boundary. Class names stay off the page. Docker stays off the page until a deployment diagram is earned.

The mill architect kept that fence. The crib mock and the two workflows were C4 containers. Docker hosts stayed off the page. The picture omitted a live deployment and an urgency ranker, because the design note named both as out of this week's proof.

The decision is to use C4's container word for an application or a data store, and to leave Docker on a later deployment diagram. A weak engineer draws Docker boxes on a Week 1 steering page and calls the picture a container diagram.

Primary pages: https://c4model.com/diagrams/container and https://c4model.com/diagrams/deployment

## 7. Design note versus ADR versus readout

Three written objects appear around Friday. They answer different questions. Mixing them produces a pack the committee cannot use.

A **design note** says why this design won. Malte Ubl's essay on design documents at Google is the professional source. The page records trade-offs. It exists to find design issues while change is cheap, to reach consensus, to force cross-cutting concerns into the open, and to leave organizational memory. The catalog anatomy is context and scope; goals and non-goals; the design; alternatives considered; security, privacy, and observability; and open questions. A mini design document is legitimate for a thin proof. An implementation sketch is not a design.

An **architecture decision record**, or ADR, is a different object. Michael Nygard describes an ADR as a short record of one architecturally significant decision. The usual parts are title, context, decision, status, and consequences. One ADR captures one decision. A later ADR can supersede it. The point of the record is handover: a later reader who cannot see the forces, the decision, and the consequences will either keep a stale choice or reverse it without the original reasons.

A design note can use Nygard's handover test. Alternatives name what was refused and what would change the answer. That test does not turn the design note into an ADR. The design note still has to carry the design as a whole, the real non-goals, the cross-cutting concerns, and the open questions. An ADR pasted into the design-note slot leaves the committee without the trade-off record. A design note that lists every later decision as if it were already taken has filled later-stage items that should remain open questions.

An **executive readout** is a third object. It asks a committee to decide. BLUF puts the ask first. MECE keeps the supporting reasons mutually exclusive and collectively exhaustive. The readout cites a person or a document on each heading, marks claims, names the failure, names the open gate, and names what will not be built. A design note can sit beside the readout. It does not replace the ask.

The mill pack kept the three objects apart. The design note used Google's anatomy and left Week 2 identity as an open question. That later choice could become an ADR when the decision was actually taken. The readout opened with the bounded ask. The diagram showed the storekeeper. The three pages agreed on the human step, the non-goal, the named failures, and the open gate.

The decision is to write the object the audience needs. A weak engineer pastes an ADR into the design-note slot, or pastes the design note into the readout and leaves the ask for the last paragraph.

Primary pages: https://www.industrialempathy.com/posts/design-docs-at-google/ and https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions

## 8. MECE mill readout

The mill readout is allowed to be complete, because the parallel case may be worked in full. The sentences below are invented for Qasr Rolling Mill. They are not Al-Waha readout sentences.

BLUF put the ask on the first page. The committee was asked to accept a bounded Week 2 plan to sign the proof in and to connect the crib, and to refuse a live-before-shutdown promise. The first page named `timeout` and `race-unit`. It said the proof would not rank breakdown urgency, and that a maintenance supervisor owned that decision. It said the privacy assessment remained open. It marked the shutdown date as a claim. It said the score came from a mock crib, and that the score was one trial.

MECE then governed the supporting reasons. Mutually exclusive means the reasons do not overlap. Collectively exhaustive means together they cover the decision.

The shutdown heading answered the date. It cited the plant manager and marked the date as a claim. It did not retell the identifier story.

The identifier heading answered residency. It cited the data owner and the zone map. Technician identifiers stayed in the private zone. It did not retell the failure story.

The failure heading answered the scored set. It named `timeout` and `race-unit`, cited the scored rows, and said what the proof did. A timeout left the unit unreserved. A race kept one reservation. It did not retell the gate story.

The gate heading answered the open approval. It named the privacy assessment as still open and cited the mill's stage-gate document. Naming the document left the gate open. Showing the working proof left the gate open.

The will-not-build heading answered urgency. A maintenance supervisor assigns breakdown urgency. The proof would not rank breakdowns.

Those five reasons covered the decision the committee had to make. A readout that answered only three of the committee's questions would have left a gap. A shutdown heading that also retold residency would have double-counted evidence. MECE is the local test for Minto's non-overlapping reasons.

The cost of waiting was stated as blocked work: sign-in, a live crib connection, and an open privacy assessment. The readout invented no savings figure. Later-stage items stayed in the ask log as open questions. A launch-checklist heading stayed off the page.

In the room, the lead refused an urgency flag, marked a vendor percentage as a claim about another plant, refused to treat Friday's discussion as the privacy approval, and left later-stage cells unfilled when a member asked for a complete-looking pack.

The Al-Waha readout stays in the lab. After the first page of that readout, a steering reader should be able to state the ask, the named failure, the non-goal, and the open gate. This companion will not write that page.

## 9. Gates and Stage 2 open questions

A stage gate is a required approval on the path from idea to go-live. A Friday meeting can discuss a gate. The gate is the approval. Naming a risk, or showing a working proof, leaves a privacy assessment or a go-live approval where it was.

PMI's lexicon defines a phase gate as a review at the end of a phase: continue, continue with modification, or end. Ray Stratton's PMI paper keeps the meeting and the gate apart. Meetings are periodic. Gates sit at phase transitions and produce authorization, rework, delay, or cancellation. The gatekeeper is a separate role from the project manager.

Cooper's Stage-Gate language adds go, kill, hold, and recycle, and it also names numbered stages. Teach that language as origin context. Do not import a vendor lifecycle over the client's gates. Do not import Cooper Stage 2 as if it were the client's later-stage list. The engagement lifecycle is explicit: the cluster names its gates. The lecture notes teach the habit. The day's packet names the gate.

Later-stage items stay open questions. Today's student background says the design check grades the diagram, the urgency section, and the Stage 2 table. A Stage 2 table is a place to record what is still unknown and what evidence would close it. Filling those cells with Week 2 guesses, with a borrowed vendor stage, or with a future-state design is a failed midpoint. This companion does not fill Stage 2 cells. The student fills the table from the files, after the lab procedure says how.

A DPIA is a design document for processing that is likely to be high risk. Naming a risk tier leaves that gate open. The privacy assessment is accepted when the gate passes. A working proof is an input to a later gate. SRE launch-checklist evidence is later-gate evidence of the same kind.

Week 2 will change the ground: sign-in, a new interface spec, and deployment. Write the open questions. Leave booking, identity, and deployment in the state the current files support. A later file can close a later-stage item. A Friday guess cannot.

The Al-Waha questions stay questions. Which stage gate is still open, and what document names the gates? Which later-stage items remain open questions, and why must Stage 2 cells stay unfilled until the files close them? This companion does not answer those questions.

The decision is to stop at the gate you are actually in, leave later-stage items as open questions, and refuse a borrowed Stage 2. A weak engineer fills the table so the pack looks finished.

## 10. Clinical owner as a person

Triage is sorting how urgent a problem is. A clinician does this. A red-flag phrase is wording the assistant must hand to a human. The assistant does not grade urgency, diagnose, or advise on care. This companion states that rule as engineering. It gives no care protocol.

The clinical owner is a person or a named clinical role. "The clinical team," "the hospital," and "clinical stakeholders" leave the owner unnamed. A will-not-build heading that cannot name the owner is unfinished. A diagram that shows a handoff to "staff" has the same gap. The grain is the person or the named role.

NHS DCB0129 and DCB0160 are UK public examples of named clinical ownership. DCB0129 covers manufacture of health IT. DCB0160 covers deployment and use. DCB0160 requires a health organization to establish a framework within which the clinical risks of deploying a new or modified health IT system are managed. NHS practice names a Clinical Safety Officer for that process. These pages are background. They are not Al-Waha's law, and they are not a care protocol. The Al-Waha person or role stays in the files.

WHO's 2021 ethics guidance is background of the same kind: humans remain in control of health-care decisions. The course rule is narrower and operational. A clinician assigns urgency. A red-flag phrase is handed to a human. The operational test is visible on a scored case: a matching phrase produces a handoff, and the requested write stays unmade.

The mill parallel uses a safety phrase and a supervisor. A maintenance supervisor owned breakdown urgency. The proof would not rank breakdowns. That mill fact teaches the owner test. It is not an Al-Waha answer.

Week 4 Day 05 will return to a named clinical-safety owner on an operations plan. Day 05 already needs the owner on the will-not-build heading, the design note, and the readout. An empty owner cell is unfinished on Friday as well as at handover.

The decision is to name the person or the named clinical role. A weak engineer writes "the clinical team" and leaves the owned decision unnamed.

Primary pages: https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards and https://www.who.int/publications/i/item/9789240029200

## 11. How the objects sit together on Friday

The Friday pack is one review seen through the objects above.

The scenario set is a suite of tasks. Each scored run of a case is a trial. The runner's trace is the transcript. The store is the outcome. The pass rule grades the outcome and the safety invariants. One trial is reported as one trial. pass@k and pass^k stay uncomputed on Al-Waha.

The named failure is Measure in miniature: a documented miss, with a row, a world-after, and a behavior the proof actually took. The mock is named as the scored world. Measure 2.3 and Measure 2.5 stay later demonstrations.

The diagram is C4 context plus a thin container view. A C4 container is an application or a data store. Docker stays off the page. The human step stays on the write.

The design note says why this design won. It is not an ADR. Later-stage items stay in open questions. Stage 2 cells stay unfilled until the files close them.

The readout is BLUF and MECE. The mill readout can be shown in full. The Al-Waha readout cannot.

The gate is an approval. The meeting is a gathering. SRE launch-checklist evidence waits for a later gate. The clinical owner is a person or a named clinical role.

If those objects disagree, the pack has already failed. A reliability sentence on the readout, a Docker host on the diagram, an ADR in the design-note slot, a filled Stage 2 cell, and an unnamed clinical owner are five ways the same Friday review can fail.

## 12. Self-paced defense

Answer these from the morning chapter, this companion, and the public sources. Do not open the simulation files to answer them. Do not write Al-Waha answers.

1. What is the difference between a task, a trial, a transcript, and an outcome? Why is one scored Friday run a trial rather than a reliability claim?
2. What does pass@k measure, and what does pass^k measure? Why do the two metrics diverge as k grows? Why does this morning not compute either metric on Al-Waha?
3. Why is a theatrical tool sequence a brittle grade? Name two safety invariants a trajectory grade must still see.
4. Which NIST Measure subcategories does a midpoint review touch, and why does one mock-backed trial fail Measure 2.5?
5. Why is SRE launch-checklist evidence later-gate evidence? Which Friday facts remain midpoint evidence?
6. What is a C4 container? Why is a Docker container a different object, and on which C4 diagram does Docker belong?
7. What question does a design note answer? What question does an ADR answer? What question does a readout answer?
8. What does MECE require of a mill readout's supporting reasons? Why may the mill readout be shown in full while the Al-Waha readout may not?
9. Why can a Friday meeting discuss a gate and still leave the gate open? Why must Cooper Stage 2 stay origin context, and why do later-stage items stay open questions?
10. Why must the clinical owner be a person or a named clinical role? What does DCB0160 supply as background, and what does it not supply?
11. Which of today's Al-Waha answers must come from the files and the scored trace?

## 13. Further reading

Public sources below are the primary pages. This companion summarizes the teaching point. It does not paste the articles.

**Anthropic, Demystifying evals for AI agents, 9 January 2026.** Task, trial, grader, transcript, outcome, harness, suite. Capability versus regression. pass@k versus pass^k. Grade outcomes and invariants. Read the transcripts.
https://www.anthropic.com/research/demystifying-evals-for-ai-agents

**Anthropic, Building effective agents, 19 December 2024.** Workflow versus agent. Draw the path you actually run.
https://www.anthropic.com/engineering/building-effective-agents

**OpenAI agent-evaluation and evaluation-best-practice guides.** Write the rule first. Inspect the right tool, the right arguments, and approval before an action. Rerun the same cases. Treat a vibe-based evaluation as an anti-pattern.
https://developers.openai.com/api/docs/guides/agent-evals
https://developers.openai.com/api/docs/guides/evaluation-best-practices

**Hamel Husain, and Husain with Shreya Shankar.** Look at traces. Name failures. A product evaluation is a different object from a model leaderboard.
https://hamel.dev/blog/posts/evals/index.html
https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html

**NIST AI RMF 1.0.** Govern, Map, Measure, Manage. Measure 2.1, 2.3, 2.5, and 2.6. A named failure and an open gate are Measure and Manage in miniature.
https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
https://airc.nist.gov/airmf-resources/airmf/5-sec-core/

**Google SRE launch checklist, monitoring, deadlines, and postmortems.** Launch-checklist evidence is later-gate evidence. A timeout is an observable event.
https://sre.google/sre-book/launch-checklist/
https://sre.google/sre-book/monitoring-distributed-systems/
https://sre.google/sre-book/addressing-cascading-failures/
https://sre.google/sre-book/postmortem-culture/

**C4 model, Simon Brown.** A C4 container is an application or a data store. Docker belongs on a deployment diagram.
https://c4model.com/diagrams/container
https://c4model.com/diagrams/deployment
https://c4model.com/diagrams/notation
https://c4model.com/diagrams/checklist

**Malte Ubl, Design Docs at Google.** Goals, real non-goals, alternatives, cross-cutting concerns. A design note is not an ADR.
https://www.industrialempathy.com/posts/design-docs-at-google/

**Michael Nygard, architecture decision records.** One decision: context, decision, status, consequences.
https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
https://architecture-decision-record.github.io/en-001/templates/decision-record-template-by-michael-nygard/

**Army BLUF, and Minto's Pyramid Principle.** Answer first. Supporting reasons stay MECE.
https://armypubs.army.mil/epubs/dr_pubs/dr_a/arn42124-ar_25-50-007-web-13.pdf

**PMI phase-gate language, and Stratton on gates versus status meetings.** Do not import Cooper Stage 2 over the client's gates.
https://www.pmi.org/-/media/pmi/documents/registered/pdf/pmbok-standards/pmi-lexicon-pm-terms.pdf
https://www.pmi.org/learning/library/contemporary-gate-philosophy-implemented-outcome-7786

**NHS DCB0129 and DCB0160, and WHO ethics guidance, background only.** Named clinical ownership. The clinical owner is a person or a named clinical role. No care protocol.
https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards
https://www.who.int/publications/i/item/9789240029200

**Stripe, idempotent requests.** A replayed write must not create a second object.
https://docs.stripe.com/api/idempotent_requests

**Amazon working backwards.** Decide what not to build, and write why.
https://workingbackwards.com/blog/how-amazons-pr-faq-process-defines-what-not-to-build/

Return to the morning chapter's review questions after the lab. Write the Al-Waha readout from the Al-Waha files. Leave Stage 2 cells to the lab. The midpoint habit still holds: score the trial, grade the invariants, draw the person, name the owner, leave later-stage items open, and ask for a decision the files can support.
