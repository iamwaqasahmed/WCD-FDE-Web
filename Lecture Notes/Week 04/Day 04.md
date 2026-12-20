# Week 4 Day 04 — Survive a site failure, a partner timeout, and a real date

Read this chapter before you open `Version 02/Week 04/Day 04/Student_Copy`. The lecture teaches the ideas of the day.

## 1. Field vignette

The operations room at Marwah Private Clinics is quiet until the booking screen stops moving. Marwah is a fictional clinic group. It runs outpatient booking for two hospitals and a network of neighborhood clinics. Patient data is processed on the group's own private cloud. That cloud has two sites, which the operators call site-west and site-east. A language model sits behind a booking assistant. An insurer, which the group calls Coverline, answers eligibility questions before a slot is offered. A coordinator queue holds approvals that have already started and are waiting for a person.

On the morning of a planned drill, site-west is taken down. The drill is meant to prove that the second site can carry the service. What the operators actually see is a spinner. The booking path is waiting on Coverline. Coverline is slow this morning. The path waits until the partner timeout, then fails. Patients who only wanted to know whether a referral was still pending cannot get an answer either, because the same screen treats every request as a booking, and every booking as a call to the insurer. Status questions sit behind those waits. The contact-center agent who takes the overflow calls has the same empty screen.

A coordinator had two approvals in flight when site-west died. Those approvals were held in the memory of the process that the drill killed. After the restart, the coordinator cannot find them. One patient is offered a slot that another patient already holds. The second site is healthy and idle. The balancer never listed it, so new traffic still names the killed site. The model copy on the second site carries an identity that nobody registered. Finance, asked later, says a graphics-processor purchase takes a long lead time. The group's published hours change sits on a date that the purchase cannot meet. The room still talks as if buying hardware is the recovery plan.

The first recovery the room attempts is a restart of the killed process. The process comes back on a site that the drill still holds down. The coordinator queue remains empty. A second attempt sends the booking path to a rented public accelerator "until Coverline recovers." Patient letters would then leave the private cloud. A third attempt marks both sites down because Coverline is slow, which treats a partner wait as a site death. Each of those attempts answers a different event with the wrong recovery.

The failure has three separate events mixed into one incident. A site died. A partner timed out. A purchase cannot arrive before a real date. Treating them as one outage produces the wrong recovery. Site death needs a move of new traffic onto a healthy replica, a resume of durable work, and a check that the serving identity matches the register. Partner timeout needs a stop on calling the insurer, a fallback that the design already named, and a patient sentence that still tells the truth. A purchase that misses the published date needs a procurement decision against that date, against residency, and against cost. This chapter teaches how to separate those events, how to keep a booking path from waiting out a partner timeout, how to keep in-flight work when a process dies, and how a deadline can make renting the winning choice.

## 2. Why this day exists in an FDE engagement

Week 4 is the movement in which the assistant is hardened, watched, and made able to survive failure. Day 1 put guardrails, deletion across stores, a privacy assessment, and a breach clock in place. Day 2 reconstructed an incident from telemetry and kept cached clinic hours honest when a circular changed. Day 3 held chat latency while a batch ran, and priced capacity at today's external rate.

Day 4 asks what happens when the place the service runs dies, when a partner the service calls dies, and when a purchase cannot meet the date the client already published. Those three questions look similar in a status meeting. They need different designs.

A forward deployed engineer is judged by whether the client can keep a working path when something fails. The client will later ask what the patient still sees, who resumes a pending approval, which replica is serving, and whether the capacity plan can be live before the hours change. Those answers have to stand without the author in the room.

Day 3 already used the quota the client holds today. Day 4 asks whether more capacity can exist before the published date. Hardware is a conversation with a clock. The clock is the date in force.

The day's artifacts are a failover note and a trade-off paragraph. They stay separate decisions. Operations cannot follow a page that mixes a drill result with a purchase preference. Finance cannot approve a page that never names the deadline.

A claim stays a claim until a file or a measurement supports it. A leader who says the second site is ready has made a claim. A drill that shows which site is serving is closer to a fact. A finance sentence about lead time stays a claim until the finance file and the finance interview support it.

The engagement already has a private-cloud deployment, a health probe, a registered model identity, a coordinator hold, a status read, and a rule that a timeout leaves the booking unmade. Day 4 adds survival of those properties across process death, partner slowness, and a real date.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Distinguish a replica, a site, a pod, a partner, and a model as different things that can fail, and name the recovery that belongs to each.
2. Explain failover as a timed sequence: detect the dead copy, move new traffic to a healthy replica, resume durable work, and confirm the serving identity, inside a time the drill names.
3. Separate recovery time from recovery point: restoring chat while dropping pending approvals meets neither the coordinator's need nor a serious recovery-point target.
4. Explain why an in-flight approval belongs in a workflow store that the surviving site can reach, and why rebuilding from a dead process drops that work.
5. Describe a circuit breaker as the switch that stops a booking path from waiting out a partner timeout, and distinguish timeout, retry, bulkhead, and fallback as separate tools around that switch.
6. State that a partner timeout is a separate event from a site failure, and choose a different recovery for each, including on a morning that holds both.
7. Design graceful degradation with a capability matrix: name what still works when the model is down, keep a status read available when booking cannot proceed, and keep a bilingual sentence the patient can use.
8. Compare rent and buy against three gates in order: time-to-capacity, residency and ownership, then cost. Explain why a deadline can make renting win, and why a later purchase can still be the later-year plan.
9. Write a failover note and a trade-off paragraph that an operator and an architect can use without the author.

These objectives are about judgment. They are the supportive ideas for the lab. They leave the day's files, measurements, and written answers for the lab itself.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to use the course frames: claim, request, and fact; in-force document beats a wish; clinical urgency stays with a clinician; zone and residency; smallest approach that can work; tool result beats a fluent sentence; system of record beats a dashboard; degrade safely.

You should already know the Al-Waha facts that earlier days released. The cluster's private cloud is the deployment target, and patient data may be processed there. Week 2 left a private-cloud URL, a health probe, and a deployment note. Week 2 Day 5 left a booking at Ain queued for a nightly file. Week 4 Day 2 left a board for latency, errors, and tool failures, and a cache that drops when the Ramadan circular changes. Week 4 Day 3 left the registered adapters on one process, chat inside its latency while the batch runs, and a capacity table at today's external price. Week 1 already taught that a timeout leaves the booking unmade, that a workflow can stop for a coordinator, and that a patient can ask for status.

Today's background already says the site drill is open. You leave with two replicas, traffic on site-b after site-a dies, the breaker open on insure, and a rent-versus-buy draft that meets 8 February. A booking path that waits on insurance, or a purchase that cannot arrive before Ramadan, is not done.

This chapter leaves the lab steps to the Student Copy. Commands, paste blocks, and file replacements stay in that folder. Hashes, drill budgets, partner timeouts, failover second counts, purchase lead-time counts, week counts, prices, hospital identifiers, and every date besides 8 February stay in the day's files. The Al-Waha trade-off paragraph, and the question of what still works when the Al-Waha model is down, belong to the lab after you have read those files.

## 5. Mental model

Hold the objects of the morning separately. Collapsing them produces the wrong recovery.

A **replica** is an interchangeable serving copy of the service. Replicas are fungible when they serve the same registered identity and read durable state from outside process memory. A **site** is a failure domain: a place whose death can take every process on that place with it. Two sites can each hold a replica. A **pod**, or serving process, is the disposable worker. The drill kills a process. The site is the failure domain that process sat in. Collapsing replica, site, and pod produces a restart of the dead worker as if that restart were a site recovery.

A **balancer** is the membership list plus the health rule. It must know both replicas. New traffic goes to a replica that is ready to take work now. A healthy idle second site is a membership failure. The copy is up. The route never listed it.

**Health for traffic** is readiness: can this copy take new work now. **Liveness** is a different question: should this copy be restarted. A partner outage must leave a healthy site marked ready. A liveness rule that restarts sites because a partner is slow turns a partner event into a site event.

A **partner** is an outside system the booking path calls. An insurer that answers eligibility is a partner. Partner health answers a different question from site health: should we still call this dependency. When the partner is down, the recovery is to stop calling it. Site failover is the recovery for a dead site.

A **circuit breaker** is the switch on that failing partner. Closed means the path still calls and still waits, subject to a timeout. Open means the partner is left uncalled and the caller returns at once. Half-open means a later trial call is allowed through to see whether the partner has recovered. After open, the client still needs a **fallback**: the remaining action the design already named.

A **timeout** is the bound on one outbound wait. A **retry** is a second attempt after a transient fault. A **bulkhead** is a pool split so that waits on one dependency cannot consume the workers that another path needs. These four tools sit beside the breaker. They are distinct.

A **model** is the language model the assistant uses for some replies. When the model is down, some work can still proceed. A status read that already has its text in a system of record can still return that text. **Graceful degradation** is the planned reduction that names remaining work.

An **in-flight approval** is a pending approval that was already started. It lives in a **workflow store**, which is the system of record for a hold that already started. The coordinator queue is a view of that store. The pod executes the next step. A process restart that cannot see the store has lost the coordinator's work.

A **deadline** is a procurement clock. Time-to-capacity is whether a route can be live before that clock. Residency is whether patient data stays in the allowed zone while that route runs. Cost is the later comparison, after the first two gates have been passed.

The mental model is a map of failure classes.

| What failed | What it is | First recovery |
| --- | --- | --- |
| One private-cloud site | A failure domain the service runs in | Fail over new traffic to the healthy replica; resume the store; confirm identity |
| A partner such as an insurer | An outside dependency | Open the breaker; keep the booking path off the partner; use the named fallback |
| The language model | A serving dependency | Degrade: keep the reads that the system of record can still answer |
| A process that held approvals in memory | Local state on a disposable worker | Resume the same identifiers from the workflow store |
| A purchase that misses the date | A procurement lead time | Choose the route that can be live before the date, inside the allowed zone |

A second table keeps a combined morning honest.

| Event on the same morning | Health question | Recovery |
| --- | --- | --- |
| Site killed by the drill | Can this replica take traffic | Move new traffic; resume durable work; confirm identity and remaining capacity |
| Partner slow or silent | Should we still call this dependency | Timeout the call; open the breaker; fall back; keep status on its own pool |
| Model unavailable | Can a remaining read still be answered from a system of record | Degrade by request kind; keep bilingual sentences; hand emergency wording to a human |
| Purchase unable to meet the date | Can this route be live before the published clock | Apply time-to-capacity, then residency, then cost |

A site recovery applied to a partner timeout still waits on the insurer. A partner recovery applied to a site death leaves traffic on a killed replica. A missed purchase date treated as an outage produces an incident note. The breaker protects the sites from a partner wait.

The morning sequence is: classify; if a site died, detect, withdraw, send new traffic, resume the store, confirm identity and remaining capacity; if a partner is failing, bound the wait, open the breaker, and take the fallback; degrade the patient view; separately, compare rent and buy against the date.

## 6. Decision rules and heuristics

Use these rules when a client mixes a drill, a partner outage, and a procurement conversation in the same morning.

**Classify before you recover.** Ask what died: a site, a partner, a model, a process, or a date. Write the class in one sentence. If the sentence names two classes, split the incident. Two classes need two recoveries. A combined morning still has two recoveries, applied in a named order.

**Place both replicas before you trust a drill.** A service that only ever ran on one site cannot fail over. The balancer needs both replicas listed. A design that places only the killed site will keep sending traffic to a site that is down. A healthy idle second site is evidence that membership failed.

**Use readiness for traffic.** Send new work to a replica that can take work now. A partner that is slow is a reason to stop calling that partner. It is a weak reason to mark a healthy site down. Keep liveness for a process that should be restarted.

**Send new traffic to a replica that is still healthy.** After the killed site is down, the serving site is the other replica. A route that still points at the dead site has failed to fail over, even if the second site is up. In-flight requests on the killed process may fail. The failover note has to say which of those two things happened: the in-flight request, and the new request.

**Confirm remaining capacity after the move.** Day 3 already treated the live desk as a load that needs a reserve. After one site dies, the surviving site has to carry the live desk. A route that moved onto a site that cannot carry that desk is a missed recovery, even if the membership list looks correct.

**Resume in-flight approvals from the workflow store.** Pending work that was already started keeps its identifier. The store is the system of record for that hold. The pod is a worker. Resume is idempotent: the same identifier, the same pending status, and no second hold for a patient who already had one. Confirm that the surviving site can reach the store. Compute failover with the store still only on the dead site recovers the chat process and loses the coordinator's work.

**Keep the registered model identity on the serving site.** The serving replica advertises the model the register already holds. An extra identifier that the register does not hold stays off. The habit is identity: the serving site matches the register.

**Bound every partner call, then open the breaker when the partner is likely to fail.** A timeout stops one wait. A retry helps a transient blip. A breaker stops calling a partner that is likely to fail. Retry through an open breaker recreates the wait. After open, send the booking to the rules worker the design already named. Eligibility that cannot be confirmed waits for a person. A timeout still leaves the booking unmade. Week 1 already taught that rule. Day 4 adds that the path should stop waiting.

**Keep status reads off the booking wait pool.** A bulkhead isolates the workers that status needs from the workers that booking uses to call a partner. If partner waits occupy every worker, status queues behind booking even when the clinic record can still answer.

**Degrade by naming what still works, using a capability matrix.** Write request kind, dependency down, remaining action, patient sentence, and human step. Fail closed on an unsafe write. Fail useful on a read the system of record can still answer. Model-down, partner-down, and site-down produce different remaining work. One empty error for all three is the failure. Drill the unused degraded path, or it will not work on the morning it is needed.

**Compare rent and buy through three gates, in order.** First, time-to-capacity: can the route be live before the published date. Second, residency and ownership: does patient data stay in the allowed zone, and who operates the capacity. Third, cost. A cheaper purchase that misses the date fails the first gate. A rented accelerator that would process patient data outside the private zone fails the second gate even if it meets the date. Write the deadline first. Write the purchase lead time from the finance file and the finance interview. Lead time starts when the purchase can start. Buying remains available for a later date a later purchase can meet.

**Bill each hospital its own share when the files give shares.** A cluster-wide backlog billed in full to every hospital is a claim about money that the share file does not support. A hospital that still receives a nightly file does not gain a live slot API because someone billed it a share.

**Write the failover note and the trade-off paragraph as separate decisions.** The failover note is about sites, approvals, the breaker, and the patient. The trade-off paragraph is about rent, buy, residency, and the deadline. Mixing them produces a page that operations cannot follow and finance cannot approve.

**Keep clinical urgency with a clinician, including during degradation.** A degraded booking path still leaves urgency with a clinician. Emergency wording still goes to a human. A spinner is an operational failure.

**Keep residency in force during failover.** Patient data processed on the private cloud stays on the private cloud when traffic moves from one site to the other. The external model remains for content the cluster has classed as public.

Evidence that would change these decisions is concrete. A drill that shows the second replica serving inside the named budget turns a readiness claim into a fact. A store the surviving site cannot reach turns a resume plan into a redesign. A partner that answers inside the timeout keeps the breaker closed. A sourced lead time that lands on or before the deadline reopens the buy route, provided residency and cost still hold.

## 7. Technical foundations

This section defines the terms, states the decision each term serves, and names the failure that follows if the term is ignored.

### Replicas, sites, pods, and health

A **replica** is a running copy that can take traffic. Replicas are interchangeable when they present the same registered identity, speak the same contract, and read durable state from outside process memory. Kubernetes documents a ReplicaSet as a stable set of identical pods, and a Service as the front that lets clients treat those pods as fungible. See https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ and https://kubernetes.io/docs/concepts/services-networking/service/.

A **site** is a failure domain. Power, network, storage, or a drill can remove every process on that site together. Two replicas on one site share that domain. Two replicas on two sites give a second place to run. Active-active and warm standby are background patterns mapped to recovery objectives. See https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html and https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html. This day's drill is narrower: both replicas placed, one site killed, new traffic on the healthy copy.

A **pod**, or serving process, is the disposable worker. See https://kubernetes.io/docs/concepts/workloads/pods/. Twelve-factor processes are stateless: durable data lives in a backing service, and a restart wipes local memory. See https://12factor.net/processes. A restart of the killed process on the same dead site has treated a failure domain as a worker.

**Readiness** asks whether this copy can take new work now. A copy still loading weights, attaching to the store, or warming a cache is unready, and the balancer withholds traffic. **Liveness** asks whether this copy should be restarted. Kubernetes documents both probes and warns that a careless liveness rule can cascade. See https://kubernetes.io/docs/concepts/workloads/pods/probes/. After a site kill, the surviving copy has to be ready, and the probe has to report the registered identity. A partner outage must leave a healthy site marked ready. Ignored, the result is a healthy idle second site, or a restart that never moves traffic.

### Balancer and load

A **balancer** holds membership and applies a health rule. Google's writing on datacenter load balancing sends work only to healthy interchangeable backends. See https://sre.google/sre-book/load-balancing-datacenter/. A copy that is healthy and absent from the list receives nothing. A copy that is listed and unready should receive nothing.

New traffic goes to a replica that is still healthy. Requests that were on the killed process may fail. New requests should land on the healthy replica. The failover note has to say which of those two things happened.

After one site dies, remaining capacity is a Day 3 fact. The surviving site has to carry the live desk. A route moved onto a site whose quota cannot hold that desk has completed a membership change and missed the recovery. See https://sre.google/sre-book/handling-overload/. Day 4 adds: which replica is serving, and can that replica carry the desk.

### Failover, RTO, RPO, and the drill

**Failover** is the movement of new traffic after a site dies. It is a timed sequence: detect that the copy is gone; decide that the other copy should serve; withdraw the dead copy from membership; send new traffic to the healthy replica; resume durable work from the store; confirm that the serving identity matches the register; confirm that the patient path still has its remaining work.

A **budget** is the time that movement must finish inside. The drill file names the budget. The lecture leaves that figure in the file. A failover that eventually works, after the budget has passed, is a missed failover. An on-call engineer needs the detection, the moment the second site started serving, and the budget the file named.

**Recovery time objective (RTO)** is the maximum acceptable time between interruption and restored service. **Recovery point objective (RPO)** is the maximum acceptable loss of durable work. AWS Well-Architected asks teams to define both from business impact and treats them as independent. See https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html. Google Cloud maps the same pair onto infrastructure outage. See https://docs.cloud.google.com/architecture/disaster-recovery. NIST SP 800-34 places RTO and RPO inside contingency planning. See https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final.

On this morning, RTO is the clock on restoring the patient path. RPO is the clock on durable work. A site move that restores chat and drops pending approvals has restored a screen and lost the coordinator's holds. The failover note has to say that approvals resumed, with the same identifiers, from the store.

**Failback** is a later, controlled return to the original site. Automatic failback onto a flapping site is a second incident. **Split-brain** is two sites both believing they are primary, which can double-offer a slot. The drill's serving site is one named replica.

A drill is proof. Failover stays unproven until the secondary site actually serves. See https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html and https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures. See also https://sre.google/sre-book/embracing-risk/ and https://sre.google/sre-book/testing-reliability/. A slide that says the second site is ready is a claim. Serving is watched through latency, traffic, errors, and saturation. See https://sre.google/sre-book/monitoring-distributed-systems/. A site drill adds which replica is serving after the kill.

### Workflow store and in-flight work

Week 1 already used a workflow that stops for a coordinator. An approval waiting for that coordinator is in flight, with an identifier, a status, and a store. A **hold** is a short reservation. Losing the identifier and offering the slot again is a compensation failure: a second patient can be offered the same slot.

Sticky sessions, which pin a visitor to one process because that process holds the session in memory, fail on restart. Approvals in pod memory are the same mistake. See https://12factor.net/processes. The **workflow store** is the system of record for a hold that already started. The coordinator queue is a view of that store. After failover, the identifiers in the store and the identifiers the coordinator sees have to match.

**Resume** is idempotent: the same identifier, the same pending status, and no second hold for a patient who already had one. Temporal documents durable execution as progress that survives a worker crash. See https://docs.temporal.io/durable-execution and https://docs.temporal.io/encyclopedia/event-history. AWS Step Functions keep workflow history and can wait on a human approval. See https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html. Those products are illustrations. The course object remains the workflow store.

The store must be reachable from the surviving site. Compute failover with the store still only on the dead site recovers a chat process and recovers no pending approval. Store topology for the rehearsal client stays in the lab files and the architect interview.

Day 4 adds survival of the Week 1 coordinator stop across process death. See https://dl.acm.org/doi/10.1145/38714.38742, https://sre.google/sre-book/data-processing-pipelines/, and https://sre.google/workbook/data-processing/.

### Timeouts, retries, and bulkheads

A **timeout** is a bound on one outbound wait. Nygard's *Release It!* treats timeouts at integration points as a stability requirement: waiters consume threads, connections, and memory until the bound fires. See https://pragprog.com/titles/mnee2/release-it-second-edition/ and https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults.

A **retry** is a second attempt after a fault that may be transient. See https://learn.microsoft.com/en-us/azure/architecture/patterns/retry. Retry helps a blip. Retry against a partner that is likely to stay down adds load and occupies the caller. Retry needs a bound, a delay, and an idempotent operation. A booking write retried without an idempotency key can create two holds.

Timeout, retry, and breaker are different tools. A timeout ends one wait. A retry tries again. A breaker refuses to start the call. Retry through an open breaker recreates the wait. See https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker.

A **bulkhead** isolates pools so that one dependency cannot exhaust the caller. See https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead. Partner waits must leave a pool that status reads can still use. If booking and status share one unbounded pool, a slow insurer queues status behind booking.

Nygard also names fail-fast and shed-load. Google SRE cascading-failure writing treats deadlines, load shedding, and degraded results as the same family of protections. See https://sre.google/sre-book/addressing-cascading-failures/ and https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/self-healing.

### Circuit breaker, Fowler and Nygard

A **circuit breaker** is a switch with three useful states. **Closed** means the path still calls the partner and still waits, subject to the timeout. Failures are counted. **Open** means the path leaves the partner uncalled and returns at once. **Half-open** means that after an interval a small probe is allowed through to see whether the partner has recovered.

Martin Fowler's circuit-breaker note, dated 6 March 2014, is the primary short source. See https://martinfowler.com/bliki/CircuitBreaker.html. Remote calls hang until a timeout. Many waiters exhaust resources and cascade. The breaker wraps the call, counts failures, trips, returns immediately, and alerts. Reset by trial after an interval produces half-open. Ordinary business failures belong in regular logic. Operations must be able to trip or reset the breaker. After open, the client still needs a **fallback**: fail the operation, queue the work, or return a remaining result that is good enough.

Nygard's second edition treats the breaker as fail-fast, beside timeouts, bulkheads, and shed-load. See https://pragprog.com/titles/mnee2/release-it-second-edition/. Azure adds monitoring, manual override, and the duty to handle the exception the open breaker returns. See https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker.

The day's graded decision remains the **open** state: the booking path leaves the insurer uncalled and does not wait out the timeout. Half-open is professional context for later recovery of the partner path. Operations also need a manual trip and a manual reset.

Trip evidence is a run of timeouts, connection failures, or a failure rate over a window. After open, booking goes to the rules worker already named. Eligibility that cannot be confirmed waits for a person. A timeout still leaves the booking unmade. An open breaker with no fallback returns an empty failure. The breaker is aimed at one partner. Opening it leaves the sites where they are.

### Graceful degradation

**Graceful degradation** is a planned reduction in capability that keeps a useful service. Google SRE describes it as doing less work, or cheaper work, so remaining capacity still produces a useful result. The unused degraded path must be exercised. See https://sre.google/sre-book/addressing-cascading-failures/, https://sre.google/sre-book/handling-overload/, and https://google.github.io/building-secure-and-reliable-systems/raw/ch08.

A **capability matrix** is the working form of that plan. Each row is a request kind. Columns name the dependency that is down, the remaining action, the patient sentence, and the human step.

| Request kind | Dependency down | Remaining action | Patient sentence | Human step |
| --- | --- | --- | --- | --- |
| Status of a referral or booking | Language model | Return the text already held in the system of record | The clinic-record sentence, in the language of the request | None, unless the patient uses emergency wording |
| Status of a referral or booking | Partner insurer | Return the same clinic-record text; status can proceed without eligibility | The same remaining sentence | None, unless emergency wording appears |
| Booking that needs eligibility | Partner insurer, breaker open | Keep the partner uncalled; send the booking to the rules worker | A usable sentence that a hold or a queue is in place | Coordinator or eligibility clerk when confirmation needs a person |
| Booking write that would be unsafe | Required store or identity unavailable | Refuse the write | A sentence that the booking cannot complete now | Contact-center agent if the patient is on the phone |
| Any request with emergency wording | Any dependency | Hand the wording to a human | A sentence that a person will take the conversation | Clinician or designated human path |
| Hours or public leaflet question | Language model, cache or retrieval still up | Answer from the in-force cached or retrieved text | The published hours or leaflet sentence | None |

Fail closed on an unsafe write. Fail useful on a read the system of record can still answer. Week 1 fail-closed meant that a timeout leaves the booking unmade. An empty body on a status read is the weak sense: the whole patient reply becomes an error even when the clinic record can still answer.

Status is a read of a referral or a booking that already has text in a system of record. When the model is down, that read can still return its text. If the partner breaker is open, booking leaves the partner uncalled and goes to the rules worker, with a usable sentence.

Model-down, partner-down, and site-down produce different remaining work. One empty error for all three is the failure. Degraded replies still use Arabic or English sentences in the language the patient used. See https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf as regional background. Course laws stay fictional.

The contact-center agent needs the same remaining reads. Cached hours that still show the old times after the circular changed were Day 2's failure. WHO keeps humans in control of care decisions. See https://www.who.int/publications/i/item/9789240029200. NIST AI RMF Manage asks for monitoring, incident response, and recovery. See https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ and https://airc.nist.gov/airmf-resources/playbook/manage/. Urgency stays with a clinician.

### Partner timeout versus site failure

A **timeout** is a wait that ended without an answer. Week 1 already ruled that a timeout leaves the booking unmade. Day 4 adds the classification. A partner wait and a killed site are different events, and each can leave the other object healthy.

Two probes, two health domains. Site health answers whether this replica can take traffic. Partner health answers whether the path should still call this dependency.

| What actually failed | Weak classification | Wrong recovery | What remains broken |
| --- | --- | --- | --- |
| Partner timeout | Treated as a third site | Fail over healthy sites | Booking still waits on the insurer |
| Site death | Treated as a partner | Open the breaker | Traffic stays on the killed replica |
| Model down | Treated as site death | Fail over or restart sites | Remaining reads still return an empty body |
| Purchase misses the date | Treated as an outage | Incident note | The desk still lacks capacity on the published day |

A partner wait occupies workers on healthy sites. Status queues behind booking. The breaker protects the sites from the partner. Failover leaves that wait in place, and can carry the cascade onto the surviving site.

The two events can happen on the same morning. Combined-morning order is: classify; fail over sites; resume the store; open the breaker; degrade the patient view; then write the trade-off as a separate decision. The released lab sequence is the same judgment: drill, replicas, failover, breaker, patient view, trade-off. Day 4 stops the wait, and treats that stop as a partner recovery.

### Rent versus buy against a date

**Buy** means a purchase with a lead time. **Rent** means capacity that can be in place without that lead time. **Lead time** starts when the purchase can start. The **deadline** is the date the capacity must meet. Three gates apply, in order.

**Time-to-capacity** is the first gate. If the purchase lead time lands after the deadline, the purchase misses. Renting wins that comparison when renting can be live on or before the deadline. A cheaper yearly sheet assumes the hardware is present. Day 3 already priced today's quota. Day 4 asks whether more capacity can exist before the published date.

**Residency and ownership** is the second gate. A rented accelerator that would process patient data outside the private zone fails this gate even if it meets the date. Ownership asks who operates the capacity and whether patient data stays on the private cloud.

**Cost** is the third gate. Buying wins when the purchase arrives on time and still meets cost, quota, and ownership constraints. Utilization and residual value belong to a later-year sheet. A deadline can make renting win even when buying looks cheaper on a yearly sheet.

Finance files and the finance interview hold the client figures. Public GPU essays that quote street prices and week counts stay out of this chapter. Purchase lead time and rental time-to-capacity are different clocks. Buying remains available for a later date a later purchase can meet.

The trade-off paragraph follows an architecture-decision shape: context, decision, refused option, consequences. See https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions.

### Serving identity after failover

Week 2 already required a health probe that reports the registered model identity. After failover, the serving site has the same duty. The **register** is the list of models the cluster allows. An extra identifier that appeared on the second site stays off until it is registered. A replica is fungible only if it serves that registered identity. The lecture prints no identity value. The lab reads the register and the serving site.

## 8. Worked example on the parallel case

Return to Marwah Private Clinics. The facts below are invented for this parallel case.

Marwah's private cloud has site-west and site-east. On a normal morning both replicas sit behind the balancer. New traffic is split across healthy replicas. Each replica serves the registered model identity the group already published. The booking assistant can read referral status from the clinic record. A booking that needs eligibility calls Coverline. A coordinator approval, once started, is written to the workflow store with an identifier and a pending status. The store is reachable from both sites. Status reads use a worker pool that booking's Coverline calls cannot exhaust.

The drill kills site-west. Site-east remains up. The first Marwah design places only site-west. After the kill, the balancer still sends traffic to site-west. Patients see timeouts. Site-east is healthy and idle. The recovery starts by placing both replicas, then sending new traffic to site-east. In-flight requests that were on the killed process fail. New requests land on site-east. The failover note records that site-west is down and site-east is serving, and it records whether the movement finished inside the invented drill budget of two minutes. The note also records that site-east still has enough remaining capacity for the live desk. A later failback to site-west waits until site-west is stably healthy. Automatic failback is refused.

Two coordinator approvals were pending when site-west died. Their identifiers were `apr-west-1` and `apr-west-2` in this invented case. They lived in the workflow store. The first Marwah restart rebuilt the coordinator queue from the dead process and found nothing. The filled design resumes those two identifiers from the store. The coordinator sees the same pending work. No new hold is invented for a patient who already had one. The surviving site can reach the store. A design that had left the store only on site-west would have moved chat and lost both approvals, which would miss the invented recovery-point need even if chat returned inside the two-minute window.

Coverline is slow on the same morning. The first booking path calls Coverline and waits until the partner timeout. The wait occupies the booking workers. Status questions sit behind those waits. The filled design classifies Coverline as a partner. Each Coverline call has a timeout. A single slow answer may be retried once if the fault looks transient and the write is idempotent. When timeouts repeat, the breaker opens. The booking path does not call Coverline. Retry through the open breaker is refused. The booking goes to the rules worker. Eligibility that cannot be confirmed is held for a person. Status reads continue on their own pool and still return clinic-record text. After a later interval the breaker may half-open and send one trial call. That trial is operations context. The morning's patient path stays on the fallback while the breaker is open. Operations can trip or reset the breaker by hand if Coverline announces maintenance.

The language model on site-east is down for a later slice of the drill. A patient asks whether a referral is still pending. The status row already has its text in the clinic record. The filled design returns that text. A second patient asks to book. The booking does not wait on Coverline. It goes to the rules worker. The patient reply is a usable sentence in Arabic or English, matching the language of the request. Emergency wording is handed to a human. The contact-center agent uses the same status read. The unused degraded path had been drilled the week before, so the empty-body habit from the first design does not return.

The model copy that someone started on site-east carries an identity the register does not hold. The filled design leaves that copy off. The serving replica matches the register. The failover note records the identity check without treating an unregistered copy as extra capacity.

Finance at Marwah is asked about capacity for a published hours change on 19 March, an invented date for this parallel case. The invented finance note says a GPU purchase started on the day of the drill needs eleven weeks, and that rented capacity inside Marwah's private cloud can be live in four days. The trade-off paragraph writes the deadline first, then the purchase lead time with its source, then the residency gate, then cost. The rent route meets 19 March and keeps patient data on the private cloud. The paragraph refuses a purchase that cannot be live in time. It also refuses a rented public accelerator that would take patient letters off the private cloud, even though that route could meet the date. Buying remains available later, once a purchase started on a later day can meet a later date. Utilization on a later-year sheet is recorded as a later question.

Marwah also has two hospitals with different shares of a waiting backlog. Hospital Qamar holds forty percent of the invented backlog. Hospital Layl holds sixty percent. The first capacity sheet billed the full backlog to each hospital. The filled sheet bills each hospital its own share. One neighborhood clinic still receives appointments through a nightly file. Billing it a share leaves that nightly-file constraint in place.

The Marwah failover note, written to the professional bar, would contain six movements: both replicas named; the drill result, with the killed site and the serving site, inside the invented budget; remaining capacity on the serving site; approvals resumed from the workflow store with the same identifiers; Coverline named as a partner, with the breaker open, no retry through open, and the booking path leaving it uncalled; and the patient view, with status still working, booking kept off the insurer, bilingual sentences, and emergency wording on the human path. The trade-off paragraph would contain rent, buy, the deadline, the sourced lead time, the residency gate, cost, and the hospital shares, each with a source. Those Marwah sentences are a parallel-case illustration. They answer Marwah. They leave the rehearsal client's files unread.

## 9. Judgment under client constraints

A client rarely presents Day 4 as a clean list of failure classes. The architect may say the second site is ready. Finance may say buying is the serious option. The contact center may say patients are waiting. Each sentence is a claim until a file or a drill supports it.

The enterprise architect is the person who can say which site is the second private-cloud site, where in-flight approvals live, whether the store is reachable from the surviving site, and whether the insurer is a partner. Interview notes keep their words apart from your interpretation. If the architect says approvals live in the workflow store, that sentence is a fact you can point at after the interview. If the architect says the second site is ready, that sentence stays a claim until the drill names the serving replica.

Finance is the person who can say the purchase lead time and whether a purchase started on this release meets the deadline. The notes record the lead time and the rent route as their words. The lab files and the interview hold the figure. A trade-off paragraph that invents a lead time has left the evidence. Buying as seriousness is a preference. Unread lead time is the missing fact. The date in force is the constraint the preference has to meet.

Ramadan hours are an operating constraint. The cluster publishes clinic times for Ramadan, and those times differ from the rest of the year. The Day 4 deadline sits on 8 February, before those hours. A purchase that cannot arrive before then leaves the service without the capacity the hours change assumes. The constraint is operational. The lecture leaves the Ramadan start date in the client's calendar files.

Saudi bilingual service is an operating constraint. Patient sentences may need to work in Arabic and English. A degraded reply still has to be usable in the language the patient used. Phone-only access is an operating constraint for later adoption work. On Day 4 the narrower point is that a patient who can only reach the service by phone still depends on a contact-center agent whose tools survive the drill. If status reads fail closed when the model is down, the agent has nothing honest to say.

Clinical safety stays in force during an outage. A clinician assigns urgency. The assistant leaves that decision with the clinician. Emergency wording still goes to a human. A degraded path that starts sorting urgency because the model is unavailable has left the safety constraint.

Zone and residency stay in force during failover. Patient data processed on the private cloud stays on the private cloud when traffic moves from one site to the other. The external model remains for content the cluster has classed as public. A scramble that sends a status read to the external model because the private-cloud model is down has left the zone. A rented accelerator that meets the date and processes patient data outside the private zone has failed the second procurement gate.

A hospital that still runs on a nightly file remains on that constraint after failover. A second private-cloud site that is serving does not create a live API at a site whose scheduler only drops a file. Week 2 Day 5 already left that booking queued. Ain remains on the nightly-file constraint after the drill.

Hospital shares, when the files give them, stay with the files. The lecture prints no share figure and no hospital identifier. A cluster-wide backlog billed in full to every hospital is a claim the share file can refute. The lab is where those figures are read.

The architect's claim, the finance lead time, the bilingual sentence, the clinician's urgency, the residency rule, and the nightly-file hospital are constraints on the same morning. The failover note records the operational recoveries. The trade-off paragraph records the date, the sourced lead time, and the refused route.

## 10. How this appears in Al-Waha

This section uses only facts already released by this morning. It asks questions. It does not answer them.

The case README already says the cluster's private cloud has two sites, and that this is where the cluster will let you deploy. Week 2 left one private-cloud URL. Today's background says the site drill is open. You leave with two replicas, traffic on site-b after site-a dies, the breaker open on insure, and a rent-versus-buy draft that meets 8 February. A booking path that waits on insurance, or a purchase that cannot arrive before Ramadan, is not done.

Ask yourself, and then answer from the day's files and the lab:

- After site-a dies, which replica should receive new traffic, and what evidence shows that it is serving?
- Where do in-flight approvals live, and what happens to them if the design rebuilds from the process the drill killed?
- Can the surviving site reach the store that holds those approvals?
- Is insure a site, or a partner, and what should the booking path do while the breaker is open?
- What still works when the model is down?
- Why can a deadline make renting win?
- Which date must the rent-versus-buy draft meet, and which operating hours sit after that date?
- If a rented route could meet the date and would process patient data outside the private cloud, which gate would that route fail?
- If each hospital has its own share of a backlog, what is wrong with billing every hospital the same full figure?
- Does a hospital that still books through a nightly file gain a live slot because the second private-cloud site is serving?
- What should a patient still be able to do, in Arabic or English, while a dependency is down?
- Who assigns clinical urgency if a patient uses emergency wording during the drill?
- After failover, what must remain true of the serving model identity?

Write the failover note and the trade-off paragraph from the files. Copy figures only from a named source. Leave the Al-Waha trade-off paragraph for the lab. The two knowledge questions remain lab work: what still works when the model is down, and why renting wins the deadline.

## 11. Failure modes of weak FDE work

Weak work on a day like this fails in ordinary ways. The list below is generic.

**One incident name for three failures.** The engineer writes "the cloud is down" and applies one recovery. The partner stays on the booking path. The purchase date stays unexamined.

**Failover as a hope.** The second site exists on a slide. The balancer still names the killed site. The drill is skipped because the slide looks complete.

**Replica, site, and pod collapsed.** The engineer restarts the killed process and calls the restart a failover. Traffic still names the dead site. The second site stays idle.

**Liveness aimed at a partner.** A probe restarts healthy sites because the insurer is slow. The partner event becomes a site event. Remaining capacity falls while the partner is still the real failure.

**Approvals in process memory.** The coordinator queue looks fine until the process dies. After the restart, the engineer recreates holds by hand and loses the original identifiers.

**Store left on the dead site.** Chat returns on the surviving site. The coordinator queue is empty because the store never failed over. Recovery time looks acceptable. Recovery point has already been missed.

**Waiting as caution.** The booking path waits on the insurer because a timeout feels safer than a rules worker. Patients wait. Other requests queue. The timeout still leaves the booking unmade.

**Retry through an open breaker.** The breaker trips, and the client retries anyway. The wait returns. The partner receives load while it is trying to recover. Status queues behind the retries.

**Status and booking on one pool.** Partner waits occupy every worker. A status read that the clinic record can answer sits behind those waits.

**Failing closed on every request.** Status reads that the system of record can answer become empty errors because the model is down. The contact-center agent inherits the empty body.

**Degraded path never drilled.** The matrix exists in a design note. The morning of the outage is the first time the remaining sentence is generated. The path fails.

**Buying as seriousness.** A purchase is treated as the adult choice. The lead time is unread. The deadline is treated as a wish.

**Rented capacity that leaves the zone.** A rental meets the date and processes patient data outside the private cloud. Time-to-capacity passed. Residency failed.

**Identity forgotten after the move.** The second site serves an unregistered model. The serving site after failover no longer matches the register.

**Failback flap.** The original site returns briefly, traffic moves back, and the site dies again. The second incident was optional.

**Split-brain writes.** Both sites accept bookings after a partial failure. One slot is offered twice.

**A cluster figure billed to every hospital.** Finance receives a sheet that charges the full backlog to each hospital. The share file is unused.

**A failover note that needs the author.** The note says the drill went well. It does not name the replicas, the serving site, the store, the partner, or the patient view.

**A trade-off paragraph that is a preference.** The paragraph says renting is more flexible. It does not name the deadline, the lead time, the residency gate, or the source.

**Clinical work during an outage.** The degraded path starts sorting urgency because the model is unavailable. Urgency stays with a clinician.

**Residency forgotten in the scramble.** A status read is sent to the external model because the private-cloud model is down. Patient data leaves the zone the cluster allows.

## 12. Field checklist

Use this list on a client site. It is a habit list for the ideas of the day.

1. Name the failure class: site, partner, model, process state, or date. Split a sentence that names two classes.
2. Confirm both replicas are placed and that readiness is known for each. Keep a partner outage from marking a healthy site down.
3. After a site kill, confirm new traffic is on the healthy replica, inside the budget the drill file names.
4. Confirm remaining capacity on the serving site can still carry the live desk.
5. Confirm the workflow store is reachable from the serving site, and that in-flight approvals resume with the same identifiers.
6. Confirm the serving site matches the register. Leave an unregistered model off.
7. Confirm the partner is classified as a partner. Bound the call. Open the breaker. Refuse retry through open. Keep status on its own pool.
8. Name what still works when the model is down, using a capability matrix. Keep those reads available. Drill the unused path.
9. Confirm degraded sentences in the patient's language. Keep emergency wording on the human path. Leave urgency with a clinician.
10. Keep patient data on the private cloud during failover, and after any rented route is chosen.
11. Read the purchase lead time from finance. Read the deadline from the date in force. Apply time-to-capacity, then residency, then cost.
12. Bill each hospital its own share when shares exist.
13. Keep a nightly-file hospital on its nightly-file constraint.
14. Write the failover note so an on-call engineer can follow it.
15. Write the trade-off paragraph so finance and architecture can see the refused route.
16. Mark every number as said, counted, or measured, and cite the file.

## 13. Artifact standard

Day 4 produces two written pieces: a failover note, and a trade-off paragraph. The catalog in this book states the professional bar for artifacts in general. This section states the bar for these two.

### Failover note

**Purpose.** Tell operations what happened in the drill and what the service does now.

**Must contain.** The two replicas. The drill result, naming the killed site and the serving site. Whether new traffic moved inside the budget the file names. Remaining capacity on the serving site. The place in-flight approvals resume from, and confirmation that the surviving site can reach that store. The partner, the breaker, and the fact that the booking path does not call the partner while the breaker is open. The patient view: what still works, what a booking does while the partner is down, and the language of the remaining sentence. The identity check against the register.

**Must not claim.** That the drill succeeded, with no serving site named. That the insurer is a site. That approvals were recovered from the dead process. That the patient reply failed closed when a status read could still return. A budget or a timeout copied onto the page without a source. An unregistered model treated as extra serving capacity.

**Traceability.** A later reader can match the note to the drill, the store, the breaker, and the patient path. The note can be followed without the author.

A strong failover note is a short operations page with named parts. It separates in-flight requests that failed with the killed process from new requests that landed on the healthy replica.

### Trade-off paragraph

**Purpose.** Record the rent-versus-buy decision against a real date.

**Must contain.** The deadline, including that it sits before the published hours change. The buy route and the purchase lead time, with a source. The rent route and whether it meets the deadline. The residency and ownership gate. Cost, after the first two gates. The hospital split, if the day's files give shares. The refused option, and what would change the decision, such as a purchase that can arrive on time, or a rented route that can stay inside the allowed zone.

**Must not claim.** A preference with no date. A lead time or a price with no source. A purchase that cannot arrive before the hours change, described as the plan. One backlog figure billed to every hospital when the files give shares. A rented path that meets the date and leaves the allowed zone, described as acceptable.

**Traceability.** Finance can see the lead time. Architecture can see the date and the residency gate. A later reader can see why the refused route lost.

The architecture draft that holds this paragraph is a decision record. Nygard's ADR shape is the professional form: context, decision, refused option, consequences. Day 5 will write the deployment architecture. Day 4's draft is the trade-off.

Interview notes from the enterprise architect and from finance support both artifacts. They keep quotations apart from interpretation. They name the second site, the workflow store, the partner, the lead time, and the rent route as the speakers' words. Figures stay in the files. The notes point at those files.

## 14. Bridge into the Student Copy

Open `Version 02/Week 04/Day 04/Student_Copy/00-background.md` next. That page says what the four weeks are, what earlier days already finished, and what today is. Then follow the numbered chapters in that folder.

Today you read the drop, run the drill demo, and interview the enterprise architect and finance. You sequence the sprint. You place the replicas, move traffic, resume approvals, open the breaker, decide what the patient still sees, and write the rent-versus-buy draft. You write the failover page, the architecture draft, and both interview notes. You answer two questions: what still works when the model is down, and why renting wins the deadline.

The Student Copy walks those steps. Stay inside that folder. Keep solution material closed until the finish chapter says the day is done.

Carry three questions into the lab. What is a site, and what is a partner? Where does pending work live when a process dies? Which route can be live before the named deadline?

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What is the difference between a replica, a site, and a pod, and why does collapsing them produce the wrong recovery?
2. Why does a balancer need both replicas placed before a drill can prove failover?
3. Why do in-flight approvals belong in a workflow store that the surviving site can reach?
4. What is the difference between recovery time and recovery point when chat returns and a pending approval is dropped?
5. What does an open circuit breaker change on the booking path, and how do timeout, retry, bulkhead, and fallback sit beside that switch?
6. Why is a partner timeout a separate event from a site failure, including on a morning that holds both?
7. What is graceful degradation, and why can a status read survive a model outage when a booking write may still be refused?
8. Why can a deadline make renting win even when buying looks cheaper on a yearly sheet, and which two gates come before cost?
9. What must a failover note contain so an on-call engineer can act, and what must a trade-off paragraph contain so finance can see the refused route?
10. Who assigns clinical urgency during a drill?
11. Why is retry through an open breaker a return of the wait the breaker was built to stop?
12. Why is a timeout, a breaker, and a site failover three different tools on one morning?

### Transfer prompt

Think of a service your own organization runs. Name one site or region that could die, one partner the service waits on, and one date a purchase would have to meet. Write six sentences: which replica would take new traffic; where in-flight work is stored, and whether the surviving site can reach that store; what the breaker would stop calling, and what fallback would run; what a user could still do if the model were down; whether remaining capacity on the surviving site could carry the live desk; and whether rent or buy would meet the date inside the allowed zone. Use your organization's names. Mark any figure you do not hold as unknown.

### Further reading

Public sources, summarized. They are background for the ideas. They are outside Al-Waha evidence. Read the primary pages.

- Martin Fowler, "CircuitBreaker," 6 March 2014. Hang, cascade, trip, half-open, operations reset, fallback. https://martinfowler.com/bliki/CircuitBreaker.html
- Michael Nygard, *Release It!*, second edition. Timeouts, breaker, bulkheads, fail-fast, shed load. https://pragprog.com/titles/mnee2/release-it-second-edition/
- Azure circuit breaker, bulkhead, retry, and transient faults. https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead https://learn.microsoft.com/en-us/azure/architecture/patterns/retry https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults
- Google SRE: monitoring, cascading failures, overload, datacenter load balancing. https://sre.google/sre-book/monitoring-distributed-systems/ https://sre.google/sre-book/addressing-cascading-failures/ https://sre.google/sre-book/handling-overload/ https://sre.google/sre-book/load-balancing-datacenter/
- *Building Secure and Reliable Systems*, disaster recovery. Failover unproven until the secondary serves. https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html
- Kubernetes pods, ReplicaSets, Services, probes. https://kubernetes.io/docs/concepts/workloads/pods/ https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ https://kubernetes.io/docs/concepts/services-networking/service/ https://kubernetes.io/docs/concepts/workloads/pods/probes/
- Twelve-Factor processes. https://12factor.net/processes
- Temporal durable execution; AWS Step Functions. https://docs.temporal.io/durable-execution https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html
- AWS REL13-BP01; Google Cloud disaster recovery and recovery testing; NIST SP 800-34. https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html https://docs.cloud.google.com/architecture/disaster-recovery https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- Garcia-Molina and Salem, Sagas. https://dl.acm.org/doi/10.1145/38714.38742
- Nygard, architecture decision records. https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- NIST AI RMF Manage; WHO AI for health; DGA bilingual policies as regional background. https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ https://airc.nist.gov/airmf-resources/playbook/manage/ https://www.who.int/publications/i/item/9789240029200 https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf
- Course frameworks and artifact catalog.

The next morning connects the contact center, the warehouse, and HR, and asks for a proposal the client can hear. Survive the drill first. A service that cannot fail over, cannot open a breaker, and cannot meet its date is unready for that proposal.
