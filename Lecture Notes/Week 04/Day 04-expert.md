# Week 4 Day 04 expert companion — Survive a site failure, a partner timeout, and a real date

Read this companion after the morning chapter, or after you finish the chapter. It is the self-paced defense of the day's professional claims. It does not solve the simulation. It does not print hashes, drill budgets, partner timeouts, week counts, prices, hospital identifiers, or any date besides those the morning already released. Al-Waha answers stay in the day's files.

The morning chapter taught the decision: classify the failure, fail over a site, stop calling a partner, resume durable work, and compare rent and buy against a real date. This companion holds the remaining mechanisms a practitioner needs in order to defend that decision from primary sources. The parallel case remains Marwah Private Clinics, with site-west, site-east, and Coverline. Al-Waha stays a set of questions.

Healthcare language stays operational. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care. Security language stays defensive. Saudi public pages, where they appear, are background only.

## 1. Timeouts, retries, jitter, retry budgets, and deadlines

A remote call can fail, or hang until a bound fires. The bound is the first stability tool. Without it, waiters consume threads, connections, and memory for as long as the partner stays silent. Nygard's *Release It!* treats timeouts at integration points as a requirement of a stable system. See https://pragprog.com/titles/mnee2/release-it-second-edition/. Azure transient-fault guidance asks for a timeout on every outbound call before any retry is considered. See https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults.

A **timeout** is a duration: how long this one wait may last. A **deadline** is a point in time: the moment past which the original caller is unwilling to wait. gRPC documents both ideas and prefers the deadline, because a timeout can be converted to a deadline by adding the duration to the start of the call. See https://grpc.io/docs/guides/deadlines/. On a booking path the patient request has a deadline. The Coverline call, or the rehearsal partner call, must not invent a longer wait than that request still has.

**Deadline propagation** carries remaining time onto each later call. gRPC converts a deadline to a remaining timeout so clock skew between machines does not invent extra wait. Some language runtimes propagate by default. Others require the behavior to be enabled. A server that receives a call whose deadline has already passed should stop the work it spawned. Google SRE writing on latency and deadlines asks each stage of a request to check remaining time before doing more work. A server that continues after the caller has given up spends capacity on a reply nobody will read. See https://sre.google/sre-book/addressing-cascading-failures/.

A **retry** is a second attempt after a fault that may be transient. Azure retry guidance limits retry to faults that are likely to clear: a brief loss of connectivity, a busy service, a timeout on a partner that is otherwise healthy. See https://learn.microsoft.com/en-us/azure/architecture/patterns/retry. Retry against a partner that is likely to stay down adds load and occupies the caller. A booking write retried without an idempotency key can create two holds. Week 1 already taught that a timeout leaves the booking unmade. Day 4 adds that the path should stop waiting, and that a retry of a write must be safe to apply twice.

**Jitter** is a random delay on the retry wait. Without jitter, callers that failed together retry together. A small blip becomes a synchronized herd. AWS Architecture Blog writing on exponential backoff and jitter is the primary short source. Backoff alone still leaves clusters of retries. Jitter spreads those clusters. See https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/. Google SRE cascading-failure writing asks for randomized exponential backoff, a cap on retries per request, and a split between retriable and non-retriable errors. Permanent errors and malformed requests are not retried. An overloaded partner should return a status that tells the caller to back off.

**Nested retry multiplication** is the product of retries across layers. If the assistant, the booking worker, and the partner client each retry, one patient action becomes many partner calls. Azure retry guidance warns that a task with a retry policy that calls another task with a retry policy can add long delays, and that the lower layer should often fail fast so the higher layer can apply one policy. Cap retries at one layer. The other layers report the fault and stop.

A **retry budget** is a cap on retries, either per request or across a process. Google SRE writing describes a server-wide retry budget: when the budget is spent, further retries are refused and the request fails. The budget contains the retry effect. Without it, a capacity problem becomes a cascade. On a surviving site that is already carrying the live desk, an unbounded retry policy spends the remaining workers on a partner that is already slow. This companion prints no retry count. The professional rule is that retries are finite, jittered, and spent from a budget.

**Hedging** sends a second copy of a slow request to another replica, then cancels the loser. Dean and Barroso describe hedged requests as a tail-latency technique for large online services. See https://research.google/pubs/the-tail-at-scale/. Google SRE writing notes that hedged requests need cancellation of the superfluous copies, because those copies can fan out through later calls. Hedging can help a status read whose remaining path is a second replica of the same clinic-record text. Hedging on a booking write is refused. Two in-flight writes can create two holds, even when each write would have been valid alone. Booking writes stay single, idempotent, and keyed.

Timeout, retry, and breaker remain different tools. A timeout ends one wait. A retry tries again. A breaker refuses to start the call. Retry through an open breaker recreates the wait the breaker was built to stop. See https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker. Martin Fowler's 2014 note remains the short primary source for the three states, the fallback after open, and the operations duty to trip or reset. See https://martinfowler.com/bliki/CircuitBreaker.html.

On Marwah, a filled Coverline call carries a timeout, the remaining patient deadline, and a retry policy capped at one layer, with jitter and a retry budget. A single slow answer may be retried if the fault looks transient, the write is idempotent, and the budget still has room. When timeouts repeat, the breaker opens. The booking path leaves Coverline uncalled. A hedged second booking write is refused. Status reads continue on their own pool.

A bulkhead sits beside these tools. Partner waits must leave a pool that status reads can still use. If booking and status share one unbounded pool, a slow insurer queues status behind booking even when the clinic record can still answer. Fail-fast and shed-load belong to the same family: refuse work that cannot finish inside the remaining deadline, and keep remaining capacity for the paths that can still produce a useful result.

A practitioner defending this section should be able to say why a timeout without a deadline still lets a later layer invent a longer wait; why jitter without a retry budget still lets a herd spend the surviving site; why a hedged booking write is a second hold rather than a faster booking; and why status needs its own pool when the partner is slow.

## 2. Cascading failure

A **cascading failure** is a failure that grows over time as a result of positive feedback. Google SRE writing uses a two-cluster picture. One cluster fails. The remaining cluster takes the extra load. Remaining servers run out of resources. The rate of useful work falls, and the fall can spread. See https://sre.google/sre-book/addressing-cascading-failures/.

Overload is the most common cause. When a server has insufficient capacity, requests slow down, in-flight work rises, queues grow, and health checks that share the starved process start to fail. Missed deadlines then cause clients to retry, which adds more load. Resource exhaustion in CPU, memory, threads, or file descriptors feeds the next symptom. Debugging is hard because the secondary symptoms look like the root cause.

Day 4's combined morning is that picture with a partner wait added. The drill kills one site. The surviving site takes the live desk. Remaining capacity is tighter than it was when two sites shared the desk. Day 3 already treated the live desk as a load that needs a reserve. After one site dies, that reserve has to exist on the surviving site. The partner is slow. Booking workers wait. Nested retries without jitter or a budget multiply the waits. Status reads that share the booking pool queue behind those waits. In-flight requests rise. Liveness restarts processes that were merely slow. Readiness that checks the partner withdraws the surviving site. Useful work falls further.

The cascade has used three events: a site kill, a partner wait, and retries. The recoveries stay separate. Fail over the site. Bound and then stop the partner wait. Cap the retries. Keep status on its own pool. Keep readiness on the site. Keep liveness off a process that is still loading weights. Failover alone can carry the partner wait onto the surviving site. Opening the breaker alone leaves traffic on a killed replica.

Google SRE overload writing adds that queries per second is a weak capacity model, because requests have different costs. Remaining capacity after failover is a resource question: can the surviving site carry the live desk. See https://sre.google/sre-book/handling-overload/. A route that moved onto a site whose quota cannot hold that desk has completed a membership change and missed the recovery.

Queue management belongs to the same family. A request that has already exceeded its deadline should not occupy a worker. Load shedding and degraded results are protections, not decorations. The unused degraded path must be exercised, or it will not work on the morning it is needed.

On Marwah, the first combined morning lets Coverline waits occupy booking workers on site-east, lets nested retries multiply those waits, and lets status share the pool. The filled design fails over the site, opens the breaker, caps retries, and keeps status on its own pool. Readiness on site-east stays true while Coverline is slow.

A practitioner defending this section should be able to trace the chain from site kill to partner wait to retries, and to name the recovery that belongs to each link.

## 3. Disaster-recovery ladder, MTD, RTO, RPO, and replication lag

**Maximum tolerable downtime (MTD)** is the total time the system owner is willing to accept for a business-process outage, including all impact considerations. NIST SP 800-34 places MTD, RTO, and RPO inside contingency planning. See https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final and https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf. **Recovery time objective (RTO)** is the maximum time a system resource can remain unavailable before there is an unacceptable impact on the supported process and on the MTD. RTO therefore sits below MTD. A recovery plan whose RTO already meets or exceeds MTD has no remaining margin for detection, decision, and failback. **Recovery point objective (RPO)** is the point in time, prior to a disruption, to which process data must be recovered.

AWS Well-Architected asks teams to define RTO and RPO from business impact and treats them as independent. A workload can tolerate a long RTO and a short RPO, or the reverse. See https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html. Google Cloud maps the same pair onto infrastructure outage, and notes that asynchronous replication trades lower write latency for a risk of data loss during an outage. An RPO of zero typically requires synchronous replication. See https://docs.cloud.google.com/architecture/disaster-recovery.

The disaster-recovery ladder is the set of strategies that meet those objectives at rising cost and falling recovery time. AWS Well-Architected lists backup and restore, pilot light, warm standby, and multi-site active-active. See https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html and https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html.

| Strategy | What is already running on the second site | Recovery character |
| --- | --- | --- |
| Backup and restore | Data copies; compute rebuilt after the event | Longest recovery time; recovery point set by the last backup |
| Pilot light | Core data and replication on; compute off until needed | Medium recovery time; compute still has to start and load |
| Warm standby | A scaled-down but complete stack, always on | Short recovery time; remaining capacity still has to scale |
| Multi-site active-active | Both sites serving | Shortest recovery time; write conflicts have to be designed |

Pilot light and warm standby are easy to confuse. Pilot light cannot process requests until compute is started. Warm standby can handle traffic at reduced capacity at once, and then scales. Active-active serves from more than one site and has to design write conflicts. Choosing a rung is a trade between recovery time, recovery point, and cost. A more stringent rung than the objectives need spends money the deadline conversation will later have to defend. A cheaper rung than the objectives need fails the patient path on the morning of the drill.

This day's drill sits on the warm-standby or active-active rungs: both replicas placed, one site killed, new traffic on the healthy copy. A backup-and-restore plan cannot meet a patient-access RTO that assumes the second site is already serving. A pilot-light plan still has to start compute and load weights, which is a Day 3 cold start on the recovery clock.

**Asynchronous replication lag** is the delay before the surviving copy holds the last write. That lag is the floor of achievable RPO. A design that promises a tighter RPO than the lag can deliver has written a wish. Synchronous replication can tighten RPO and adds write latency. Google Cloud notes that during a transient outage, data written to the affected location but not yet replicated may become available after the outage is resolved. Permanent loss and temporary unreadability are different facts. The recovery-point need of a coordinator hold is about what the surviving site can resume now.

On this morning, RTO clocks the patient path. RPO clocks durable work. MTD sits above RTO. A site move that restores chat and drops pending approvals has restored a screen and lost the coordinator's holds. The failover note has to say that approvals resumed, with the same identifiers, from a store that was reachable and current enough.

**Failback** is a later, controlled return to the original site. AWS recovery guidance treats failback as a designed step, including re-synchronizing data stores. Automatic failback onto a flapping site is a second incident. **Split-brain** is two sites both believing they are primary, which can double-offer a slot. The drill's serving site is one named replica.

Failover stays unproven until the secondary site actually serves. See https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html and https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures. A slide that says the second site is ready is a claim.

On Marwah, the invented recovery-point need is that a hold written before a kill is visible on the surviving copy. A store left only on site-west, or a lagging copy on site-east, misses that need even if chat returns inside the invented drill budget the Marwah file names. This companion prints no Al-Waha budget, lag figure, or second count.

A practitioner defending this section should be able to place MTD above RTO, read the ladder as one table, and treat asynchronous lag as the RPO floor.

## 4. Workflow store across sites

Week 1 already used a workflow that stops for a coordinator. An approval waiting for that coordinator is in flight, with an identifier, a status, and a store. A **hold** is a short reservation. Losing the identifier and offering the slot again is a compensation failure: a second patient can be offered the same slot. Garcia-Molina and Salem's saga paper is the classical source for long-lived work and compensation. See https://dl.acm.org/doi/10.1145/38714.38742.

Twelve-factor processes are stateless and share-nothing. Durable data lives in a backing service. A restart wipes local memory. Sticky sessions, which pin a visitor to one process because that process holds the session in memory, fail on restart. Approvals in pod memory are the same mistake. See https://12factor.net/processes.

The **workflow store** is the system of record for a hold that already started. The coordinator queue is a view of that store. After failover, the identifiers in the store and the identifiers the coordinator sees have to match. **Resume** is idempotent: the same identifier, the same pending status, and no second hold for a patient who already had one.

Temporal documents durable execution as progress that survives a worker crash. Event history is the durable record. Another worker can replay that history and continue. Completed steps are not redone. See https://docs.temporal.io/durable-execution and https://docs.temporal.io/encyclopedia/event-history. AWS Step Functions keep workflow history and can wait on a human approval. See https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html. Those products are illustrations. The course object remains the workflow store. Unlimited platform retry defaults are a separate hazard: a partner that is likely to stay down should not be retried without a client budget.

The store must be reachable from the surviving site. Reachable is the first question. Current enough is the second. If the store replicates asynchronously, the surviving site may be missing the last approvals even though a connection succeeds. Replication lag is then the RPO floor for coordinator work. Compute failover with the store still only on the dead site recovers a chat process and recovers no pending approval. Compute failover onto a lagging copy can resume an older queue and miss the holds that started shortly before the kill.

Google SRE data-processing writing treats workers as disposable and master state as durable. See https://sre.google/sre-book/data-processing-pipelines/ and https://sre.google/workbook/data-processing/. After a failure, a mutation has to be safe to apply again. That is the same idempotent-resume rule the coordinator queue needs.

Store topology for the rehearsal client stays in the simulation files and the architect interview. This companion does not invent that topology. The professional question is the one the morning already named: can the surviving site reach a current enough copy.

On Marwah, two invented approvals, `apr-west-1` and `apr-west-2`, lived in the workflow store. The first restart rebuilt the coordinator queue from the dead process and found nothing. The filled design resumes those identifiers from a store that site-east can reach and that is current enough for the invented recovery-point need.

A practitioner defending this section should be able to say why a reachable store can still be the wrong store, and why resume must not invent a second hold.

## 5. Disruption budgets, topology, and chaos as a bounded drill

A **replica** is a running copy that can take traffic. A **site** is a failure domain. A **pod** is the disposable worker. Kubernetes documents ReplicaSets, Services, and pods as the usual forms of those objects. See https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/, https://kubernetes.io/docs/concepts/services-networking/service/, and https://kubernetes.io/docs/concepts/workloads/pods/.

**Topology** is the placement of copies across failure domains. Topology spread constraints are the Kubernetes form of that placement: copies are spread across named domains so one domain's death does not take every copy. See https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/. A ReplicaSet that schedules both copies onto one site has two processes and one site. The drill that kills that site kills both copies. Two copies on one site are a topology failure. A healthy idle second site is a membership failure. Both failures look like "the second site did not help." They need different repairs.

Kubernetes distinguishes voluntary disruptions from involuntary disruptions. Voluntary disruptions include a drain for repair, a rolling update, or a scale-down. Involuntary disruptions include a machine failure, a node disappearing, or a kernel panic. See https://kubernetes.io/docs/concepts/workloads/pods/disruptions/.

A **pod disruption budget (PDB)** limits the number of pods of a replicated application that may be down at once from voluntary disruptions. A PDB applies to API-initiated eviction. It cannot prevent involuntary loss. Involuntary loss still counts against the budget after it has happened. The budget cannot stop that loss. See https://kubernetes.io/docs/tasks/run-application/configure-pdb/. On this morning the PDB is useful during a planned drain. It cannot stop a site death, and it cannot replace a second site. An operator who cites the budget as proof that the drill cannot take the site down has asked the budget to do work it was never given.

A PDB also does not replace topology. A budget that keeps one replica available during a drain still leaves both replicas in one failure domain if topology placed them there. The site drill is the proof that a second domain exists and can serve.

Kubernetes also records health for the budget from the Ready condition. A pod that is running and not yet ready is treated according to the unhealthy-pod eviction policy. The default waits so a disrupted application can still become healthy. A drain can then stall behind a replica that never becomes ready, including a language-model process that is still loading weights. That stall is a voluntary-disruption fact. It is still not a shield against site death. After a site kill, remaining capacity and a second failure domain are what remain.

**Chaos engineering** is the discipline of experimenting on a system to build confidence that it can withstand turbulent conditions. The published principles ask for a hypothesis around steady-state behavior, a real-world event, a comparison between control and experiment, and a minimized blast radius. See https://principlesofchaos.org/. The principles also prefer production experiments and continuous automation. A classroom or client drill on this morning uses the parts that keep the experiment honest: a named hypothesis, a limited blast radius, an abort condition, and a remaining patient path that is watched.

On this morning the useful form is a bounded drill: one named site killed, a remaining patient path watched, an abort condition if that path fails, and a record of which replica served. A named fault in a classroom harness is a different act: one controlled break, with an expected red light. The professional habit they share is a bound. Unbounded breakage of production is a different act. A drill that kills more than the named site, or that continues after the remaining patient path has failed, has become a second incident.

Google SRE testing writing treats recovery tools and disaster tests as part of reliability, not as optional theatre. See https://sre.google/sre-book/testing-reliability/. Serving is watched through latency, traffic, errors, and saturation. See https://sre.google/sre-book/monitoring-distributed-systems/. A site drill adds which replica is serving after the kill, whether that replica finished weight load, and whether the store it reads is current enough.

On Marwah, the first design places both processes on site-west. After the kill, traffic still names site-west. Site-east is healthy and idle. The recovery places both replicas on the two sites. A colleague who cites Marwah's disruption budget as proof that the drill cannot kill site-west is corrected: the budget limited a planned drain, and the drill was a site death. The drill itself stays bounded: one named site, a remaining patient path, and an abort if that path fails.

A practitioner defending this section should be able to say what a PDB can limit, what it cannot stop, and why a site drill is a bounded experiment rather than unbounded breakage.

## 6. Model identity and multi-site language-model serving

Week 2 already required a health probe that reports the registered model identity. After failover, the serving site has the same duty. The **register** is the list of models the cluster allows. Identity after failover is the register row. An extra identifier that appeared on the second site stays off until it is registered. This companion prints no identity value. The lab reads the register and the serving site.

Kubernetes documents three probes. **Startup** verifies that the application has started. When a startup probe is configured, liveness and readiness wait until startup succeeds, so a process can load weights. **Readiness** asks whether this copy can take new work now. **Liveness** asks whether this copy should be restarted. See https://kubernetes.io/docs/concepts/workloads/pods/probes/. A careless liveness rule can cascade. Day 3 already named cold start: a new process is capacity only after it is ready.

Kubernetes documentation also notes that a readiness probe can check required backends. On this morning that pattern is the wrong health domain for the insurer. Site readiness asks whether this replica can take new work. Partner health asks whether the path should still call the insurer. A readiness rule that fails because the insurer is slow withdraws healthy sites and turns a partner wait into a site event. Readiness on this morning stays on the replica, the store it needs, and the register row. Readiness must not check the partner.

A multi-site language-model replica is not a fungible web replica. A web replica can often take traffic after a process starts and a cheap health check succeeds. A language-model replica needs the accelerator, the loaded weights, the attached adapters, a startup hold until that load finishes, a readiness check that stays on the replica, remaining capacity for the live desk, and an identity that matches the register row. Day 3 already treated the key-value cache as a serving resource local to the process. A second site does not inherit that cache by being listed on the balancer. After failover, the surviving copy may already be warm. A replacement started during failback still has the load.

Two copies on two sites that load different weights, or that skip the register check, are two services. Failover onto the second copy without that check can restore a screen and change the model the patient is speaking to. A web-style health check that only asked whether a process was listening would have sent traffic to an unregistered copy. The failover note records the identity check against the register row. It does not treat an unregistered copy as extra capacity.

Week 2 Day 4 already taught that a platform probe grades a status code, and that an identity check compares the health body with the register. After failover the same two layers apply. A green status on an unregistered copy is a weaker answer than the client thinks it received. The serving site has to report the register row, and an operator or a suite still compares that report with the register.

On Marwah, a startup probe holds traffic until weights and adapters have loaded. A replacement process on site-east stays unready until that probe succeeds. Liveness does not restart that process during the load. The unregistered model copy on site-east stays off. The serving replica matches the register row.

A practitioner defending this section should be able to say why a listed second site is not yet a serving language-model replica, and why identity after failover is the register row.

## 7. FinOps total cost of ownership against a real date

**Buy** means a purchase with a lead time. **Rent** means capacity that can be in place without that lead time. **Lead time** starts when the purchase can start. The **deadline** is the date the capacity must meet. Three gates apply, in order: time-to-capacity, residency and ownership, then cost.

**Time-to-capacity** is the first gate. If the purchase lead time lands after the deadline, the purchase misses. Renting wins that comparison when renting can be live on or before the deadline. A cheaper yearly sheet assumes the hardware is present. Day 3 already priced today's quota. Day 4 asks whether more capacity can exist before the published date.

**Residency and ownership** is the second gate. A rented accelerator that would process patient data outside the private zone fails this gate even if it meets the date. Ownership asks who operates the capacity and whether patient data stays on the private cloud.

**Cost** is the third gate. **Total cost of ownership (TCO)** is a comprehensive assessment of cost over time. FinOps terminology includes hardware and software acquisition, management and support, communications, end-user expenses, labor, the opportunity cost of downtime, and training. See https://www.finops.org/assets/terminology/. FinOps data-center guidance treats TCO per workload as lifecycle cost, including infrastructure, labor, and software, divided across the workloads in scope. See https://www.finops.org/framework/technology-categories/data-center/. Unit economics then links that cost to a business metric. See https://www.finops.org/framework/capabilities/unit-economics/.

A yearly sheet that divides a purchase price by a number of years is not TCO. It omits labor, support, downtime, residual value, power, and the cost of operating inside the allowed zone. Buying wins when the purchase arrives on time and still meets TCO, quota, and ownership constraints. Utilization and residual value belong to a later-year TCO sheet. They do not repair a missed hours change. A deadline can make renting win even when buying looks cheaper on a yearly sheet. Cost compared before the first two gates have been passed can make a late purchase look like the adult choice.

Finance files and the finance interview hold the client figures. Public GPU essays that quote street prices and week counts stay out of this companion. Purchase lead time and rental time-to-capacity are different clocks. Buying remains available for a later date a later purchase can meet. Renting for this deadline is a decision against this clock. It is not a permanent architecture rule.

The trade-off paragraph follows an architecture-decision shape: context, decision, refused option, consequences. See https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions. Day 5 will write the deployment architecture. Day 4's draft is the trade-off.

On Marwah, the invented finance note says a GPU purchase started on the day of the drill cannot be live before the published hours change, and that rented capacity inside Marwah's private cloud can. The trade-off writes the deadline first, then the sourced lead time, then residency, then total cost of ownership. It refuses a late purchase and a rented public accelerator that would leave the private cloud. A yearly sheet is recorded as a yearly sheet. This companion does not answer why renting wins the Al-Waha deadline. That question stays lab work.

A practitioner defending this section should be able to apply the three gates in order, and to say why a yearly sheet is not total cost of ownership.

## 8. Healthcare availability as operations

Availability on this morning is an operating property of a patient-access path. It is the remaining work a patient, a coordinator, and a contact-center agent can still do when a site, a partner, or a model is down. It is not a care protocol.

A status read that already has its text in a system of record can still return that text when the model is down. A booking that needs eligibility leaves the partner uncalled when the breaker is open, and goes to the rules worker the design already named. Eligibility that cannot be confirmed waits for a person. A timeout still leaves the booking unmade. An unsafe write is refused. Emergency wording goes to a human. A clinician assigns urgency.

Graceful degradation is the planned reduction that names remaining work. Google SRE describes it as doing less work, or cheaper work, so remaining capacity still produces a useful result. See https://sre.google/sre-book/handling-overload/ and https://sre.google/sre-book/addressing-cascading-failures/. A capability matrix is the working form: request kind, dependency down, remaining action, patient sentence, and human step. Model-down, partner-down, and site-down produce different remaining work. One empty error for all three is the failure. Fail closed on an unsafe write. Fail useful on a read the system of record can still answer.

The contact-center agent needs the same remaining reads. A phone-only patient depends on an agent whose tools survive the drill. If status reads fail closed when the model is down, the agent has nothing honest to say. Degraded replies still use Arabic or English sentences in the language the patient used. Digital Government Authority bilingual policy pages are regional background, not legal advice. See https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf. Course laws stay fictional.

WHO keeps humans in control of care decisions. See https://www.who.int/publications/i/item/9789240029200. NIST AI RMF Manage asks for monitoring, incident response, and recovery. See https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ and https://airc.nist.gov/airmf-resources/playbook/manage/. A degraded path that starts sorting urgency because the model is unavailable has left the safety constraint.

Residency stays in force during failover. Patient data processed on the private cloud stays on the private cloud when traffic moves from one site to the other. The external model remains for content the cluster has classed as public. A scramble that sends a status read to the external model because the private-cloud model is down has left the zone.

A hospital that still runs on a nightly file remains on that constraint after failover. A second private-cloud site that is serving does not create a live API at a site whose scheduler only drops a file. Ain remains on the nightly-file constraint after the drill. Hospital shares, when the files give them, stay with the files. This companion prints no share figure and no hospital identifier.

On Marwah, when the language model on site-east is down, a status read still returns clinic-record text. A booking goes to the rules worker. The patient reply is a usable Arabic or English sentence. Emergency wording goes to a human. The unused degraded path had been drilled earlier. This companion does not answer what still works when the Al-Waha model is down. That question stays lab work.

Availability also has a clock. MTD is the business ceiling on how long the patient-access path may stay unrestored. RTO is the engineering target below that ceiling. A recovery that restores a spinner-free screen after MTD has already been crossed has missed the operating need, even if the later screen looks complete. A recovery that restores chat inside RTO and drops coordinator holds has met a screen clock and missed a recovery-point need. Healthcare availability on this morning is those remaining paths, those clocks, and the human steps that stay in force while a dependency is down.

A practitioner defending this section should be able to name remaining patient work as an operations fact, keep urgency with a clinician, keep patient data in the allowed zone during failover, and keep MTD, RTO, and RPO as operating clocks rather than as slogans.

## 9. Combined morning, as a defense sequence

A morning that holds a site kill, a partner wait, and a purchase date still has separate recoveries. The defense sequence is the same judgment the morning taught.

Classify first. If a site died, detect, withdraw, send new traffic, resume a store that is reachable and current enough, confirm the register row, and confirm remaining capacity. Hold traffic until weights have loaded. If a partner is failing, bound the wait, propagate the remaining deadline, retry only inside the budget and with jitter, open the breaker, and take the fallback. Refuse hedging on booking writes. Keep readiness off the partner. Degrade the patient view. Separately, compare rent and buy against the date, through time-to-capacity, residency, and total cost of ownership.

The failover note and the trade-off paragraph stay separate artifacts. Operations cannot follow a page that mixes a drill result with a purchase preference. Finance cannot approve a page that never names the deadline.

Al-Waha questions that remain open until the lab include which replica should receive new traffic after site-a dies, where in-flight approvals live, whether the surviving site can reach a current enough store, whether insure is a site or a partner, what still works when the model is down, and why a deadline can make renting win. This companion asks those questions. It does not answer them.

## 10. Review questions

1. Why is a timeout a duration and a deadline a point in time, and why must remaining time propagate onto a partner call?
2. Why do nested retries multiply, and why does a retry budget exist beside jitter?
3. Why is hedging refused on a booking write, even when it can help a status read?
4. Trace a cascade that starts with a site kill, continues with a partner wait, and grows through retries. Which recovery belongs to each link?
5. Why does RTO sit below MTD, and why is asynchronous replication lag the floor of achievable RPO?
6. Place backup and restore, pilot light, warm standby, and multi-site active-active on one ladder. Which rung can meet a drill that assumes the second site is already serving?
7. Why must a workflow store be both reachable and current enough from the surviving site?
8. What can a pod disruption budget limit, and why can it not stop a site death?
9. Why is topology a separate fact from replica count?
10. Why is a site drill a bounded chaos experiment, and what abort condition belongs on it?
11. Why is a multi-site language-model replica not a fungible web replica, and why is identity after failover the register row?
12. Why must readiness stay off the partner, and why does a startup probe hold traffic during weight load?
13. Why is a yearly sheet not total cost of ownership, and which two gates come before cost?
14. What remaining work can a patient, a coordinator, and a contact-center agent still do when a dependency is down, and who assigns clinical urgency?

## 11. Further reading

Public sources, summarized. They are background for the ideas. They are outside Al-Waha evidence. Read the primary pages. Figures printed on those pages stay on those pages.

**Timeouts, retries, jitter, deadlines, hedging, and breakers**

- Azure transient faults, retry, circuit breaker, and bulkhead. https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults https://learn.microsoft.com/en-us/azure/architecture/patterns/retry https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead
- AWS Architecture Blog, exponential backoff and jitter. https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
- gRPC deadlines and deadline propagation. https://grpc.io/docs/guides/deadlines/
- Google SRE, Addressing Cascading Failures. Retries, jitter, retry budgets, deadlines, hedging, degradation. https://sre.google/sre-book/addressing-cascading-failures/
- Dean and Barroso, "The Tail at Scale," 2013. https://research.google/pubs/the-tail-at-scale/
- Martin Fowler, "CircuitBreaker," 6 March 2014. https://martinfowler.com/bliki/CircuitBreaker.html
- Michael Nygard, *Release It!*, second edition. https://pragprog.com/titles/mnee2/release-it-second-edition/

**Cascade, overload, and remaining capacity**

- Google SRE, Handling Overload. https://sre.google/sre-book/handling-overload/
- Google SRE, Load Balancing in the Datacenter. https://sre.google/sre-book/load-balancing-datacenter/
- Google SRE, Monitoring Distributed Systems. https://sre.google/sre-book/monitoring-distributed-systems/

**Recovery objectives, the DR ladder, and lag**

- NIST SP 800-34 Rev. 1. MTD, RTO, RPO. https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- AWS REL13-BP01 and recovery strategies. https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html
- Google Cloud disaster recovery, including asynchronous replication. https://docs.cloud.google.com/architecture/disaster-recovery
- Google Cloud recovery testing. https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures
- *Building Secure and Reliable Systems*, disaster recovery. https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html

**Workflow store and durable work**

- Twelve-Factor processes. https://12factor.net/processes
- Temporal durable execution and event history. https://docs.temporal.io/durable-execution https://docs.temporal.io/encyclopedia/event-history
- AWS Step Functions. https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
- Google SRE data-processing pipelines and workbook. https://sre.google/sre-book/data-processing-pipelines/ https://sre.google/workbook/data-processing/
- Garcia-Molina and Salem, Sagas. https://dl.acm.org/doi/10.1145/38714.38742

**Topology, disruption budgets, probes, and chaos**

- Kubernetes topology spread, disruptions, disruption budgets, and probes. https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/ https://kubernetes.io/docs/concepts/workloads/pods/disruptions/ https://kubernetes.io/docs/tasks/run-application/configure-pdb/ https://kubernetes.io/docs/concepts/workloads/pods/probes/
- Principles of Chaos Engineering. https://principlesofchaos.org/
- Google SRE, Testing for Reliability. https://sre.google/sre-book/testing-reliability/

**Identity, TCO, and healthcare operations**

- FinOps terminology, total cost of ownership. https://www.finops.org/assets/terminology/
- FinOps for Data Center, TCO per workload. https://www.finops.org/framework/technology-categories/data-center/
- FinOps unit economics. https://www.finops.org/framework/capabilities/unit-economics/
- Nygard, architecture decision records. https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- NIST AI RMF Manage; WHO AI for health; DGA bilingual policies as regional background. https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ https://airc.nist.gov/airmf-resources/playbook/manage/ https://www.who.int/publications/i/item/9789240029200 https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf
- Course frameworks, glossary, and artifact catalog.

The morning chapter remains the morning chapter. This companion is the optional companion. The lab remains the place where Al-Waha files are read, the drill is run, and the two knowledge questions are answered.
