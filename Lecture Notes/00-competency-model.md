# Competency model

A forward deployed engineer is judged by a client outcome, not by a tool list. This book returns to eight competencies. Each week trains all eight. Each week also puts one or two of them under load.

## The eight competencies

### 1. Discover the real problem

Treat sponsor sentences as claims. Interview the people who do the work. Watch the work when you can. Separate a claim, a request, and a fact. Write the observed problem beside the stated request. A discovery that never reaches the floor learns the org chart's version of the work.

This competency is under load on Week 1 Day 01, Week 1 Day 02, and Week 3 Day 04.

### 2. Choose the smallest approach that can work

Name the decision, the user, the system of record, and the harm of a wrong answer. Prefer a query, a rule, a workflow, a table score, or a seasonal forecast when those families can clear a measured gate. Use extraction, retrieval, a tool call, or an adapter only when the simpler family fails. A language model is a later candidate. It is the wrong first tool when the fact already lives in a table, a document, a live record, or a time series, or when a person already owns the decision.

This competency is under load on Week 1 Day 02 and Week 3 Day 02.

### 3. Build inside identity, data, safety, and residency constraints

Sign-in is not authorization. A row is not a person. Protected health information stays in the zone the cluster allows. A clinician owns urgency. A document that is not in force is not a citation. A field that identifies a patient does not go to the external model.

This competency is under load on Week 2 Day 01, Week 3 Day 01, Week 3 Day 03, and Week 4 Day 01.

### 4. Integrate with the systems the client actually runs

The client rarely has one clean API. Some facts arrive as events. Some arrive as a nightly file. Some still travel as HL7. A dashboard clock can disagree with the warehouse. A consumer ignores a field it does not know. A live booking is not promised where the live API does not exist.

This competency is under load on Week 2 Day 02, Week 2 Day 05, and Week 4 Day 05.

### 5. Evaluate with evidence, slices, and named failures

A baseline is the simple score a heavier method has to beat. A person split is not a row split. A journey test trusts system state, not a fluent sentence. An average can hide a broken approval path. A judge that has not been calibrated can mark a fluent wrong citation as correct. Change one thing, then remeasure.

This competency is under load on Week 1 Day 05, Week 2 Day 03, Week 3 Day 04, and Week 3 Day 05.

### 6. Deploy, observe, and operate

Ship a named, hashed, probed, secret-separated service. Watch latency, errors, tool failures, and cost. CPU is not an AI incident. A cache must drop when the document changes. Chat keeps a reserve when a batch runs. A site failure is not the same event as a partner timeout. Degrade safely.

This competency is under load on Week 2 Day 04 and Week 4 Days 02 to 04.

### 7. Communicate to operators and executives

Operators need steps, owners, and a rollback. Executives need the decision, the evidence, the refused options, and the open gate. A readout is a decision request. A demo tour is not a readout. Claims stay marked as claims. Sources are cited.

This competency is under load on Week 1 Day 05, Week 2 Day 05, Week 3 Day 05, and Week 4 Day 05.

### 8. Leave artifacts the client can run, and patterns the next engagement can reuse

Access requests, interview notes, approach memos, diagrams, design notes, deployment notes, DPIAs, benchmark reports, requirements, operations plans, timelines, runbooks, and proposals are part of the handover. A later reader must be able to act without the author. Field patterns go back so the next deployment starts further ahead. A delighted account with nothing upstream is a failed FDE engagement.

This competency is under load on every Friday readout, and especially on Week 4 Day 05.

## How the weeks load the competencies

| Week | Engagement job | Competencies under the heaviest load |
| --- | --- | --- |
| 1 | Arrive, discover, prove | Discover; choose the smallest approach; communicate |
| 2 | Sign in, connect, test, deploy | Build inside constraints; integrate; evaluate; deploy |
| 3 | Make data and models honest | Build inside constraints; evaluate; choose the approach again |
| 4 | Harden, watch, survive, hand over | Deploy and operate; communicate; leave artifacts |

## What "elite" looks like

An elite FDE is trusted with a high-priority client problem, ships a working path, and leaves the client able to run it. The engineer notices the workaround the analyst no longer sees. The engineer refuses a custom feature when a configuration change solves the real need. The engineer writes the rough path without pretending it is the platform, then helps decide what should be generalized and what should be thrown away. The engineer can brief an executive in outcome language and a staff engineer in failure-mode language. After the engagement, the next customer starts further along.

The 2026 operating-model test is the same test in current language. Who remains accountable after the meeting ends? Does the work run from discovery through production inside the client's systems? Is success adoption and a path the client can run? Does field learning go home? A 2026 title that fails those questions is a nearby role, even when the posting uses the two words.

## What junior FDE work gets wrong

Junior work often arrives with opinions before learning the environment. It takes the requested solution as the problem. It overbuilds a durable system for a one-time cleanup, or underbuilds a temporary script that becomes critical. It retreats into code when a meeting gets tense. It measures success by features shipped. It treats a happy sponsor as the outcome. It fails to send a usable signal home. A Slack complaint is not a product input.

The chapters train the opposite habits: claim versus fact, baseline before model, human step before write, evidence before readout, and handover before departure.
