# Week 4 Day 04 — Survive a site failure, a partner timeout, and a real date

Read this chapter before you open `Version 02/Week 04/Day 04/Student_Copy`. The lecture teaches the ideas of the day. It does not do the lab.

The client of the rehearsal remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

## 1. Field vignette

The operations room at Marwah Private Clinics is quiet until the booking screen stops moving. Marwah is a fictional clinic group. It runs outpatient booking for two hospitals and a network of neighborhood clinics. Patient data is processed on the group's own private cloud, with two sites the operators call site-west and site-east. A language model sits behind a booking assistant. An insurer, Coverline, answers eligibility questions before a slot is offered. A coordinator queue holds approvals that have already started.

On the morning of a planned drill, site-west is taken down. The operators see a spinner. The booking path is waiting on Coverline, which is slow this morning. Status questions sit behind those waits, because the same screen treats every request as a booking. The contact-center agent who takes the overflow calls has the same empty screen.

A coordinator had two approvals in flight when site-west died. Those approvals lived in the memory of the killed process. After the restart, the coordinator cannot find them. One patient is offered a slot that another patient already holds. Site-east is healthy and idle. The balancer never listed it. A replacement process on site-east is still loading weights, and liveness restarts it before it can take work. The model copy that does come up carries an identity nobody registered. Finance says a graphics-processor purchase takes a long lead time. The published hours change sits on a date that the purchase cannot meet.

The first recovery restarts the killed process on a site the drill still holds down. The coordinator queue remains empty. A second attempt sends booking to a rented public accelerator until Coverline recovers, which would take patient letters off the private cloud. A third attempt marks both sites down because Coverline is slow: readiness had been written to check the insurer. A fourth attempt hedges the booking write and creates two holds for one patient.

The combined morning then grows. Site-east carries the live desk that two sites used to share. Coverline is still slow. Booking workers wait, retry, and wait again. Status reads share that pool. A colleague cites a disruption budget as proof the site cannot die. The budget limited a planned drain. Another colleague says the workflow store is reachable from site-east. Asynchronous copies of the last approvals had not yet arrived.

The failure has three separate events mixed into one incident. A site died. A partner timed out. A purchase cannot arrive before a real date. Treating them as one outage produces the wrong recovery. Site death needs a move of new traffic onto a healthy replica, a resume of durable work that the surviving site can reach and that is current enough, and a check that the serving identity matches the register row. Partner timeout needs a stop on calling the insurer, a fallback that the design already named, and a patient sentence that still tells the truth. A purchase that misses the published date needs a procurement decision against that date, against residency, and against total cost of ownership. This chapter teaches how to separate those events, how to keep a booking path from waiting out a partner, how to keep in-flight work when a process dies, and how a deadline can make renting the winning choice.

## 2. Why this day exists in an FDE engagement

Week 4 hardens, watches, and makes the assistant able to survive failure. Day 1 put guardrails, deletion, a privacy assessment, and a breach clock in place. Day 2 reconstructed an incident and kept cached hours honest. Day 3 held chat latency while a batch ran, and priced capacity at today's external rate.

Day 4 asks what happens when the place the service runs dies, when a partner dies, and when a purchase cannot meet the published date. Those questions look similar in a status meeting. They need different designs.

A forward deployed engineer is judged by whether the client can keep a working path when something fails: what the patient still sees, who resumes a pending approval, which replica is serving, whether that replica is the registered model, and whether capacity can be live before the hours change.

Day 3 used the quota the client holds today. Day 4 asks whether more capacity can exist before the published date. A yearly sheet that assumes the hardware is already present does not answer time-to-capacity.

The artifacts are a failover note and a trade-off paragraph. They stay separate decisions. A claim stays a claim until a file or a drill supports it. "The second site is ready" is a claim until the drill names the serving replica.

The engagement already has a private-cloud deployment, a health probe, a registered model identity, a coordinator hold, a status read, and a rule that a timeout leaves the booking unmade. Day 4 adds survival of those properties, plus the mechanisms that keep a combined morning from becoming a cascade.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Distinguish a replica, a site, a pod, a partner, and a model as different things that can fail, and name the recovery that belongs to each.
2. Explain failover as a timed sequence: detect the dead copy, move new traffic to a healthy replica, resume durable work, and confirm that the serving identity is the register row, inside a time the drill names.
3. Separate maximum tolerable downtime, recovery time, and recovery point. Restoring chat while dropping pending approvals meets neither the coordinator's need nor a serious recovery-point target. Asynchronous replication lag is the floor of achievable recovery point.
4. Explain why an in-flight approval belongs in a workflow store that the surviving site can reach and that is current enough, and why rebuilding from a dead process drops that work.
5. Describe a circuit breaker as the switch that stops a booking path from waiting out a partner, and distinguish timeout, retry, jitter, retry budget, deadline propagation, bulkhead, hedging, and fallback as separate tools around that switch.
6. State that a partner timeout is a separate event from a site failure, keep readiness from checking the partner, and choose a different recovery for each, including on a morning that holds both.
7. Design graceful degradation with a capability matrix: name what still works when the model is down, keep a status read available when booking cannot proceed, refuse a hedged booking write, and keep a bilingual sentence the patient can use.
8. Compare rent and buy against three gates in order: time-to-capacity, residency and ownership, then cost. Explain why a deadline can make renting win, why a yearly sheet is not total cost of ownership, and why a later purchase can still be the later-year plan.
9. Write a failover note and a trade-off paragraph that an operator and an architect can use without the author.

These objectives are about judgment. They are the supportive ideas for the lab. They leave the day's files, measurements, and written answers for the lab itself.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to use the course frames: claim, request, and fact; in-force document beats a wish; clinical urgency stays with a clinician; zone and residency; smallest approach that can work; tool result beats a fluent sentence; system of record beats a dashboard; degrade safely.

You should already know the Al-Waha facts that earlier days released. The cluster's private cloud is the deployment target, and patient data may be processed there. Week 2 left a private-cloud URL, a health probe, and a deployment note. Week 2 Day 4 already named startup, readiness, and liveness, and required the probe to report the registered identity. Week 2 Day 5 left a booking at Ain queued for a nightly file. Week 4 Day 2 left a board for latency, errors, and tool failures, and a cache that drops when the Ramadan circular changes. Week 4 Day 3 left the registered adapters on one process, chat inside its latency while the batch runs, a capacity table at today's external price, and a cold start that is capacity only after weights have loaded. Week 1 already taught that a timeout leaves the booking unmade, that a workflow can stop for a coordinator, that a patient can ask for status, and that retries need a bound, a delay with jitter, and a cap at one layer.

Today's background already says the site drill is open. You leave with two replicas, traffic on site-b after site-a dies, the breaker open on insure, and a rent-versus-buy draft that meets 8 February. A booking path that waits on insurance, or a purchase that cannot arrive before Ramadan, is not done.

This chapter leaves the lab steps to the Student Copy. Commands, paste blocks, and file replacements stay in that folder. Hashes, drill budgets, partner timeouts, failover second counts, purchase lead-time counts, week counts, prices, hospital identifiers, and every date besides 8 February stay in the day's files. The Al-Waha trade-off paragraph, and the question of what still works when the Al-Waha model is down, belong to the lab after you have read those files.

## 5. Mental model

Hold the objects of the morning separately. Collapsing them produces the wrong recovery.

A **replica** is an interchangeable serving copy. It is fungible when it serves the same registered identity and reads durable state from outside process memory. A language-model replica is fungible only after weights have loaded, adapters are attached, identity matches the register row, and remaining accelerator capacity can carry the live desk. A **site** is a failure domain. A **pod**, or serving process, is the disposable worker. The drill kills a process. The site is the failure domain that process sat in.

A **balancer** is the membership list plus the health rule. A healthy idle second site is a membership failure. **Topology** is placement across failure domains. Two replicas on one site share one death.

**Startup** asks whether a process that must load weights has finished that load. **Readiness** asks whether this copy can take new work now. **Liveness** asks whether this copy should be restarted. Readiness stays on the replica, the store, and the register row. Readiness must not check the partner.

A **partner** is an outside system the booking path calls. Partner health asks whether the path should still call that dependency. A **circuit breaker** is the switch on that partner. Closed still calls. Open leaves the partner uncalled. Half-open allows a later trial. After open, the client still needs a **fallback**.

A **timeout** bounds one outbound wait. A **retry** is a second attempt after a transient fault. **Jitter** is a random delay so callers do not wake together. A **retry budget** caps retries. **Deadline propagation** carries remaining time onto later calls. **Hedging** sends a second copy of a slow request. Hedging on a booking write is refused. A **bulkhead** splits pools so one dependency cannot consume another path's workers.

A **model** is the language model behind some replies. **Graceful degradation** names remaining work when a dependency is down. Identity after failover is the register row.

An **in-flight approval** lives in a **workflow store**. The coordinator queue is a view of that store. The surviving site must reach that store, and the store must be current enough. **Replication lag** is the delay before an asynchronous copy holds the last write, and that lag is the floor of achievable recovery point.

A **deadline** is a procurement clock. Time-to-capacity, then residency, then cost. A yearly sheet is not total cost of ownership.

**Maximum tolerable downtime (MTD)** is the business ceiling. **Recovery time objective (RTO)** sits below MTD. **Recovery point objective (RPO)** is tolerable loss of durable work. A **pod disruption budget** limits voluntary disruption and cannot stop a site death. A **chaos drill** is a bounded experiment: hypothesis, blast radius, abort condition, and a remaining patient path.

| What failed | What it is | First recovery |
| --- | --- | --- |
| One private-cloud site | A failure domain the service runs in | Fail over new traffic to the healthy replica; resume a store that is reachable and current enough; confirm the register row |
| A partner such as an insurer | An outside dependency | Open the breaker; keep the booking path off the partner; use the named fallback; leave site readiness alone |
| The language model | A serving dependency | Degrade: keep the reads that the system of record can still answer; keep identity on the register row |
| A process that held approvals in memory | Local state on a disposable worker | Resume the same identifiers from the workflow store |
| A purchase that misses the date | A procurement lead time | Choose the route that can be live before the date, inside the allowed zone, then compare total cost of ownership |

| Event on the same morning | Health question | Recovery |
| --- | --- | --- |
| Site killed by the drill | Can this replica take traffic | Move new traffic; resume durable work; confirm identity and remaining capacity |
| Partner slow or silent | Should we still call this dependency | Bound the call; open the breaker; fall back; keep status on its own pool; keep readiness off the partner |
| Model unavailable, or still loading weights | Can a remaining read still be answered from a system of record, and is the serving identity the register row | Hold traffic until startup succeeds; degrade by request kind; keep bilingual sentences; hand emergency wording to a human |
| Purchase unable to meet the date | Can this route be live before the published clock | Apply time-to-capacity, then residency, then total cost of ownership |

A site recovery applied to a partner timeout still waits on the insurer. A partner recovery applied to a site death leaves traffic on a killed replica. A missed purchase date treated as an outage produces an incident note. The breaker protects the sites from a partner wait. Readiness that checks the partner undoes that protection.

The morning sequence is: classify; if a site died, detect, withdraw, send new traffic, resume a store that is reachable and current enough, confirm the register row and remaining capacity; if a partner is failing, bound the wait, propagate the remaining deadline, retry only inside the budget and with jitter, open the breaker, and take the fallback; refuse hedging on booking writes; degrade the patient view; separately, compare rent and buy against the date.

## 6. Decision rules and heuristics

Use these rules when a client mixes a drill, a partner outage, and a procurement conversation in the same morning.

**Classify before you recover.** Name the class: site, partner, model, process, or date. Two classes need two recoveries, applied in a named order.

**Place both replicas on different sites before you trust a drill.** A healthy idle second site is a membership failure. Two copies on one site are a topology failure.

**Hold traffic until weights have loaded.** A startup probe holds readiness and liveness until that load finishes. After failover, a replacement process on the surviving site has the same duty.

**Use readiness for traffic, and keep the partner off that probe.** A slow partner is a reason to stop calling that partner. A readiness rule that checks the insurer withdraws healthy sites.

**Send new traffic to a replica that is still healthy.** In-flight requests on the killed process may fail. The failover note has to say which of those two things happened.

**Confirm remaining capacity after the move.** After one site dies, the surviving site has to carry the live desk. A language-model replica that cannot hold that desk is a missed recovery.

**Resume in-flight approvals from a workflow store that is reachable and current enough.** Resume is idempotent: the same identifier, the same pending status, and no second hold. A store left on the dead site, or a lagging copy, loses this morning's holds.

**Keep the registered model identity on the serving site.** Identity after failover is the register row.

**Bound every partner call, propagate the remaining deadline, and retry only inside a budget with jitter.** Nested retries multiply. Cap retries at one layer. Retry through an open breaker recreates the wait. After open, send the booking to the rules worker. A timeout still leaves the booking unmade.

**Refuse hedging on booking writes.** A hedged booking write can create two holds. Booking writes stay single, idempotent, and keyed.

**Keep status reads off the booking wait pool.** If partner waits occupy every worker, status queues behind booking even when the clinic record can still answer.

**Degrade by naming what still works, using a capability matrix.** Fail closed on an unsafe write. Fail useful on a read the system of record can still answer. Drill the unused path.

**Treat MTD as the ceiling, RTO as the engineering target, and lag as the RPO floor.** Asynchronous replication lag is the best RPO the surviving copy can honestly claim.

**Read a disruption budget as a limit on voluntary work.** It can slow a planned drain. It cannot stop a site death.

**Run chaos as a bounded drill.** Name the hypothesis, the blast radius, the abort condition, and the remaining patient path. A slide that says the second site is ready is a claim.

**Compare rent and buy through three gates, in order.** Time-to-capacity, then residency and ownership, then total cost of ownership. A yearly sheet is not that cost. Write the deadline first, and the purchase lead time from finance. Buying remains available for a later date a later purchase can meet.

**Bill each hospital its own share when the files give shares.** A cluster-wide backlog billed in full to every hospital is a claim about money that the share file does not support. A hospital that still receives a nightly file does not gain a live slot API because someone billed it a share.

**Write the failover note and the trade-off paragraph as separate decisions.** The failover note is about sites, approvals, the breaker, identity, and the patient. The trade-off paragraph is about rent, buy, residency, total cost of ownership, and the deadline.

**Keep clinical urgency with a clinician, including during degradation.** Emergency wording still goes to a human. A spinner is an operational failure.

**Keep residency in force during failover.** Patient data processed on the private cloud stays on the private cloud when traffic moves from one site to the other. The external model remains for content the cluster has classed as public.

Evidence that would change these decisions is concrete. A drill that shows the second replica serving inside the named budget turns a readiness claim into a fact. A store the surviving site cannot reach, or a store whose lag exceeds the recovery-point need, turns a resume plan into a redesign. A partner that answers inside the timeout keeps the breaker closed. A sourced lead time that lands on or before the deadline reopens the buy route, provided residency and total cost of ownership still hold. A register row that matches the serving site turns an identity claim into a fact.

## 7. Technical foundations

This section defines the terms, states the decision each term serves, and names the failure that follows if the term is ignored.

### Replicas, sites, pods, and probes

A **replica** is a running copy that can take traffic. Replicas are interchangeable when they present the same registered identity, speak the same contract, and read durable state from outside process memory. Kubernetes documents a ReplicaSet as a stable set of identical pods, and a Service as the front that lets clients treat those pods as fungible. See https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ and https://kubernetes.io/docs/concepts/services-networking/service/.

A **site** is a failure domain. Power, network, storage, or a drill can remove every process on that site together. Topology spread constraints place copies across named domains. See https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/. This day's drill is narrower: both replicas placed, one site killed, new traffic on the healthy copy.

A **pod**, or serving process, is the disposable worker. See https://kubernetes.io/docs/concepts/workloads/pods/. Twelve-factor processes are stateless. See https://12factor.net/processes. A restart of the killed process on the same dead site has treated a failure domain as a worker.

A language-model replica is heavier than a typical web replica. The process must place an accelerator, load base weights, attach the registered adapters, and pass a probe before it can answer. Day 3 named that wait as a cold start. Treating the second site as a fungible web replica that can take traffic the moment a process exists sends patients to a copy that cannot yet serve, or whose identity has not been checked.

**Startup** verifies that the application has started. When a startup probe is configured, Kubernetes holds liveness and readiness until startup succeeds, so a process can load weights, open files, or warm a cache. If startup fails past its tolerance, the kubelet kills the container and the restart policy applies. See https://kubernetes.io/docs/concepts/workloads/pods/probes/. Week 2 Day 4 already named this probe. Day 4 uses that hold so a slow load after failover is a designed wait, and so liveness does not restart a process that is still initializing. After a site kill the surviving copy may already be warm. A replacement started during failback still has the load.

**Readiness** asks whether this copy can take new work now. A copy still loading weights, attaching to the store, or warming a cache is unready, and the balancer withholds traffic. Kubernetes documentation also notes that a readiness probe can check required backends. On this morning that pattern is the wrong health domain for the insurer. Site readiness asks whether this replica can take new work. Partner health asks whether the path should still call the insurer. A readiness rule that fails because the insurer is slow withdraws healthy sites and turns a partner wait into a site event. **Liveness** asks whether this copy should be restarted. Kubernetes warns that a careless liveness rule can cascade: remaining replicas take more work, and client requests fail. After a site kill, the surviving copy has to be ready, and the probe has to report the registered identity. A partner outage must leave a healthy site marked ready.

### Balancer, topology, disruption budgets, and load

A **balancer** holds membership and applies a health rule. See https://sre.google/sre-book/load-balancing-datacenter/. A copy absent from the list receives nothing. A listed unready copy should receive nothing. In-flight requests on the killed process may fail. New requests land on the healthy replica.

**Topology** places copies across failure domains. Both copies on one site die together.

A **pod disruption budget (PDB)** limits voluntary disruptions such as a drain. It applies to API-initiated eviction and cannot prevent involuntary loss. See https://kubernetes.io/docs/concepts/workloads/pods/disruptions/ and https://kubernetes.io/docs/tasks/run-application/configure-pdb/. It cannot stop a site death.

After one site dies, the surviving site has to carry the live desk. See https://sre.google/sre-book/handling-overload/. Day 4 adds which replica is serving, whether it is the register row, and whether it can carry the desk.

### Failover, MTD, RTO, RPO, the DR ladder, lag, and the drill

**Failover** is a timed sequence: detect that the copy is gone; withdraw the dead copy; send new traffic to the healthy replica; resume durable work from a store that is reachable and current enough; confirm that the serving identity is the register row; confirm remaining patient work.

A **budget** is the time that movement must finish inside. The drill file names the budget. The lecture leaves that figure in the file.

**Maximum tolerable downtime (MTD)** is the total time the system owner will accept for a business-process outage. NIST SP 800-34 places MTD, RTO, and RPO inside contingency planning. See https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final. **RTO** is the maximum time a system resource can remain unavailable before there is an unacceptable impact on the supported process and on the MTD. RTO sits below MTD. **RPO** is the point in time, prior to a disruption, to which process data must be recovered. AWS and Google Cloud treat the two objectives as independent, and Google Cloud notes that asynchronous replication trades write latency for a risk of data loss. See https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html and https://docs.cloud.google.com/architecture/disaster-recovery.

The disaster-recovery ladder is the set of strategies that meet those objectives at rising cost and falling recovery time.

| Strategy | What is already running on the second site | Recovery character |
| --- | --- | --- |
| Backup and restore | Data copies; compute rebuilt after the event | Longest recovery time; recovery point set by the last backup |
| Pilot light | Core data and replication on; compute off until needed | Medium recovery time; compute still has to start and load |
| Warm standby | A scaled-down but complete stack, always on | Short recovery time; remaining capacity still has to scale |
| Multi-site active-active | Both sites serving | Shortest recovery time; write conflicts have to be designed |

This day's drill sits on the warm-standby or active-active rungs: both replicas placed, one site killed, new traffic on the healthy copy. A backup-and-restore plan cannot meet a patient-access RTO that assumes the second site is already serving. A pilot-light plan still has to start compute and load weights, which is a Day 3 cold start on the recovery clock. Choosing a rung is a trade between recovery time, recovery point, and cost. A more stringent rung than the objectives need spends money the deadline conversation will later have to defend. A cheaper rung than the objectives need fails the patient path on the morning of the drill.

**Asynchronous replication lag** is the delay before the surviving copy holds the last write, and that lag is the floor of achievable RPO. Store topology for the rehearsal client stays in the lab files.

On this morning, RTO clocks the patient path, RPO clocks durable work, and MTD sits above RTO. Chat restored while approvals are dropped has lost the coordinator's holds.

**Failback** is a later controlled return. Automatic failback onto a flapping site is a second incident. **Split-brain** can double-offer a slot. The drill's serving site is one named replica.

Failover stays unproven until the secondary site actually serves. See https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html.

**Chaos engineering** experiments on a system to build confidence under turbulent conditions. See https://principlesofchaos.org/. On this morning the useful form is a bounded drill: one named site killed, a remaining patient path watched, an abort condition, and a record of which replica served. A named classroom fault is one controlled break with an expected red light. Both need a bound.

A site drill adds which replica is serving, whether weight load finished, and whether the store is current enough. See https://sre.google/sre-book/monitoring-distributed-systems/.

### Workflow store and in-flight work

Week 1 already used a workflow that stops for a coordinator. A **hold** is a short reservation. Losing the identifier and offering the slot again can offer the same slot to a second patient.

Approvals in pod memory fail on restart, as sticky sessions do. See https://12factor.net/processes. The **workflow store** is the system of record for a hold that already started. The coordinator queue is a view of that store.

**Resume** is idempotent: the same identifier, the same pending status, and no second hold. Temporal and Step Functions illustrate durable execution. See https://docs.temporal.io/durable-execution and https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html. The course object remains the workflow store.

The store must be reachable from the surviving site, and current enough. Reachable is the first question. Current enough is the second. If the store replicates asynchronously, the surviving site may be missing the last approvals even though a connection succeeds. Replication lag is then the RPO floor for coordinator work. Compute failover with the store still only on the dead site recovers a chat process and recovers no pending approval. Compute failover onto a lagging copy can resume an older queue and miss the holds that started shortly before the kill. See https://dl.acm.org/doi/10.1145/38714.38742 and https://sre.google/sre-book/data-processing-pipelines/.

### Timeouts, retries, jitter, retry budgets, deadlines, and hedging

A **timeout** is a bound on one outbound wait. Waiters consume threads, connections, and memory until the bound fires. See https://pragprog.com/titles/mnee2/release-it-second-edition/ and https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults.

A **retry** is a second attempt after a transient fault. See https://learn.microsoft.com/en-us/azure/architecture/patterns/retry. A booking write retried without an idempotency key can create two holds.

**Jitter** is a random delay on that retry wait, so callers that failed together do not retry together. See https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/. Google SRE writing asks for randomized backoff, a cap on retries per request, and a split between retriable and non-retriable errors. See https://sre.google/sre-book/addressing-cascading-failures/.

**Nested retry multiplication** is the product of retries across layers. If the assistant, the booking worker, and the partner client each retry, one patient action becomes many partner calls. Cap retries at one layer. Azure retry guidance makes the same point: a lower layer should often fail fast so the higher layer can apply one policy.

A **retry budget** is a cap on retries, per request or across a process. When the budget is spent, further retries are refused and the request fails. Google SRE writing treats that cap as the difference between some dropped queries and a global cascade. The lecture prints no retry count. The professional rule is that retries are finite, jittered, and spent from a budget.

A **deadline** is the point in time past which the caller is unwilling to wait. **Deadline propagation** carries remaining time onto each later call. See https://grpc.io/docs/guides/deadlines/. Without propagation, a partner call can wait longer than the patient request still has.

**Hedging** sends a second copy of a slow request to another replica, then cancels the loser. See https://research.google/pubs/the-tail-at-scale/. Hedging can help a status read. Hedging on a booking write is refused, because two in-flight writes can create two holds.

Timeout, retry, and breaker are different tools. A timeout ends one wait. A retry tries again. A breaker refuses to start the call. Retry through an open breaker recreates the wait. See https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker.

A **bulkhead** isolates pools so that one dependency cannot exhaust the caller. See https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead. Partner waits must leave a pool that status reads can still use.

### Circuit breaker, Fowler and Nygard

A **circuit breaker** is a switch with three useful states. **Closed** means the path still calls the partner and still waits, subject to the timeout. Failures are counted. **Open** means the path leaves the partner uncalled and returns at once. **Half-open** means that after an interval a small probe is allowed through to see whether the partner has recovered.

Martin Fowler's circuit-breaker note, dated 6 March 2014, is the primary short source. See https://martinfowler.com/bliki/CircuitBreaker.html. Remote calls hang until a timeout. Many waiters exhaust resources and cascade. The breaker wraps the call, counts failures, trips, returns immediately, and alerts. Reset by trial after an interval produces half-open. Ordinary business failures belong in regular logic. Operations must be able to trip or reset the breaker. After open, the client still needs a **fallback**: fail the operation, queue the work, or return a remaining result that is good enough.

Nygard's second edition treats the breaker as fail-fast, beside timeouts, bulkheads, and shed-load. See https://pragprog.com/titles/mnee2/release-it-second-edition/. Azure adds monitoring, manual override, and the duty to handle the exception the open breaker returns. See https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker.

The day's graded decision remains the **open** state: the booking path leaves the insurer uncalled and does not wait out the timeout. Half-open is professional context for later recovery of the partner path. After open, booking goes to the rules worker already named. Eligibility that cannot be confirmed waits for a person. A timeout still leaves the booking unmade. The breaker is aimed at one partner. Opening it leaves the sites where they are, and leaves readiness where it is: the sites stay ready, and the partner stays uncalled.

### Cascading failure after a site kill, a partner wait, and retries

A **cascading failure** grows by positive feedback. One site fails, the remaining site takes the extra load, and useful work falls. See https://sre.google/sre-book/addressing-cascading-failures/.

On this morning the chain is specific. The drill kills one site. The surviving site takes the live desk. The partner is slow. Booking workers wait. Nested retries without jitter or a budget multiply the waits. Status on the same pool queues. Health checks fail. Liveness restarts slow processes. Readiness that checks the partner withdraws the surviving site. The recoveries stay separate: fail over the site, stop the partner wait, cap the retries, keep status on its own pool, keep readiness on the site, and keep liveness off a process still loading weights. Failover alone can carry the partner wait onto the surviving site.

### Graceful degradation

**Graceful degradation** is a planned reduction in capability that keeps a useful service. Google SRE describes it as doing less work, or cheaper work, so remaining capacity still produces a useful result. The unused degraded path must be exercised. See https://sre.google/sre-book/addressing-cascading-failures/ and https://sre.google/sre-book/handling-overload/.

A **capability matrix** is the working form of that plan. Each row is a request kind. Columns name the dependency that is down, the remaining action, the patient sentence, and the human step.

| Request kind | Dependency down | Remaining action | Patient sentence | Human step |
| --- | --- | --- | --- | --- |
| Status of a referral or booking | Language model | Return the text already held in the system of record | The clinic-record sentence, in the language of the request | None, unless the patient uses emergency wording |
| Status of a referral or booking | Partner insurer | Return the same clinic-record text; status can proceed without eligibility | The same remaining sentence | None, unless emergency wording appears |
| Booking that needs eligibility | Partner insurer, breaker open | Keep the partner uncalled; send the booking to the rules worker; refuse a hedged second write | A usable sentence that a hold or a queue is in place | Coordinator or eligibility clerk when confirmation needs a person |
| Booking write that would be unsafe | Required store or identity unavailable | Refuse the write | A sentence that the booking cannot complete now | Contact-center agent if the patient is on the phone |
| Any request with emergency wording | Any dependency | Hand the wording to a human | A sentence that a person will take the conversation | Clinician or designated human path |
| Hours or public leaflet question | Language model, cache or retrieval still up | Answer from the in-force cached or retrieved text | The published hours or leaflet sentence | None |

Fail closed on an unsafe write. Fail useful on a read the system of record can still answer. Week 1 fail-closed meant that a timeout leaves the booking unmade. An empty body on a status read is the weak sense: the whole patient reply becomes an error even when the clinic record can still answer.

Model-down, partner-down, and site-down produce different remaining work. Degraded replies still use Arabic or English sentences in the language the patient used. See https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf as regional background. Course laws stay fictional.

The contact-center agent needs the same remaining reads. WHO keeps humans in control of care decisions. See https://www.who.int/publications/i/item/9789240029200. NIST AI RMF Manage asks for monitoring, incident response, and recovery. See https://airc.nist.gov/airmf-resources/airmf/5-sec-core/. Urgency stays with a clinician.

### Partner timeout versus site failure

A **timeout** is a wait that ended without an answer. Week 1 already ruled that a timeout leaves the booking unmade. Day 4 adds the classification. A partner wait and a killed site are different events, and each can leave the other object healthy.

Two probes, two health domains. Site health answers whether this replica can take traffic. Partner health answers whether the path should still call this dependency. Readiness belongs to the first domain. The breaker belongs to the second.

| What actually failed | Weak classification | Wrong recovery | What remains broken |
| --- | --- | --- | --- |
| Partner timeout | Treated as a third site | Fail over healthy sites, or fail readiness because the partner is slow | Booking still waits on the insurer, or healthy sites leave membership |
| Site death | Treated as a partner | Open the breaker | Traffic stays on the killed replica |
| Model down, or still loading | Treated as site death | Fail over or restart sites; skip the startup hold | Remaining reads still return an empty body, or traffic hits an unconfirmed replica |
| Purchase misses the date | Treated as an outage | Incident note | The desk still lacks capacity on the published day |

The two events can happen on the same morning. Combined-morning order is: classify; fail over sites; resume a store that is reachable and current enough; open the breaker; degrade the patient view; then write the trade-off as a separate decision. The released lab sequence is the same judgment: drill, replicas, failover, breaker, patient view, trade-off.

### Rent versus buy against a date, and total cost of ownership

**Buy** means a purchase with a lead time. **Rent** means capacity that can be in place without that lead time. **Lead time** starts when the purchase can start. The **deadline** is the date the capacity must meet. Three gates apply, in order.

**Time-to-capacity** is the first gate. If the purchase lead time lands after the deadline, the purchase misses. Renting wins that comparison when renting can be live on or before the deadline. A cheaper yearly sheet assumes the hardware is present. Day 3 already priced today's quota. Day 4 asks whether more capacity can exist before the published date.

**Residency and ownership** is the second gate. A rented accelerator that would process patient data outside the private zone fails this gate even if it meets the date.

**Cost** is the third gate. **Total cost of ownership (TCO)** is a comprehensive assessment of cost over time. FinOps terminology includes hardware and software acquisition, management and support, communications, end-user expenses, labor, the opportunity cost of downtime, and training. See https://www.finops.org/assets/terminology/. A yearly sheet that divides a purchase price by a number of years is not TCO. It omits labor, support, downtime, residual value, power, and the cost of operating inside the allowed zone. Buying wins when the purchase arrives on time and still meets TCO, quota, and ownership constraints. Utilization and residual value belong to a later-year TCO sheet. They do not repair a missed hours change. A deadline can make renting win even when buying looks cheaper on a yearly sheet. Cost compared before the first two gates have been passed can make a late purchase look like the adult choice.

Finance files and the finance interview hold the client figures. Public GPU essays that quote street prices and week counts stay out of this chapter. Buying remains available for a later date a later purchase can meet.

The trade-off paragraph follows an architecture-decision shape: context, decision, refused option, consequences. See https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions.

### Serving identity after failover, and multi-site language-model replicas

Week 2 already required a health probe that reports the registered model identity. After failover, the serving site has the same duty. The **register** is the list of models the cluster allows. Identity after failover is the register row. An extra identifier that appeared on the second site stays off until it is registered. The lecture prints no identity value. The lab reads the register and the serving site.

A multi-site language-model replica is not a fungible web replica. A web replica can often take traffic after a process starts and a cheap health check succeeds. A language-model replica needs the accelerator, the loaded weights, the attached adapters, a startup hold until that load finishes, a readiness check that stays on the replica, remaining capacity for the live desk, and an identity that matches the register row. The key-value cache of a live generation is local to that process. A second site does not inherit that cache by being listed on the balancer. Two copies on two sites that load different weights, or that skip the register check, are two services. Failover onto the second copy without that check can restore a screen and change the model the patient is speaking to. The failover note records the identity check against the register row. It does not treat an unregistered copy as extra capacity.

## 8. Worked example on the parallel case

Return to Marwah Private Clinics. The facts below are invented for this parallel case.

Marwah's private cloud has site-west and site-east. On a normal morning both replicas sit behind the balancer, one copy on each site. Each replica serves the registered model identity. A startup probe holds traffic until weights and adapters have loaded. Readiness asks whether that replica can take work, reach the workflow store, and match the register row. Readiness does not ask Coverline. Status can be read from the clinic record. A booking that needs eligibility calls Coverline, with a timeout, the remaining patient deadline, and retries capped at one layer, with jitter and a retry budget. Approvals live in the workflow store. Replication is asynchronous, and the invented recovery-point need is that a hold written before a kill is visible on the surviving copy. Status uses its own worker pool. Booking writes are single and idempotent.

The drill kills site-west. The first Marwah design places both processes on that one site. After the kill, traffic still names site-west. Site-east is healthy and idle. The recovery places both replicas on the two sites and sends new traffic to site-east. In-flight requests on the killed process fail. New requests land on site-east. The failover note records the killed site, the serving site, whether the move finished inside the invented drill budget the Marwah file names, and remaining capacity for the live desk. A replacement process stays unready until startup succeeds. Failback waits until site-west is stably healthy. A disruption budget is corrected as a limit on a planned drain, not a shield against the drill.

Two coordinator approvals were pending: `apr-west-1` and `apr-west-2` in this invented case. They lived in the workflow store. The first restart rebuilt the queue from the dead process and found nothing. The filled design resumes those identifiers from a store that is reachable and current enough. A store left only on site-west, or a lagging copy, would miss the invented recovery-point need even if chat returned inside the drill budget.

Coverline is slow on the same morning. The first path waits, occupies booking workers, and lets nested retries multiply one patient action. The filled design classifies Coverline as a partner, bounds the call, retries only inside the budget with jitter, then opens the breaker. Booking leaves Coverline uncalled and goes to the rules worker. Status continues on its own pool. A hedged booking write is refused. Readiness on site-east stays true while Coverline is slow. The first design had marked both sites unready because readiness checked the insurer.

When the language model on site-east is down, a status read still returns clinic-record text. A booking goes to the rules worker. The patient reply is a usable Arabic or English sentence. Emergency wording goes to a human. The unregistered model copy on site-east stays off. Identity after failover is the register row.

Finance is asked about capacity for a published hours change, an invented deadline for this parallel case. The invented finance note says a GPU purchase started on the day of the drill cannot be live before that change, and that rented capacity inside Marwah's private cloud can. The trade-off writes the deadline, the sourced lead time, residency, then total cost of ownership. It refuses a late purchase and a rented public accelerator that would leave the private cloud. A yearly sheet is recorded as a yearly sheet. Buying remains available for a later date a later purchase can meet.

Marwah also has two hospitals with different shares of a waiting backlog. The first capacity sheet billed the full backlog to each hospital. The filled sheet bills each hospital its own share. One neighborhood clinic still receives appointments through a nightly file. Billing it a share leaves that nightly-file constraint in place.

The Marwah failover note, written to the professional bar, would contain seven movements: both replicas named, on two sites; the drill result, with the killed site and the serving site, inside the invented budget; remaining capacity on the serving site, after weight load; approvals resumed from a workflow store that was reachable and current enough, with the same identifiers; Coverline named as a partner, with the breaker open, no retry through open, no hedged booking write, and the booking path leaving it uncalled; the patient view, with status still working, booking kept off the insurer, bilingual sentences, and emergency wording on the human path; and the identity check against the register row. The note would also say that readiness stayed off Coverline, and that the disruption budget was not treated as a site shield. The trade-off paragraph would contain rent, buy, the deadline, the sourced lead time, the residency gate, total cost of ownership, and the hospital shares, each with a source. Those Marwah sentences are a parallel-case illustration. They answer Marwah. They leave the rehearsal client's files unread.

## 9. Judgment under client constraints

A client rarely presents Day 4 as a clean list of failure classes. "The second site is ready," "buying is the serious option," and "patients are waiting" are claims until a file or a drill supports them.

The enterprise architect can say which site is the second private-cloud site, where in-flight approvals live, whether the store is reachable and current enough, and whether the insurer is a partner. Interview notes keep quotations apart from interpretation. "The second site is ready" stays a claim until the drill names the serving replica. A disruption budget protects voluntary drains, and the drill shows what happens when the site itself dies.

Finance can say the purchase lead time and whether a purchase started on this release meets the deadline. The lab files and the interview hold the figure. A yearly sheet offered as total cost of ownership is an incomplete cost.

Ramadan hours are an operating constraint. The cluster publishes clinic times for Ramadan, and those times differ from the rest of the year. The Day 4 deadline sits on 8 February, before those hours. A purchase that cannot arrive before then leaves the service without the capacity the hours change assumes. The lecture leaves the Ramadan start date in the client's calendar files.

Saudi bilingual service is an operating constraint. Degraded replies still have to work in Arabic or English, in the language the patient used. A phone-only patient depends on a contact-center agent whose tools survive the drill. If status reads fail closed when the model is down, the agent has nothing honest to say. A clinician assigns urgency. Emergency wording goes to a human.

Patient data stays on the private cloud during failover. The external model remains for public-classed content. A scramble that sends a status read to the external model because the private-cloud model is down has left the zone. A rented accelerator that meets the date and leaves the private zone fails the second procurement gate.

Ain remains on the nightly-file constraint after the drill. Hospital shares stay in the files. The lecture prints no share figure and no hospital identifier.

The failover note records the operational recoveries. The trade-off paragraph records the date, the sourced lead time, total cost of ownership, and the refused route.

## 10. How this appears in Al-Waha

This section uses only facts already released by this morning. It asks questions. It does not answer them.

The case README already says the cluster's private cloud has two sites, and that this is where the cluster will let you deploy. Week 2 left one private-cloud URL. Today's background says the site drill is open. You leave with two replicas, traffic on site-b after site-a dies, the breaker open on insure, and a rent-versus-buy draft that meets 8 February. A booking path that waits on insurance, or a purchase that cannot arrive before Ramadan, is not done.

Ask yourself, and then answer from the day's files and the lab:

- After site-a dies, which replica should receive new traffic, and what evidence shows that it is serving?
- Where do in-flight approvals live, and what happens to them if the design rebuilds from the process the drill killed?
- Can the surviving site reach the store that holds those approvals, and is that store current enough after the kill?
- Is insure a site, or a partner, and what should the booking path do while the breaker is open?
- Should readiness on a healthy site check insure?
- What still works when the model is down?
- Why can a deadline make renting win?
- Which date must the rent-versus-buy draft meet, and which operating hours sit after that date?
- If a rented route could meet the date and would process patient data outside the private cloud, which gate would that route fail?
- If each hospital has its own share of a backlog, what is wrong with billing every hospital the same full figure?
- Does a hospital that still books through a nightly file gain a live slot because the second private-cloud site is serving?
- What should a patient still be able to do, in Arabic or English, while a dependency is down?
- Who assigns clinical urgency if a patient uses emergency wording during the drill?
- After failover, what must remain true of the serving model identity?
- If a replacement process on the surviving site is still loading weights, what should readiness and liveness do?
- If booking writes were hedged onto a second replica, what could a patient be offered twice?

Write the failover note and the trade-off paragraph from the files. Copy figures only from a named source. Leave the Al-Waha trade-off paragraph for the lab. The two knowledge questions remain lab work: what still works when the model is down, and why renting wins the deadline.

## 11. Failure modes of weak FDE work

Weak work on a day like this fails in ordinary ways. The list below is generic.

**One incident name for three failures.** One recovery is applied. The partner stays on the booking path. The purchase date stays unexamined.

**Failover as a hope.** The second site exists on a slide. The balancer still names the killed site.

**Replica, site, and pod collapsed.** The killed process is restarted and the restart is called a failover.

**Two copies on one site.** The drill kills both. The second process was never a second site.

**Liveness aimed at a partner, or at a load.** Healthy sites restart because the insurer is slow, or a process still loading weights is restarted.

**Readiness that checks the partner.** Healthy sites leave membership because the insurer is slow.

**Approvals in process memory.** The coordinator queue looks fine until the process dies.

**Store left on the dead site, or reachable and stale.** Chat returns. This morning's holds are missing.

**Waiting as caution.** The booking path waits on the insurer. The timeout still leaves the booking unmade.

**Retry through an open breaker.** The wait returns. Status queues behind the retries.

**Nested retries without jitter or a budget.** One patient action becomes a herd of partner calls on a site already carrying the live desk.

**A later layer invents a longer deadline.** Workers stay occupied after the patient request has given up.

**Hedged booking writes.** Two holds appear. One slot can be offered twice.

**Status and booking on one pool.** A status read sits behind partner waits.

**Failing closed on every request.** Status reads become empty errors because the model is down.

**Degraded path never drilled.** The remaining sentence is generated for the first time during the outage.

**A disruption budget treated as a site shield.** The budget limited a planned drain. The site still died.

**Chaos without a bound.** The drill kills more than the named site, or continues after the remaining path has failed.

**Buying as seriousness.** The lead time is unread. A yearly sheet is treated as total cost of ownership.

**Rented capacity that leaves the zone.** Time-to-capacity passed. Residency failed.

**Identity forgotten after the move.** The serving site no longer matches the register row.

**Failback flap, or split-brain writes.** Traffic returns to a flapping site, or both sites offer one slot twice.

**A cluster figure billed to every hospital.** The share file is unused.

**A failover note or trade-off paragraph that needs the author.** The serving site, the store, the partner, the deadline, or the refused route is missing.

**Clinical work, or residency, forgotten during an outage.** Urgency stays with a clinician. Patient data stays in the allowed zone.

## 12. Field checklist

Use this list on a client site. It is a habit list for the ideas of the day.

1. Name the failure class: site, partner, model, process state, or date. Split a sentence that names two classes.
2. Confirm both replicas are placed on different sites, and that readiness is known for each. Keep a partner outage from marking a healthy site down. Hold traffic until weights have loaded.
3. After a site kill, confirm new traffic is on the healthy replica, inside the budget the drill file names.
4. Confirm remaining capacity on the serving site can still carry the live desk.
5. Confirm the workflow store is reachable from the serving site, current enough for the recovery-point need, and that in-flight approvals resume with the same identifiers.
6. Confirm the serving site matches the register row. Leave an unregistered model off.
7. Confirm the partner is classified as a partner. Bound the call. Propagate the remaining deadline. Retry only inside the budget, with jitter, at one layer. Open the breaker. Refuse retry through open. Refuse hedging on booking writes. Keep status on its own pool.
8. Name what still works when the model is down, using a capability matrix. Keep those reads available. Drill the unused path.
9. Confirm degraded sentences in the patient's language. Keep emergency wording on the human path. Leave urgency with a clinician.
10. Keep patient data on the private cloud during failover, and after any rented route is chosen.
11. Read the purchase lead time from finance. Read the deadline from the date in force. Apply time-to-capacity, then residency, then total cost of ownership.
12. Bill each hospital its own share when shares exist.
13. Keep a nightly-file hospital on its nightly-file constraint.
14. Treat a disruption budget as a limit on voluntary drains. Do not cite it as a shield against site death.
15. Run the drill as a bounded experiment: named site, remaining patient path, abort condition.
16. Write the failover note so an on-call engineer can follow it.
17. Write the trade-off paragraph so finance and architecture can see the refused route.
18. Mark every number as said, counted, or measured, and cite the file.

## 13. Artifact standard

Day 4 produces two written pieces: a failover note, and a trade-off paragraph. The catalog in this book states the professional bar for artifacts in general. This section states the bar for these two.

### Failover note

**Purpose.** Tell operations what happened in the drill and what the service does now.

**Must contain.** The two replicas, on two sites. The drill result, naming the killed site and the serving site. Whether new traffic moved inside the budget the file names. Remaining capacity on the serving site, after weight load. The place in-flight approvals resume from, confirmation that the surviving site can reach that store, and confirmation that the store was current enough. The partner, the breaker, and the fact that the booking path does not call the partner while the breaker is open. The patient view: what still works, what a booking does while the partner is down, and the language of the remaining sentence. The identity check against the register row.

**Must not claim.** That the drill succeeded, with no serving site named. That the insurer is a site. That approvals were recovered from the dead process. That a reachable store was therefore current. That the patient reply failed closed when a status read could still return. A budget or a timeout copied onto the page without a source. An unregistered model treated as extra serving capacity. A disruption budget treated as proof that the site could not die.

**Traceability.** A later reader can match the note to the drill, the store, the breaker, the register row, and the patient path. The note can be followed without the author.

A strong failover note is a short operations page with named parts. It separates in-flight requests that failed with the killed process from new requests that landed on the healthy replica.

### Trade-off paragraph

**Purpose.** Record the rent-versus-buy decision against a real date.

**Must contain.** The deadline, including that it sits before the published hours change. The buy route and the purchase lead time, with a source. The rent route and whether it meets the deadline. The residency and ownership gate. Cost, after the first two gates, read as total cost of ownership rather than as a yearly sheet alone. The hospital split, if the day's files give shares. The refused option, and what would change the decision, such as a purchase that can arrive on time, or a rented route that can stay inside the allowed zone.

**Must not claim.** A preference with no date. A lead time or a price with no source. A purchase that cannot arrive before the hours change, described as the plan. One backlog figure billed to every hospital when the files give shares. A rented path that meets the date and leaves the allowed zone, described as acceptable. A yearly sheet described as total cost of ownership.

**Traceability.** Finance can see the lead time. Architecture can see the date and the residency gate. A later reader can see why the refused route lost.

The architecture draft that holds this paragraph is a decision record. Nygard's ADR shape is the professional form: context, decision, refused option, consequences. Day 5 will write the deployment architecture. Day 4's draft is the trade-off.

Interview notes from the enterprise architect and from finance support both artifacts. They keep quotations apart from interpretation. They name the second site, the workflow store, the partner, the lead time, and the rent route as the speakers' words. Figures stay in the files. The notes point at those files.

## 14. Bridge into the Student Copy

Open `Version 02/Week 04/Day 04/Student_Copy/00-background.md` next. That page says what the four weeks are, what earlier days already finished, and what today is. Then follow the numbered chapters in that folder.

Today you read the drop, run the drill demo, and interview the enterprise architect and finance. You sequence the sprint. You place the replicas, move traffic, resume approvals, open the breaker, decide what the patient still sees, and write the rent-versus-buy draft. You write the failover page, the architecture draft, and both interview notes. You answer two questions: what still works when the model is down, and why renting wins the deadline.

The Student Copy walks those steps. Stay inside that folder. Keep solution material closed until the finish chapter says the day is done.

Carry three questions into the lab. What is a site, and what is a partner? Where does pending work live when a process dies, and can the surviving site reach a current enough copy? Which route can be live before the named deadline?

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What is the difference between a replica, a site, and a pod, and why does collapsing them produce the wrong recovery?
2. Why does a balancer need both replicas placed on different sites before a drill can prove failover?
3. Why does a language-model replica need a startup hold, and why must readiness stay off the partner?
4. Why do in-flight approvals belong in a workflow store that the surviving site can reach and that is current enough?
5. What is the difference among MTD, RTO, and RPO when chat returns and a pending approval is dropped, and why is asynchronous replication lag the RPO floor?
6. What does an open circuit breaker change on the booking path, and how do timeout, retry, jitter, retry budget, deadline propagation, bulkhead, hedging, and fallback sit beside that switch?
7. Why is a partner timeout a separate event from a site failure, including on a morning that holds both, and how can those events plus retries become a cascade?
8. What is graceful degradation, and why can a status read survive a model outage when a booking write may still be refused, including a hedged write?
9. Why can a deadline make renting win even when buying looks cheaper on a yearly sheet, which two gates come before cost, and why is a yearly sheet not total cost of ownership?
10. What must a failover note contain so an on-call engineer can act, and what must a trade-off paragraph contain so finance can see the refused route?
11. Who assigns clinical urgency during a drill?
12. Why is retry through an open breaker a return of the wait the breaker was built to stop?
13. Why is a timeout, a breaker, and a site failover three different tools on one morning?
14. Why can a pod disruption budget limit a planned drain and still fail to stop a site death?
15. Why is identity after failover the register row, and why is a multi-site language-model replica not a fungible web replica?

### Transfer prompt

Think of a service your own organization runs. Name one site or region that could die, one partner the service waits on, and one date a purchase would have to meet. Write eight sentences: which replica would take new traffic; where in-flight work is stored, and whether the surviving site can reach a current enough copy; what the breaker would stop calling, and what fallback would run; what a user could still do if the model were down; whether remaining capacity on the surviving site could carry the live desk; whether a replacement process would be held unready until it had loaded; whether rent or buy would meet the date inside the allowed zone, and whether the cost comparison used total cost of ownership; and whether identity after the move would still match the register. Use your organization's names. Mark any figure you do not hold as unknown.

### Further reading

Public sources, summarized. They are background for the ideas. They are outside Al-Waha evidence. Read the primary pages.

- Martin Fowler, "CircuitBreaker," 6 March 2014. Hang, cascade, trip, half-open, operations reset, fallback. https://martinfowler.com/bliki/CircuitBreaker.html
- Michael Nygard, *Release It!*, second edition. Timeouts, breaker, bulkheads, fail-fast, shed load. https://pragprog.com/titles/mnee2/release-it-second-edition/
- Azure circuit breaker, bulkhead, retry, and transient faults. https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead https://learn.microsoft.com/en-us/azure/architecture/patterns/retry https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults
- Google SRE: monitoring, cascading failures, overload, datacenter load balancing. Retries, jitter, retry budgets, deadline propagation. https://sre.google/sre-book/monitoring-distributed-systems/ https://sre.google/sre-book/addressing-cascading-failures/ https://sre.google/sre-book/handling-overload/ https://sre.google/sre-book/load-balancing-datacenter/
- AWS Architecture Blog, exponential backoff and jitter. https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
- gRPC deadlines and deadline propagation. https://grpc.io/docs/guides/deadlines/
- Dean and Barroso, "The Tail at Scale," 2013. Hedged requests as a tail-latency technique. https://research.google/pubs/the-tail-at-scale/
- *Building Secure and Reliable Systems*, disaster recovery. Failover unproven until the secondary serves. https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html
- Kubernetes pods, ReplicaSets, Services, probes, disruptions, disruption budgets, topology spread. https://kubernetes.io/docs/concepts/workloads/pods/ https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ https://kubernetes.io/docs/concepts/services-networking/service/ https://kubernetes.io/docs/concepts/workloads/pods/probes/ https://kubernetes.io/docs/concepts/workloads/pods/disruptions/ https://kubernetes.io/docs/tasks/run-application/configure-pdb/ https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/
- Twelve-Factor processes. https://12factor.net/processes
- Temporal durable execution; AWS Step Functions. https://docs.temporal.io/durable-execution https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
- AWS REL13-BP01 and recovery strategies; Google Cloud disaster recovery and recovery testing; NIST SP 800-34. https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html https://docs.cloud.google.com/architecture/disaster-recovery https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- Principles of Chaos Engineering. Bounded experiments, steady state, blast radius. https://principlesofchaos.org/
- FinOps terminology, total cost of ownership. https://www.finops.org/assets/terminology/
- Garcia-Molina and Salem, Sagas. https://dl.acm.org/doi/10.1145/38714.38742
- Nygard, architecture decision records. https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- NIST AI RMF Manage; WHO AI for health; DGA bilingual policies as regional background. https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ https://airc.nist.gov/airmf-resources/playbook/manage/ https://www.who.int/publications/i/item/9789240029200 https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf
- Course frameworks and artifact catalog.

The next morning connects the contact center, the warehouse, and HR, and asks for a proposal the client can hear. Survive the drill first. A service that cannot fail over, cannot open a breaker, and cannot meet its date is unready for that proposal.
