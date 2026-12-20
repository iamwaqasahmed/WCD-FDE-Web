# DAY PLAN — Week 4 Day 04

**Chapter:** `Lecture Notes/Week 04/Day 04.md`  
**Title:** Survive a site failure, a partner timeout, and a real date  
**Action taken:** research only. No files edited.  
**Current length:** 6,478 words.  
**Rewrite target:** 8,000–11,000 words. Plan to land near **9,400**.  
**Book standard still on disk:** 4,000–6,500. This pass follows the 8,000–11,000 brief. Keep the 15-part spine.

---

## Score

**6.4 / 10** against extreme professional depth.

The chapter already does the course job at teaching depth. It uses the required spine, a disguised parallel case (Marwah Private Clinics, site-west / site-east, Coverline), and Al-Waha only as released facts plus questions. It separates site, partner, model, process state, and date. It keeps 8 February, names no hash, prints no SAR figure, and does not answer the two knowledge questions. That is why the score is above the midpoint.

It is not yet extreme professional depth. Technical foundations occupy about 900 words. Fowler is absent. Nygard is one sentence. Replicas are treated as sites. Failover has a budget and no recovery-time / recovery-point split. The workflow store is named and not engineered. The breaker has three states and no timeout, retry, bulkhead, or fallback contract. Degradation has no capability matrix. Rent versus buy starts with the date and never names residency, ownership, or time-to-capacity as separate gates. Partner timeout versus site failure is classified and not traced as two recoveries on one morning.

| Bar | Score | Why |
| --- | --- | --- |
| Spine, voice, parallel case | 8.5 | Anatomy is complete. Marwah is worked. Al-Waha stays questions. |
| Decision teaching | 7.5 | Rules exist. Evidence that would change the decision is thin. |
| Replicas | 5.5 | Replica, site, pod, and balancer are collapsed. |
| Failover | 6.0 | Budget is named. Detection, cutover, resume, failback, RTO/RPO are missing. |
| Workflow store / in-flight work | 6.0 | Store versus pod is correct. Durable execution, idempotent resume, and store reachability from the surviving site are missing. |
| Circuit breaker (Fowler / Nygard) | 5.5 | Open/closed/half-open is sketched. Primary sources and the fallback after open are thin. |
| Graceful degradation | 6.5 | Status versus booking is right. No matrix, no drill of the unused path, no agent view. |
| Rent versus buy against a date | 6.5 | Date-first rule is right. TCO, residency, and later-year buy are under-taught. |
| Partner timeout versus site failure | 7.0 | Classification is the strongest technical passage. Combined-morning sequencing is short. |
| Citations | 5.0 | SRE, Nygard, Azure breaker, NIST AI RMF, WHO. No Fowler URL, no durable-workflow source, no RTO/RPO source. |
| Spoiler hygiene | 8.5 | Current chapter is clean. Rewrite risk is high because student pages leak figures. |
| Length versus 8,000–11,000 | 5.0 | 6,478 words. Depth cannot be added inside the current ceiling. |

**Keep:** Marwah, the five-class table, date-first procurement, Ain nightly-file constraint, clinical urgency, residency during failover, two separate artifacts.

**Do not keep as-is:** “replica = site”, “filled failover” lab diction, further reading without URLs, technical foundations that stop at definition.

---

## Gaps

### 1. Replicas

Current text: a replica is a running copy; two sites can each hold one; health is up or down; the balancer must know both.

Missing professional distinctions the rewrite must teach, without turning the chapter into a Kubernetes manual:

- A **replica** is an interchangeable serving copy. A **site** is a failure domain. A **pod** or process is the disposable worker. Collapsing the three produces the wrong recovery.
- Replicas are fungible only if they serve the same registered identity and read durable state from outside process memory.
- Health for traffic is readiness: can this copy take new work now. Liveness is a different question: should this copy be restarted. A partner outage must not mark a healthy site down.
- A healthy idle second site is a membership failure, not a capacity miracle. The balancer never listed it.
- After one site dies, remaining capacity is a Day 3 fact. Failover onto a site that cannot carry the live desk is a missed recovery even if the route moved.
- Active-active versus warm standby is background. This day’s drill is: both replicas placed, one killed, new traffic on the healthy copy.

### 2. Failover

Current text: movement of new traffic; budget named by the drill file; missed budget is a missed failover; SRE golden signals plus “which replica is serving.”

Missing:

- Failover is a timed sequence: detect, decide, withdraw the dead copy, send new traffic, resume durable work, confirm identity, confirm the patient path.
- **RTO** is time to restore service. **RPO** is tolerable loss of durable work. A site move that restores chat and drops pending approvals meets neither the coordinator’s need nor a serious RPO.
- In-flight requests on the killed process may fail. New requests must land on the healthy replica. The note must say which of those two things happened.
- Failback is a later, controlled return. Automatic failback onto a flapping site is a second incident.
- Split-brain: two sites both believing they are primary can double-offer a slot. The drill’s serving site is one named replica.
- A drill is proof. A slide that says the second site is ready is a claim.
- Do not print the drill budget, timeout, or any second count. Teach that the file names the budget and the lab reads it.

### 3. Workflow store and in-flight work

Current text: pending approval lives in the store; pod death drops memory; resume the same identifiers.

Missing:

- Twelve-factor processes are stateless. Durable work lives in a backing store. Sticky sessions are the same mistake as approvals in pod memory.
- A workflow store is the system of record for a hold that already started. The coordinator queue is a view of that store.
- Resume is idempotent: same identifier, same pending status, no second hold for a patient who already had one.
- The store must be reachable from the surviving site. Compute failover with the store still only on the dead site recovers nothing. Teach this as a design question. Do not invent Al-Waha store topology.
- Week 1 already stops for a coordinator. Day 4 adds survival of that stop across process death.
- Saga idea, lightly: a hold is a partial business effect. Losing the identifier and offering the slot again is a compensation failure.
- Durable-execution products (Temporal, Step Functions) are illustrations that workers are disposable and history is not. The course object remains the workflow store.

### 4. Circuit breaker (Fowler / Nygard)

Current text: closed waits, open leaves the partner uncalled, half-open probes; waiting exhausts the path; Nygard named once.

Missing, and required by the search brief:

- Fowler (6 March 2014): remote calls hang until timeout; many waiters exhaust resources; cascade. Breaker wraps the call, counts failures, trips, returns immediately, alerts. Reset by trial after an interval: half-open. Not every error should trip. Operations must be able to trip or reset. After open, the client still needs a fallback.
- Nygard, *Release It!* 2nd ed.: timeouts at integration points; breaker as fail-fast, not retry; bulkheads isolate pools; fail fast on impossible work; shed load. Cite the publisher page, not unofficial PDFs.
- Timeout, retry, and breaker are different tools. Retry helps a transient blip. Breaker stops calling a partner that is likely to fail. Retry through an open breaker re-creates the wait.
- Bulkhead: partner waits must not consume the pool that status reads need.
- Day’s graded decision remains the **open** state: booking path does not call insure and does not wait out the timeout. Half-open is professional context, not the day’s pass condition.
- After open, booking goes to the rules worker already named. Eligibility that cannot be confirmed waits for a person. A timeout still does not book.

### 5. Graceful degradation

Current text: planned reduction; status can survive model-down; booking does not wait on the partner; empty error is the weak fail-closed; bilingual sentences; Ramadan hours.

Missing:

- A capability matrix: request kind × dependency down × remaining action × patient sentence × human step.
- Fail closed on an unsafe write. Fail useful on a read the system of record can still answer. Week 1 fail-closed meant a timeout does not book. Day 4 fail-closed-as-empty-body on a status read is the weak sense.
- SRE graceful degradation: cheaper remaining work, not a prettier error. The unused degraded path must be drilled, or it will not work.
- Contact-center agent needs the same remaining reads. Phone-only patients inherit Day 4 through Day 5.
- Model-down, partner-down, and site-down produce different remaining work. One empty error for all three is the failure.
- Do not write the Al-Waha answer to “what still works when the model is down.” Marwah may be worked in full.

### 6. Rent versus buy against a deadline

Current text: date first; lead time from finance; rent wins if purchase misses and rent can be live; cheaper yearly sheet assumes hardware is present; figures stay in client files.

Missing:

- Three gates, in order: **time-to-capacity**, **residency / ownership**, **cost**. A cheaper buy that misses the date fails gate one. A rented GPU that would process patient data outside the private zone fails gate two even if it meets the date.
- Lead time starts when the purchase can start, not when someone wished it had started.
- Buying remains available for a later date a later purchase can meet. Renting for this deadline is not a permanent architecture religion.
- Utilization and residual value belong to a later-year sheet. They do not repair a missed hours change.
- Day 3 already priced today’s quota. Day 4 asks whether more capacity can exist before the published date.
- Do not import public GPU street prices, industry week-counts, or Al-Waha lead-time counts. Finance files and the finance interview hold the client figures. The lecture may say 8 February. It may not add a year, a week count, or a price.

### 7. Partner timeout versus site failure

Current text: timeout is a wait that ended; partner versus site classification; same morning can hold both; two recoveries.

Missing:

- Two probes, two health domains. Site health answers “can this replica take traffic.” Partner health answers “should we still call this dependency.”
- Misclassification table: partner treated as third site; site treated as partner; model-down treated as site death; purchase miss treated as outage.
- Cascade: partner wait exhausts workers on healthy sites. Status queues behind booking. Breaker protects the sites from the partner. Failover does not.
- Combined morning order: classify, fail over sites, resume store, open breaker, degrade patient view, then write the trade-off. Sprint order in the lab is drill → replicas → failover → breaker → patient → trade-off. The lecture may teach that order as judgment. It must not paste `sprint.md`.
- Week 1: timeout does not book. Day 4: stop waiting, and do not confuse that stop with a site move.

### 8. Adjacent day duties the search list did not name, still required

- Serving identity after failover: registered identity only. Extra unregistered identity stays off. Print no hash.
- Hospital split: each hospital its own share. Print no figure and no hospital id unless already in Day 4 background. Background does not name them.
- Ain remains nightly-file after failover.
- Interview notes: architect for site-b, store, partner; finance for lead time and rent. Quotations apart from interpretation. No figures copied into the lecture.

### 9. Citation and length gaps

Further reading has no URLs. Fowler is missing. Durable execution, RTO/RPO, stateless processes, bulkhead, and ADR form for the trade-off paragraph are missing. At 6,478 words the chapter cannot absorb those without cutting the spine. Expand section 7 first, then 8, 6, and 9.

---

## Sections

Keep the 15-part spine. Word budgets below sum to **9,400**. Stay inside 8,000–11,000.

### 1. Field vignette — 750 words
Keep Marwah. Open on three mixed events: site-west killed, Coverline slow, GPU purchase unable to meet a published hours change. Show spinner, status trapped behind booking, approvals lost with process memory, site-east healthy and idle, unregistered copy on the second site, finance lead time versus date. Close by naming three recoveries. Invented facts only.

### 2. Why this day exists — 600 words
Week 4 movement 8: harden, watch, survive. Day 1–3 carry-forward. FDE judged by remaining patient path, resumed approval, date the capacity plan can meet. Artifacts: failover note, trade-off paragraph. Claim versus fact: “second site is ready” is a claim until the drill names the serving replica.

### 3. Learning objectives — 320 words
Keep the eight objectives. Add two working objectives: decompose failover into detect / move / resume / identify; separate time-to-capacity from cost and residency. Judgment, not lab steps.

### 4. Prerequisites, and what this chapter does not cover — 420 words
Course frames. Released Al-Waha facts only: private cloud, Week 2 URL and probe, Ain queued, Day 2 board and hours cache, Day 3 adapters and capacity table. Background leave-with sentence, including **8 February**. State that the chapter does not cover lab steps, commands, paste blocks, hashes, budgets, timeouts, week counts, prices, SAR figures, or extra dates. Does not write the Al-Waha trade-off paragraph. Does not answer what still works when the Al-Waha model is down.

### 5. Mental model — 850 words
Five objects, kept separate: replica, site, partner, model, in-flight approval. Add pod as disposable worker, balancer as membership plus health, workflow store as system of record, breaker as partner switch, deadline as procurement clock. Keep the failure-class table. Add a second table: same morning, two events, two recoveries. One diagram in prose: kill → detect → route to healthy replica → resume store → open partner breaker → degrade remaining patient work → separately, rent versus buy against the date.

### 6. Decision rules and heuristics — 950 words
Keep current rules. Add:

- Classify before recover. Two classes, two recoveries.
- Readiness for traffic; do not fail a site because a partner is slow.
- Remaining capacity after failover must still hold the live desk.
- Store reachable from the surviving site; resume same identifiers; invent no second hold.
- Timeout on every partner call; open breaker; no retry through open; bulkhead status from booking waits.
- Capability matrix before declaring fail-closed.
- Time-to-capacity, then residency, then cost.
- Identity matches the register after the move.
- Failover note and trade-off paragraph stay separate decisions.
- Urgency stays with a clinician during degradation.

### 7. Technical foundations — 2,700 words
This is the expansion. Subsections and target weights:

| Subsection | Words | Must teach |
| --- | --- | --- |
| Replicas, sites, pods, health | 380 | Fungible copies; failure domain; disposable process; readiness versus liveness; idle healthy site |
| Balancer and load | 220 | Membership; new traffic to healthy replica; in-flight request may fail |
| Failover, RTO, RPO, drill | 420 | Timed sequence; budget from the file, unread in the lecture; RTO versus RPO; failback; split-brain; drill as proof |
| Workflow store and in-flight work | 420 | Stateless process; store as SoR; idempotent resume; store reachability; coordinator view; hold versus booking |
| Timeouts, retries, bulkheads | 280 | Integration-point timeout; retry versus breaker; pool isolation |
| Circuit breaker, Fowler and Nygard | 380 | Three states; trip evidence; fallback; operations trip/reset; open is the day’s decision |
| Graceful degradation | 320 | Capability matrix; status read; rules worker; bilingual remaining sentence; drill the unused path |
| Partner timeout versus site failure | 220 | Two domains; cascade; combined morning |
| Rent versus buy against a date | 280 | Time-to-capacity; residency; cost; later-year buy; figures stay in files |
| Serving identity after failover | 180 | Register match; unregistered stays off; no hash printed |

Each subsection: define the term, state the decision, name the failure if ignored. No Al-Waha measurements.

### 8. Worked example on the parallel case — 1,200 words
Work Marwah in full. First design: only site-west placed; approvals in memory; Coverline waited out; model-down returns empty body; purchase treated as recovery; full backlog billed to each hospital. Filled design: both replicas; site-east serving inside the invented budget; same invented approval identifiers resumed; Coverline classified as partner; breaker open; rules worker; status returns clinic-record text; Arabic or English sentence; emergency wording to a human; trade-off writes invented deadline, invented lead time with source, rent route that meets the date; each hospital its invented share. Nightly-file hospital stays on that constraint. Label every Marwah sentence as parallel-case. Do not reuse Al-Waha site names, partner name, approval ids, or dates inside Marwah.

### 9. Judgment under client constraints — 750 words
Architect claim versus drill fact. Finance lead time as their words, unread figures stay unread in this chapter. Ramadan hours after 8 February. Bilingual remaining service. Phone-only patient depends on an agent whose tools survive. Urgency with a clinician. Residency during failover: patient data stays on the private cloud; external model remains for public-classed content. Nightly-file hospital. Buying as seriousness versus unread lead time. Second site serving does not create a live API at Ain.

### 10. How this appears in Al-Waha — 480 words
Questions only. Released facts: two private-cloud sites; Week 2 one URL; drill open; leave-with sentence; 8 February; Ramadan after the deadline; Ain nightly file. Ask serving replica, store, partner versus site, remaining work, why a deadline can make renting win, hospital shares without figures, nightly-file hospital, bilingual remaining work, who assigns urgency. Do not answer.

### 11. Failure modes of weak FDE work — 600 words
Keep the current generic list. Add: liveness probe that restarts sites because a partner is slow; retry storm through a closed breaker; store left on the dead site; failback flap; degraded path never drilled; rented capacity that would move patient data off-zone; identity drift after failover. Do not name the day’s hidden trap in Al-Waha file language.

### 12. Field checklist — 320 words
Keep 15 habits. Add: confirm store reachable from serving site; confirm remaining capacity; confirm no retry through open breaker; confirm degraded sentences in the patient’s language; confirm residency after the move.

### 13. Artifact standard — 500 words
Failover note: replicas, drill result, store resume, partner and breaker, patient view. Must not claim success with no serving site, insurer as site, recovery from dead process, empty body when status could return, unsourced budget or timeout.  
Trade-off paragraph: rent, buy, lead time with source, deadline before hours change, hospital split if files give shares, refused route, what would change the decision. ADR shape: context, decision, refused option, consequences. Day 5 writes deployment architecture. Day 4 draft is the trade-off. Interview notes support both.

### 14. Bridge into Student_Copy — 250 words
Open `00-background.md`. Sequence already released: drill, replicas, failover, breaker, patient view, trade-off. Two questions remain lab work. Three carry-in questions: site versus partner; where pending work lives; which route can be live before the named deadline. No commands.

### 15. Review, transfer, further reading — 450 words
Keep ten review questions. Add two: RTO versus dropped approval; timeout versus breaker versus site failover. Transfer prompt unchanged in kind. Further reading: summarized, with URLs, marked as background, not Al-Waha evidence.

**Total: 9,400 words.**

---

## URLs

Summarize. Do not paste. Prefer these primary pages.

### Replicas, health, failover

- https://kubernetes.io/docs/concepts/workloads/pods/ — Pod as smallest deployable unit; disposable worker.
- https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ — ReplicaSet keeps a stable set of identical pods.
- https://kubernetes.io/docs/concepts/services-networking/service/ — Service fronts fungible pods; clients need not track which copy lives.
- https://kubernetes.io/docs/concepts/workloads/pods/probes/ — Liveness restarts; readiness withholds traffic.
- https://12factor.net/processes — Processes stateless and share-nothing; sticky sessions fail on restart.
- https://sre.google/sre-book/load-balancing-datacenter/ — Send work only to healthy interchangeable backends.
- https://sre.google/sre-book/handling-overload/ — Degraded responses; retries; do not retry a fully overloaded site blindly.
- https://sre.google/sre-book/monitoring-distributed-systems/ — Latency, traffic, errors, saturation. Drill adds: which replica is serving.
- https://sre.google/sre-book/embracing-risk/ — Reliability is a chosen target, not a hope.
- https://sre.google/sre-book/testing-reliability/ — Recovery tools and disaster tests.
- https://google.github.io/building-secure-and-reliable-systems/raw/ch16.html — Failover unproven until the secondary site actually serves.
- https://docs.cloud.google.com/architecture/disaster-recovery — RTO and RPO mapped to infrastructure outage.
- https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures — Periodic regional failover tests.
- https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html — Define RTO and RPO from business impact.
- https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html — Backup/restore, pilot light, warm standby, multi-site.
- https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html — Active-active versus hot standby.
- https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final — Contingency planning; MTD, RTO, RPO.
- https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf — Same guide, full text.

### Workflow store and in-flight work

- https://12factor.net/processes — Durable state outside the process.
- https://docs.temporal.io/durable-execution — Worker crash; history survives; another worker resumes.
- https://docs.temporal.io/encyclopedia/event-history — Event history as durable progress record.
- https://docs.temporal.io/workflows — Replay restores state; completed steps are not redone.
- https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html — Workflow state machine; standard executions keep history; human approval can wait.
- https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html — Retry, catch, fallback inside a workflow.
- https://sre.google/sre-book/data-processing-pipelines/ — Stateless workers; durable master state; leases.
- https://sre.google/workbook/data-processing/ — Idempotent mutation after failure.
- https://dl.acm.org/doi/10.1145/38714.38742 — Garcia-Molina and Salem, Sagas: long-lived work and compensation.
- Course glossary already: system of record; hold is not a booking.

### Circuit breaker, timeout, partner versus site

- https://martinfowler.com/bliki/CircuitBreaker.html — Primary Fowler page, 6 March 2014. Cites Nygard. Closed, open, half-open. Fallback after open. Operations trip/reset.
- https://pragprog.com/titles/mnee2/release-it-second-edition/ — Official *Release It!* 2nd edition. Timeouts, Circuit Breaker, Bulkheads, Fail Fast, Shed Load. Do not cite unofficial PDF mirrors.
- https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker — Public three-state description; breaker versus retry.
- https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead — Isolate pools so one dependency cannot exhaust the caller.
- https://learn.microsoft.com/en-us/azure/architecture/patterns/retry — Retry for transient faults only.
- https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults — Timeout on every outbound call before retry.
- https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/self-healing — Fail fast when the operation is likely to fail.
- https://sre.google/sre-book/addressing-cascading-failures/ — Cascade, load shedding, graceful degradation, deadlines.
- https://microservices.io/patterns/reliability/circuit-breaker.html — Secondary pattern card. Prefer Fowler and Azure if space is tight.

### Graceful degradation

- https://sre.google/sre-book/addressing-cascading-failures/ — Degradation as less work, still useful work; unused path must be exercised.
- https://sre.google/sre-book/handling-overload/ — Cheaper remaining response versus error.
- https://google.github.io/building-secure-and-reliable-systems/raw/ch08 — Failover plus degradation and load-shedding on the alternate path.
- Course frameworks: degrade safely.

### Rent versus buy against a deadline

- Client finance file and finance interview are the only Al-Waha sources for lead time. Lecture prints neither count nor price.
- https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions — Nygard ADR: context, decision, consequences. Form for the trade-off paragraph.
- Public GPU rent-versus-buy essays exist and quote street prices and week counts. Do **not** import those figures. At most, one sentence of industry background: purchase lead time and rental time-to-capacity are different clocks. No vendor price table.

### Safety, residency, bilingual remaining service

- https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ — NIST AI RMF Manage: post-deployment monitoring, incident response, recovery.
- https://airc.nist.gov/airmf-resources/playbook/manage/ — Manage playbook.
- https://www.who.int/publications/i/item/9789240029200 — WHO AI for health; humans stay in control of care decisions.
- https://dga.gov.sa/sites/default/files/2024-03/Digital%20Government%20Policies%20-%20V2.0.pdf — DGA: digital content in Arabic and English. Background only. Not legal advice.
- Course sources page; frameworks; artifact catalog.

### Already cited, keep

- Google SRE golden signals, overload, cascading failures.
- Nygard *Release It!*
- Azure circuit breaker.
- NIST AI RMF Manage.
- WHO.
- Course frameworks and artifact catalog.

### Add to further reading, with URLs

Fowler CircuitBreaker; Nygard publisher page; Azure bulkhead and retry; 12-factor processes; Kubernetes readiness; NIST SP 800-34; AWS RTO/RPO; Temporal durable execution; Google Cloud DR testing; Nygard ADR.

---

## Spoilers

Student-safe rewrite. Use only case README, syllabus, Day 4 `00-background.md`, and earlier finished days. Day 4 background already releases the leave-with sentence and **8 February**.

### Allowed in the lecture

- Private cloud on two sites.
- Site drill open.
- Two replicas; traffic on site-b after site-a dies.
- Breaker open on insure.
- Rent-versus-buy draft that meets **8 February**.
- Booking path that waits on insurance is not done.
- Purchase that cannot arrive before Ramadan is not done.
- Week 2: private-cloud URL, health probe, deployment note; Ain booking queued for nightly file.
- Day 2 board; hours cache drops when Ramadan circular changes.
- Day 3: registered adapters, chat latency held, capacity table at today’s external price.
- Week 1: timeout does not book; coordinator hold; status read.
- Clinical urgency stays with a clinician.
- Patient data stays on the private cloud.

### Forbidden in the lecture

- Any hash, digest, or copied model identity value.
- Any SAR figure, price, backlog count, share number, or hospital bill.
- Any date other than **8 February**. No year added. No Ramadan start date. No engagement-open date. No purchase-start calendar date.
- Purchase lead-time count, week count, drill budget, partner timeout value, failover second count.
- Hospital ids and Al-Waha approval ids.
- Lab commands, paste blocks, check strings, file replacements, gold sentences from failover, architecture, knowledge, or interview notes.
- Answers to: what still works when the Al-Waha model is down; why renting wins the Al-Waha deadline. Those remain questions. Marwah may answer the parallel versions.
- Hidden trap language copied from student miss lines.
- Watermarks, national ids, attack text, gold labels.
- Solution_Copy, facilitator design, `problem_simulation/design`.

### Current chapter spoiler status

Clean on hashes, SAR figures, extra dates, week counts, budgets, and timeouts. It already prints 8 February, site-a, site-b, and insure, which background already released. Rewrite must not “improve” that by adding the year, the lead-time count, hospital ids, or knowledge-file answers.

### Parallel-case rule

Marwah may invent sites, partner, approval ids, budget, lead time, deadline, and shares. Those inventions must be obviously not Al-Waha. Do not reuse site-a, site-b, insure, or 8 February inside Marwah.

### Healthcare and law

Operational language only. No care protocol, diagnosis, or triage advice. Course laws stay fictional. Saudi public pages are background, not legal advice.

---

## Rewrite order

1. Expand section 7 to the table above.  
2. Deepen Marwah so each new foundation is used once.  
3. Add the new decision rules.  
4. Replace further reading with summarized URLs.  
5. Re-read against the spoiler list.  
6. Count words. Land between 8,000 and 11,000.  
7. Do not edit until a later pass is asked to write.

**Done when:** a practitioner can separate replica, site, partner, model, store, and date; can say why an open breaker is not a failover; can say why a purchase that misses 8 February loses to a route that can be live; and still cannot skip the lab.
