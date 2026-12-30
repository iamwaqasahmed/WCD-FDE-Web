# T50 — Reliability, failover, and safe degradation

This topic is about **what still works when a site, a replica, or a partner fails**. The decision it trains is: fail over, open the circuit, or degrade, and what evidence would change that choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Reliability** is the property that a promised path keeps doing the work users depend on, including when a component fails. **Failover** moves new traffic to a healthy replica. A **replica** is a copy of the serving process or of the site that can take that traffic. A **circuit breaker** stops calling a failing partner instead of waiting out the timeout. **Degrade** means deciding what still works, and publishing that remainder. A **degradation matrix** is the written table of those remainders.

Three failures look similar in a status meeting. They need different designs.

1. **Site or replica failure.** The place or the copy that was serving is gone. New traffic moves to a healthy replica. In-flight work resumes from a durable store the surviving site can reach.
2. **Partner timeout.** A dependency is slow or silent. The booking or write path stops waiting. The breaker opens. Status reads may continue. The user sentence stays true.
3. **Capacity that cannot arrive in time.** A purchase misses a published date. That is a procurement decision. [T51](T51-cost-capacity.md) carries rent versus buy. This topic keeps it from being treated as a site failure.

The decision this topic trains has four parts.

1. **What to do.** Name replicas and sites. Fail over new traffic. Preserve in-flight approvals in a durable workflow store. Open the breaker on a failing partner. Publish what still works. Confirm the serving identity after the move matches the register. Write the degradation matrix.
2. **What to refuse.** A booking path that waits out a partner timeout. In-flight approvals held only in process memory. Readiness that fails because a partner is slow. A site marked down because a partner timed out. A hedge that writes twice. A public accelerator used to escape a private-zone rule during a drill. A claim that "the second site is ready" with no drill.
3. **What evidence would change the decision.** A drill that names the serving replica after the move. A workflow store reachable and current enough from the surviving site. A breaker that opened on the partner and left status reads up. A registered hash on the replica that came up. A written degradation matrix the desk can read.
4. **What weak work looks like.** Restarting the killed process on a site the drill still holds down. Treating partner slowness as site death. Losing coordinator holds that lived in memory. Offering a slot another user already holds.

[T48](T48-deployment-release.md) named the live replica, the probe, and the hash. [T40](T40-events-idempotency.md) named doing the same event twice as a change of nothing. This topic asks what the desk still sees when a named piece of the path is gone.

## 2. Why an FDE needs it

Clients run two sites, partners, and scarce approvals. In-flight work must survive the move. A coordinator who had two approvals open when a site died must find those approvals after the restart. A user who asked for status must not sit behind a booking path that is waiting on a dead partner.

A forward deployed engineer is judged by whether the client can keep a working path when something fails: what the user still sees, who resumes a pending approval, which replica is serving, whether that replica is the registered model, and whether the desk sentence stays true.

The combined morning is the usual field shape. A site dies. A partner is slow. A purchase cannot meet a published date. Treating them as one outage produces the wrong recovery. Site death needs a move of new traffic onto a healthy replica, a resume of durable work, and a check that the serving identity matches the register row. Partner timeout needs a stop on calling the partner, a fallback the design already named, and a user sentence that still tells the truth. A purchase that misses the date needs a procurement decision against that date, against residency, and against total cost. [T51](T51-cost-capacity.md) carries that third decision.

Google SRE treats overload and failure as operating conditions, not as surprises. See https://sre.google/sre-book/handling-overload/. The circuit-breaker pattern, widely taught from Michael Nygard's *Release It!*, stops a caller from waiting on a dependency that is already failing. This topic teaches the defensive operating use: open the breaker, degrade, publish the remainder.

Week 4 asks the cohort to survive a site failure, a partner timeout, and a real date. The day's chapters carry that day's procedure. This topic carries the transferable reliability decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define replica, site, failover, circuit breaker, degrade, degradation matrix, RTO, RPO, and workflow store, and state when to fail over, when to open the circuit, when to degrade, and what evidence would change the choice.
2. Separate site failure, replica failure, partner timeout, and a missed procurement date.
3. Fail over new traffic to a healthy replica, and confirm the serving hash after the move.
4. Keep in-flight approvals in a durable store the surviving site can reach.
5. Open a breaker on a failing partner, and keep a write path from waiting out the timeout.
6. Keep readiness about this replica, so a partner timeout does not empty the pool.
7. Write a degradation matrix that says what still works, what waits, and what the user is told.
8. Treat replication lag as a floor on recovery-point, and treat a reachable store as unfinished until the copies are current enough.
9. Refuse a double write, a public-zone escape, and a restart onto a site the drill still holds down.
10. Write a failover note and a degradation matrix a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T48 — Deployment, serving, and release](T48-deployment-release.md). Failover moves traffic onto a named replica. The probe reports the hash. Readiness stays local to the replica. A later drill cannot rescue an unnamed artifact.
- [T40 — Events, retries, and idempotency](T40-events-idempotency.md). A retry of a write must not create a second hold. A failover that replays in-flight work needs the same idempotency the ordinary path already required.

Helpful neighbors: [T11](T11-cloud-containers-cicd.md) for sites and networks; [T49](T49-observability.md) for seeing which replica and which partner failed; [T51](T51-cost-capacity.md) for the date a purchase cannot meet; [T52](T52-incidents-runbooks.md) for the operator steps; [T65](T65-durable-orchestration.md) for workflow stores; [T66](T66-model-serving.md) for cold start after a replica comes up.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold ten objects. They answer different questions.

The **site** is a place: a hall, a region, a cluster. Site A and Site B can each hold replicas. A site death takes every replica in that place.

The **replica** is one serving copy. A process can die while the site remains. A new replica can start on the surviving site. Cold start still applies. [T66](T66-model-serving.md) carries the load wait. Readiness stays failed until the registered hash is loaded.

The **balancer** sends new traffic to healthy replicas. A balancer that never listed Site B cannot fail over to Site B. "The second site exists" is a claim until the balancer and the drill name it.

The **partner** is a dependency the path calls: an eligibility service, a payment rail, a yard system, a records API. A partner timeout is not a site failure.

The **circuit breaker** has three operating states in the usual teaching: closed, when calls proceed; open, when calls stop and the fallback runs; half-open, when a trial call tests recovery. The FDE names the timeout, the open condition, the fallback, and the user sentence.

The **workflow store** holds in-flight work: an approval waiting for a person, a booking waiting for a partner, a job waiting for a retry. Process memory is not that store. A killed process takes memory with it.

The **degradation matrix** lists each dependency, the failure, what still works, what waits, and the sentence the user sees.

**RTO**, recovery time objective, is the time the client allows to restore the promised path. **RPO**, recovery point objective, is the amount of recent work the client allows to lose. Replication lag is a floor on RPO. A store that is reachable and ten minutes behind is not yet inside a one-minute RPO.

**Identity after failover.** The replica that comes up loads the registered hash. A lookalike display name is refused. [T48](T48-deployment-release.md) already required the probe to report the hash.

The chain runs from detection, to a named failure kind, to the matching recovery, to a published remainder, to a drill record. A missing kind produces a recovery aimed at the wrong object.

## 6. Decision rules

**Name replicas and sites.** Write Site A, Site B, and the replicas on each. A second site that the balancer does not list is not a failover target.

**Fail over new traffic.** When a replica or a site is gone, new requests go to a healthy replica. Detection, move, resume, and identity check sit inside a time the drill names.

**Preserve in-flight approvals.** Holds, coordinator queues, and waiting writes live in a durable store. After the move, the surviving site resumes them. A queue that lived in process memory is a lost queue.

**Open the breaker on a failing partner.** Stop calling. Run the named fallback. Do not wait out a long timeout on the booking path. Do not retry without a budget. Retry amplification turns a slow partner into a cascade.

**Publish what still works.** Status may still be readable when booking is not. Hours from a local circular may still be answerable when a partner eligibility check is not. The desk sentence stays true.

**Keep readiness local.** Readiness asks whether this replica can take traffic. A slow partner does not make every replica unready. [T48](T48-deployment-release.md) already stated that rule. This topic uses it so a partner event does not become a site event.

**Confirm identity after the move.** The probe on the surviving replica reports the registered hash. A replica that came up on an unregistered candidate is not a recovered service.

**Do not hedge a write.** Sending the same booking to two replicas "to be safe" can create two holds. Idempotency and a single writer path carry the write. [T40](T40-events-idempotency.md) carries the rule.

**Keep private work in the private zone during failure.** A rented public accelerator that would take private letters off the allowed zone is a refused escape. A wait or a degraded local path is honest.

**Separate the procurement date.** A purchase that cannot arrive before the deadline is a [T51](T51-cost-capacity.md) decision. It is not repaired by restarting a site.

**Drill, then claim.** "The second site is ready" remains a claim until a drill names the serving replica, the resumed work, and the hash.

## 7. Foundations at working depth

Public pages are summarized. Figures the client has not set are not invented here.

### 7.1 What can fail

| Object | Typical failure | Matching recovery |
| --- | --- | --- |
| Process or replica | Crash, hung load, bad hash | Restart or replace the replica; keep the site |
| Site | Hall, cluster, or region gone | Fail over new traffic to the other site |
| Balancer or DNS | Healthy site unlisted | Repair the listing; the site may be idle and unused |
| Partner | Timeout, error, empty required field | Open the breaker; degrade; keep local reads |
| Workflow store | Unreachable or lagging | Do not claim resume; RPO is missed |
| Model identity | Unregistered hash after restart | Refuse traffic; load the register row |
| Capacity date | Hardware cannot arrive in time | Rent or reshape; see T51 |

A pod disruption budget limits a planned drain. It does not keep a site alive. A colleague who cites that budget as proof the site cannot die has named the wrong object.

### 7.2 Load balancing and health

A balancer sends new requests to replicas that readiness reports as ready. After failover, the balancer's membership is the fact. An idle healthy site that is unlisted takes no traffic.

Health has layers. Host health, process health, readiness, and registered hash are different questions. [T48](T48-deployment-release.md) carried the probe. During failover the same probe runs on the replica that comes up. A liveness restart during cold start is a self-inflicted outage. A startup window covers the load.

Session affinity can pin a user to a dead replica. The design names whether affinity exists and how it breaks on failure.

### 7.3 Failover as a timed sequence

Failover is a sequence, not a slogan.

1. Detect that the replica or site is gone.
2. Stop sending new traffic there.
3. Send new traffic to a healthy replica.
4. Resume durable in-flight work from the store the surviving site can reach, at a lag the RPO allows.
5. Confirm the serving hash matches the register.
6. Smoke the desk path.
7. Record the time the drill took.

A restart of the killed process on a site the drill still holds down is not failover. It is a retry of the failed place.

### 7.4 RTO, RPO, and replication lag

RTO is a time-to-restore. RPO is a point-in-time loss. Both are client figures when the client has set them. This topic invents none.

Asynchronous copies can lag. A workflow store that is reachable from Site B and still missing the last approvals has not met the RPO. "The store is reachable" is a weaker fact than "the store is current enough."

Synchronous copies reduce lag and add latency. The design names the trade. Backups are a further floor. A nightly backup is not a failover replica.

### 7.5 Workflow store and in-flight work

An approval that waits for a person is in-flight work. A booking that waits for a partner is in-flight work. Durable orchestration keeps that state outside the process. [T65](T65-durable-orchestration.md) carries the machinery. This topic asks the reliability question: after the process dies, can the surviving site find the work, and is the work current enough.

Idempotency matters on resume. A resume that writes the hold again must not create a second hold. [T40](T40-events-idempotency.md) carries the event rule.

### 7.6 Circuit breaker, timeout, and retry budget

A timeout is a bound on waiting. A retry is a second attempt. A **retry budget** is a bound on how many retries the path may spend. Without a budget, every worker waits, retries, and waits again. Status reads that share the same pool then stall behind booking waits.

The breaker opens when the partner's failures cross the named condition. While open, the path does not call the partner. The fallback runs: queue the write for later, offer a callback, or tell the user that booking waits and status remains. Half-open trials test recovery without flooding a recovering partner.

Jitter on retries keeps workers from retrying in lockstep. Deadline propagation keeps a downstream call from outliving the user's remaining wait. Those are operating details. The decision stays: do not let the booking path wait out a dead partner.

### 7.7 Degradation matrix

A degradation matrix is a table the desk can read.

| Dependency down | Still works | Waits or stops | User sentence |
| --- | --- | --- | --- |
| Partner eligibility | Status reads, published hours | New booking that requires eligibility | Booking waits; status remains available |
| Model replica | Status from the store, human desk | Generated draft | The desk answers; drafts resume when serving returns |
| Site A | Site B paths that are ready | Site A local extras | Named remainder |
| Document feed | Last in-force circular, with a freshness warning if the rule allows | Answers that require this morning's change | Named lag |
| Yard or records tool | Cached public leaflets | Live queue or live status | The live fact is unavailable |

The matrix is written before the drill. A matrix invented during the incident is a hope.

Safe degradation keeps high-stakes writes closed. A booking that requires a partner check does not proceed on a guessed eligibility. A clinician assigns urgency. An assistant does not triage. Degrade never becomes a silent write.

### 7.8 Cascade

A cascade is a failure that spreads. Typical paths: partner timeout fills the worker pool; retries multiply; status shares the pool; readiness fails on the partner; every replica leaves; the site looks dead. The breaker, the retry budget, a separate pool or a reserved slice for status, and local readiness break that path.

After a kill, watch the cascade. A drill that only checks "did the process restart" misses the pool that is still waiting on the partner.

### 7.9 Identity, zone, and capacity after failover

The surviving replica serves the registered hash. The zone map still binds. Private letters stay in the allowed zone. A public model is not a failover target for private fields.

Capacity after failover is often half the previous pool. The live desk may need the reserve [T51](T51-cost-capacity.md) already named. A batch that continues at full rate on the surviving site can starve the desk. The degradation matrix can say that batch waits.

### 7.10 Neighboring topics

[T48](T48-deployment-release.md) carries probe and hash. [T40](T40-events-idempotency.md) carries idempotency. [T49](T49-observability.md) carries the board that shows which object failed. [T51](T51-cost-capacity.md) carries the date. [T52](T52-incidents-runbooks.md) carries the runbook. [T65](T65-durable-orchestration.md) carries the workflow store. [T66](T66-model-serving.md) carries cold start. This topic supplies the failure-kind split those later steps use.

## 8. Worked example on a parallel case

**Red Dune Logistics** is an invented freight operator. A control tower books yard slots for inbound trucks, answers status questions about a shipment, and asks a partner, **BorderClear**, whether a customs hold is clear before a slot is offered. Private shipment files stay on the operator's two-site private cloud, Site A and Site B. A coordinator queue holds slot approvals that have already started. The facts below are invented for Red Dune.

### 8.1 Claims, requests, and facts

The operations lead said, "The second site is ready." That is a claim until a drill names the serving replica.

On the morning of a planned drill, Site A is taken down. Operators see a spinner. The booking path is waiting on BorderClear, which is slow this morning. Status questions sit behind those waits, because the same screen treats every request as a booking. Those observations, once seen, become facts about a mixed incident.

A coordinator had two approvals in flight when Site A died. Those approvals lived in the memory of the killed process. After the restart, the coordinator cannot find them. That is a fact about a missing workflow store.

### 8.2 Separating the three events

The FDE wrote three lines before any repair.

Site A is down. New traffic must move to Site B. The balancer did not list Site B. Site B was healthy and idle.

BorderClear is slow. That is a partner timeout. Readiness on the remaining replicas had been written to check BorderClear, so healthy replicas were leaving the pool.

Finance had already said a graphics-processor purchase takes a long lead time, and a published hours change sits on a date the purchase cannot meet. That is a [T51](T51-cost-capacity.md) decision. It is not repaired by the drill.

### 8.3 Failover

The balancer listed Site B. New status and booking traffic moved to Site B replicas. A replacement process on Site B loaded the registered hash. Readiness stayed failed until the probe reported that hash. Liveness did not restart the replica during the load.

The workflow store was placed outside process memory and replicated to Site B. The two in-flight approvals resumed. A check of replication lag showed the copies were current enough for the RPO the operator had written. "Reachable" was not treated as sufficient.

The probe on Site B reported the registered hash. A lookalike candidate that had been used on a laptop stayed off the surviving site.

### 8.4 Breaker and degradation

The booking path stopped waiting out BorderClear. The breaker opened after the named timeout and failure count. Booking that required a customs-hold check waited, with a desk sentence that said booking waits and status remains available. Status reads continued from the shipment store. Hours from the published circular continued.

Readiness no longer called BorderClear. Healthy replicas stayed in the pool. Retry budget and jitter kept workers from amplifying the partner's slowness. Status reads used a reserved slice so booking waits could not fill the pool.

A proposed hedge that would send the same slot write to two replicas was refused. A proposed escape that would send shipment letters to a rented public accelerator until BorderClear recovered was refused. Private files stayed in the private zone.

### 8.5 Matrix and note

The degradation matrix named BorderClear down, Site A down, model replica down, and feed lag, each with what still works and the user sentence. The failover note named detection, move, resume, hash check, smoke, and drill time. The coordinator found the two approvals. A truck asked for status and received it. Booking waited until BorderClear recovered and the breaker closed after a half-open trial.

The first recovery attempts were recorded as refused: restart on Site A while the drill held it down; mark both sites down because BorderClear was slow; send letters to a public accelerator; hedge the write.

## 9. Judgment under client constraints

"Restart it." "The second site is ready." "Send it to the public model until the partner recovers." Each sentence is a claim or a wish. The drill, the workflow store, the zone map, and the register bind.

**No second site.** If the client has one site, failover is replica failover inside that site, and site death is a restore from backup. Write that limit. Do not invent a second site on a slide.

**Asynchronous lag.** A surviving site that can reach a lagging store has not resumed current work. Name the lag. Wait or declare the RPO missed.

**Partner with no fallback.** If booking cannot proceed without the partner, degrade honestly: booking waits. Do not guess the partner's answer.

**Shared pool.** Status and booking on one pool let a partner timeout starve status. Reserve a slice or separate the pools.

**Purchase versus drill.** Finance owns the date. The FDE writes the trade-off and points to [T51](T51-cost-capacity.md). A drill does not buy hardware.

**Healthcare clients.** When the client is a clinic or a public health body, a clinician assigns urgency, and an assistant hands emergency wording to a human. The assistant does not triage. Degrade may keep a human desk open. It does not let the assistant assign urgency. This worked case is a logistics tower so the reliability path can be worked in full. Course laws stay fictional. Nothing here is legal advice.

Refuse a booking path that waits out a dead partner. Refuse in-flight work in process memory. Refuse readiness that checks the partner. Refuse a public-zone escape. Refuse "ready" with no drill.

## 10. Where this appears in an FDE engagement

Reliability appears when a path must survive a named failure, and again when a drill or an incident mixes several failures into one sentence.

**Discovery.** Ask how many sites exist, which partners the write path calls, where in-flight work lives, and which RTO and RPO the client has set. "We have a second site" is a claim.

**Scoping.** Name failover, breaker, degradation, and the non-goal of a public model for private data during failure.

**Build.** Durable workflow store. Local readiness. Timeouts and retry budgets. Idempotent writes.

**Deploy.** Balancer lists both sites. Probe reports the hash on each replica.

**Drill.** Kill a site. Slow a partner. Confirm resume, hash, and the matrix. Record refused repairs.

**Incident.** Name the failure kind first. Then recover.

**Handover.** An operator can fail over, open the breaker, and read the matrix without the builder.

**Reuse.** Failure-kind table, matrix, and failover note are field patterns.

On the running rehearsal, the same questions appear on a site-drill morning. The day's files hold the client's facts. This topic answers none of those questions.

## 11. Failure modes

**The mixed incident.** Site death, partner timeout, and a missed purchase treated as one outage. The recovery aims at the wrong object.

**The unlisted site.** Site B is healthy and idle. The balancer never listed it.

**The memory queue.** In-flight approvals lived in the process. The kill emptied the coordinator screen.

**The reachable lagging store.** The store answers from Site B. The last approvals have not arrived. Resume is claimed too early.

**The partner wait.** Booking waits out BorderClear. Status sits behind the wait.

**The partner in readiness.** Healthy replicas leave the pool because the partner is slow.

**The retry cascade.** Workers retry without a budget. The pool fills. Status stalls.

**The double write.** A hedge creates two holds for one truck.

**The restart on the dead site.** The drill still holds Site A down. The process is restarted there.

**The lookalike after failover.** The surviving replica loads an unregistered hash.

**The liveness restart during load.** Cold start is treated as a hung process.

**The public-zone escape.** Private letters go to a rented public accelerator during the drill.

**The guessed eligibility.** Booking proceeds without the partner check. The user sentence is no longer true.

**The disruption-budget comfort.** A planned-drain budget is cited as proof the site cannot die.

**The invented matrix.** During the incident, someone promises that "everything still works."

**The batch that starves the surviving desk.** After failover, half the pool remains. Batch continues at full rate.

A weak engineer restarts and hopes. A careful engineer names the failure kind, fails over or opens the breaker, resumes durable work, and publishes what still works.

## 12. Field checklist

1. Name Site A, Site B, and the replicas on each.
2. Confirm the balancer lists every failover target.
3. Confirm in-flight approvals live in a durable workflow store.
4. Confirm the surviving site can reach that store, and that copies are current enough for the RPO.
5. Confirm failover moves new traffic, resumes work, and checks the registered hash.
6. Confirm readiness stays local to the replica and does not call the partner.
7. Name each partner, the timeout, the breaker condition, and the fallback.
8. Confirm the booking path does not wait out a partner timeout.
9. Confirm a retry budget and jitter exist on partner calls.
10. Confirm status reads can continue when booking waits, if the design says so.
11. Write the degradation matrix: dependency, still works, waits, user sentence.
12. Confirm writes are idempotent and are not hedged into two holds.
13. Confirm private fields stay in the allowed zone during failure.
14. Confirm a startup window covers cold start on the surviving replica.
15. Separate a missed procurement date from the drill. Point to T51.
16. Run a drill that kills a site and, separately, slows a partner.
17. Record refused repairs.
18. Write the failover note: detection, move, resume, hash, smoke, time.
19. Name the owner who can run the drill after handover.
20. Record known limits: one site only, asynchronous lag, a partner with no fallback.

## 13. Artifact or evidence

Produce two artifacts a later reader can act from.

**Failover note.**

- **Sites and replicas.** Names, balancer membership, hash after move.
- **Detection.** What signal marks a replica or site gone.
- **Sequence.** Detect, move, resume, identity, smoke.
- **Workflow store.** Place, replication, lag, RPO.
- **Drill record.** What was killed, what served, what resumed, how long it took.
- **Refused repairs.**
- **Owner.**

**Degradation matrix.**

- **Rows.** Each dependency that can fail.
- **Still works.** Paths that continue.
- **Waits or stops.** Paths that close.
- **User sentence.** The true sentence the desk reads.
- **Breaker.** Timeout, open condition, fallback, half-open trial.
- **Zone.** Confirmation that degrade does not move private fields.

Supporting evidence includes a drill log, a probe body from the surviving replica, and a coordinator screen that still shows in-flight approvals. "The second site exists" is supporting color. The artifacts stand on the drill and the matrix.

## 14. Course lookup

Open this topic when a morning uses failover, circuit breakers, degradation, in-flight work, or a site drill.

| Day | Why this topic is on the map |
| --- | --- |
| Week 4 Day 04 | The morning asks the cohort to survive a site failure and a partner timeout. The day's chapters carry that day's procedure. This topic carries the transferable split: fail over, open the circuit, degrade, and keep in-flight work. The procurement date on that morning sits with [T51](T51-cost-capacity.md). |

The [course map](course-map.md) lists the other topics that morning typically needs. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [T48](T48-deployment-release.md) and [T40](T40-events-idempotency.md). Later reading is [T51](T51-cost-capacity.md) and [T52](T52-incidents-runbooks.md).

## 15. Review, transfer, and further reading

### Review questions

1. Why is a partner timeout not a site failure?
2. What still works when the model is down, if status lives in a store?
3. In-flight approvals lived in process memory. What happens on a kill, and where should they have lived?
4. Readiness fails whenever the partner is slow. Which event has been misnamed?
5. "The store is reachable from Site B." Which further fact does RPO still need?
6. A hedge sends the same booking to two replicas. Which rule failed?
7. After failover, the probe reports an unregistered hash. Is the service recovered?
8. Why must private letters stay in the private zone during a partner outage?
9. A purchase cannot arrive before a published date. Which topic owns that decision?
10. Which evidence would change a claim that "the second site is ready"?

### Transfer prompt

Invent a municipal permit desk on a two-site private cloud, with a partner that answers fee-clearance before an inspection slot is offered, and a coordinator queue of in-flight approvals. Write a failover note and a degradation matrix from section 13. Keep applicant files in the private zone. Use a fresh case. Complete the artifacts from this topic, and leave the course lab closed.

### Further reading

- Google SRE, handling overload. https://sre.google/sre-book/handling-overload/
- Google SRE, addressing cascading failures. https://sre.google/sre-book/addressing-cascading-failures/
- Google SRE, emergency response. https://sre.google/sre-book/emergency-response/
- Kubernetes probes. https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/
- Microsoft Azure Architecture Center, circuit breaker pattern. https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker
- Course anchors: [T48](T48-deployment-release.md), [T40](T40-events-idempotency.md), [T49](T49-observability.md), [T51](T51-cost-capacity.md), [T65](T65-durable-orchestration.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Fail over, open the circuit, or degrade.
2. **Three kinds.** Site or replica, partner, procurement date.
3. **Failover sequence.** Detect, move, resume, hash, smoke.
4. **In-flight work.** Durable store. Memory is not a store.
5. **Circuit breaker.** Stop calling. Named fallback. True user sentence.
6. **Readiness is local.** A partner timeout does not empty the pool.
7. **RTO and RPO.** Lag is a floor. Reachable is not current enough.
8. **Degradation matrix.** What still works. What waits. What the user is told.
9. **Refuse.** Double write. Public-zone escape. Restart on the dead site.
10. **Red Dune Logistics.** Site A dies. Site B serves. BorderClear opens the breaker. Status continues.
11. **Cascade.** Retry budget. Reserved status slice.
12. **Failure modes.** Unlisted site, memory queue, mixed incident.
13. **Artifact.** Failover note and degradation matrix.
14. **Neighbors.** T48 probe. T40 idempotency. T51 date. T52 runbook.
