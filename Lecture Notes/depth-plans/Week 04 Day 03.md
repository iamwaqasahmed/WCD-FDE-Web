# DAY PLAN — Lecture Notes / Week 04 / Day 03

**Chapter:** `Lecture Notes/Week 04/Day 03.md`  
**Title today:** Hold the live desk while the campaign backlog runs  
**Current length:** 6,434 words (writing-standard band is 4,000–6,500)  
**Research stance:** student-safe pre-lab lecture. Teach the decision. Leave lab values in the day’s files.  
**Files edited:** none.

This plan is the rewrite brief. It scores the chapter as it stands, names the professional gaps, specifies what each of the fifteen spine sections must carry after a deepening pass, lists primary URLs, and records the spoiler fence. The lecture is read **before** `Student_Copy`. A sentence that would let a reader skip the discovery the lab is built to teach does not belong in the chapter.

---

## 1. Score

**Overall depth score: 6.5 / 10.**

The chapter already does the job a pre-lab lecture must do. It has the full spine. Harborlight is a real parallel case, worked in full, with invented facts. Al-Waha appears as already-released facts and as questions. Decision rules name what to do, what to refuse, and what evidence would change the decision. Failure modes stay generic. The spoiler fence holds: a search of the chapter finds no Al-Waha prices, hashes, tokens-per-second figures, backlog counts, or peak times. The chapter also refuses to print cold-start length. Word count sits just under the 6,500 ceiling.

The score stops at 6.5 because section 7, technical foundations, is still a vocabulary-and-rule treatment. A practitioner who will sit with a client on a surge morning needs the mechanisms behind those rules. The current text says batching groups requests, a cold start is a wait, reactive scaling misses the first minutes, a cached public answer spends no model call, and today’s rate replaces yesterday’s. Those sentences are true. They do not yet teach **why** a GPU pool idles on short requests, **why** chat latency explodes before the pool looks “full,” **why** an autoscaler that eventually adds a replica still misses the opening of the surge, **why** a vendor prompt-cache hit is still a model call, or **why** a finance page priced at a stale rate can approve a path the group can no longer afford.

Adjacent chapters sit at a similar length (Day 02: 6,486 words; Day 04: 6,478). The book’s habit is a complete spine near the ceiling. Day 03 matches that habit. Extreme professional depth therefore has to come from **replacement and sharpening**, not from adding another two thousand words on top of 6,434. A rewrite that pastes Orca, DistServe, Kubernetes, FinOps, and HIPAA into the current text will break the writing standard, bury the decision, and start leaking lab-shaped numbers from public papers.

### Score by spine section

| Section | Score | What already works | What is thin |
| --- | --- | --- | --- |
| 1. Field vignette | 8 | Harborlight morning, two-sentence client pressure, refused external path, reserve, batch, pre-scale, cache, today’s rate | The vignette names the repairs without showing the operating evidence a lead would actually open: Day 02 board, mixed file, stale draft |
| 2. Why this day exists | 8 | Day 02 sees; Day 03 holds; Day 04 survives; capacity is an operating design | Does not yet say that Week 3 Day 2’s training quota and today’s serving pool are different objects that happen to share a word |
| 3. Learning objectives | 7 | Eight objectives match the day’s decisions | Missing: distinguish answer cache from prompt cache; distinguish cost gate from residency gate; distinguish goodput from raw throughput |
| 4. Prerequisites | 8 | Names zone, register, price-cap habit, Day 02 board, campaign notice | Does not name Day 01’s session token cap as the ancestor of today’s token budget |
| 5. Mental model | 7 | Quota, reserve, batching, cold start, token budget, today’s vs yesterday’s price, ASCII flow | Four clocks are implied and never named as clocks: chat latency, campaign window, cold-start wait, finance-rate date |
| 6. Decision rules | 8 | Forecast first; split; reserve; batch; pre-scale; today’s rate; refuse stale “done” | Missing work-conservation rule: an idle chat reserve may be borrowed, and must be returned when a chat turn arrives |
| 7. Technical foundations | 5 | Every required topic is present and correctly oriented | Mechanisms are thin: continuous batching, KV cache, criticality, utilization knee, HPA lag stack, probe types, multi-adapter serving, FinOps rate freshness, PHI copies beyond the prompt |
| 8. Worked example | 8 | Harborlight sequence is complete and spoiler-safe | Arithmetic shape is verbal. Invented Harborlight figures, clearly labeled, would teach the table without touching Al-Waha files |
| 9. Judgment | 8 | Audible desk, faster model, stale quote, small quota, wrong forecast, privacy, authority | Does not yet say that a temporary external copy “until the backlog is gone” is still a residency incident |
| 10. Al-Waha as questions | 8 | Questions only; already-released facts; lab reads the files | Could add one question on whether a cached public hit still occupies the pool, without answering it |
| 11. Failure modes | 8 | Fifteen generic failures | Missing: prompt-cache confused with answer-cache; CPU-only scaler; KV-cache saturation while host CPU looks ordinary; mixed file sent as one payload |
| 12. Field checklist | 8 | Seventeen habits | Add: measure cold start from evidence; split before any call; keep the two caches distinct |
| 13. Artifact standard | 7 | Capacity table and serving note bars are usable | Catalog has no capacity-table entry; interview-note bar is one sentence |
| 14. Bridge | 8 | Points at background; lists the morning’s work; three carry questions | Must keep refusing lab commands, paste blocks, and check strings |
| 15. Review and further reading | 5 | Ten review questions; transfer prompt | Further reading says “public model-serving notes” and names no primary serving paper, no probe page, no FinOps page, no PHI-cloud guidance |

### What “thin” means on this morning

A chapter can be complete as a teaching outline and still be thin as professional depth. Day 03 is in that state. The reader can recite the rules. The reader cannot yet reconstruct, from the lecture alone, the operating picture a surge lead holds:

- two loads, two clocks, one hard pool;
- a reserve that is an allocation, not a hope;
- batching as a throughput change that can miss or meet a window on unchanged hardware;
- cold start as a measured ready-time, not a slogan;
- reactive scale as detection plus schedule plus ready-time, which is why the first minutes are already lost;
- tokens as the unit of cost, context, session cap, and GPU occupancy;
- today’s rate as a change-control fact;
- PHI as a classification fact that speed does not revise;
- a public-answer cache as a path that spends neither tokens nor GPU.

That picture is the rewrite target. The lab still owns the measurements.

---

## 2. Gaps

The user asked for research on nine topics. Each gap below states what the chapter currently teaches, what professional practice actually requires, and what a deepened lecture may say without printing Al-Waha values.

### 2.1 GPU quota

**Currently taught.** A GPU is an accelerator that holds weights and runs a forward pass. The quota is the count or share the assistant may occupy. Week 3 Day 2 used quota as a training count. Serving uses quota as a live pool. Quota is a hard ceiling. An autoscaler cannot relax it. On a small private pool the design question is allocation.

**Professional gap.** Quota is an admission and isolation fact, not only a count.

Kubernetes documents resource quota as a hard aggregate limit per namespace. Extended resources such as `nvidia.com/gpu` cannot be overcommitted. A pod that would push the namespace over the GPU quota is rejected. That is the public analogue of Al-Waha’s small private pool: the control plane will not invent a GPU because the desk is crawling. The lecture should teach the idea (hard ceiling, rejected admission, no silent overcommit) without turning the morning into a Kubernetes lab.

NVIDIA MIG is a second public analogue. A supported GPU can be partitioned into isolated instances with dedicated compute and memory paths, so one tenant’s thrash does not steal another tenant’s bandwidth. CUDA streams and MPS share a device with weaker isolation. The lecture does not need MIG commands. It does need the isolation idea: a chat reserve that is only a polite request, on a device the batch can still saturate, is not a reserve.

Google SRE’s overload chapter adds the capacity-modeling lesson. Capacity measured as queries per second is a poor metric, because interactive and batch requests consume wildly different resources. Capacity is modeled in the resources actually reserved. Day 02 already taught that CPU is not an AI incident. Day 03 should add that GPU occupancy, KV-cache memory, and queue wait are the serving resources. A host CPU graph can look busy and still fail to say that chat was starved, or look ordinary while the accelerator memory that holds conversation state is exhausted.

SRE also treats per-customer quota as a negotiated ceiling. When a customer is out of quota, rejection is cheaper than doing the work, and client-side throttling stops the retry storm. On this morning the “customers” of the pool are the live desk and the campaign batch. If the batch has no cap, it is the unbounded customer.

**Rewrite must add.** Hard ceiling versus wish; training quota versus serving pool; GPU memory and KV cache as serving resources; isolation versus shared-device hope; admission rejection when the pool is spoken for.

**Rewrite must not add.** Al-Waha GPU counts; Kubernetes manifests; MIG profile names as if they were the lab.

### 2.2 Chat reserve

**Currently taught.** A reserve is capacity the batch scheduler leaves for the live desk. It can be a separate replica, a hard concurrency cap on the batch, or a priority queue. The invariant: while the batch runs, chat stays inside its latency budget. The reserve slows the batch. Day 02’s board is the witness.

**Professional gap.** A reserve is a criticality decision.

SRE classifies requests. `CRITICAL` and `CRITICAL_PLUS` are user-visible. Services provision enough capacity for expected critical traffic. Batch defaults to `SHEDDABLE_PLUS`: partial unavailability is expected, and the work can retry minutes or hours later. Criticality is orthogonal to raw speed. A chat turn can be latency-sensitive and still lose a first-come queue to a burst of letters.

The SRE Workbook’s load chapter says user-facing services reserve spare capacity for overload protection and redundancy, and that an autoscaler needs time to react when new instances cannot serve instantly. That sentence is the public form of today’s reserve-plus-pre-scale pair.

Queueing supplies the reason a reserve exists even when average utilization looks acceptable. Little’s Law says the average number of items in a system equals arrival rate times time in system. As utilization approaches the knee, wait grows faster than load. Interactive paths are sized away from that knee. A campaign burst that drives the shared pool onto the knee donates chat’s latency budget to the letters. First-come, first-served is an allocation policy. It is usually the wrong one when one load has a person waiting and the other has a window measured in hours.

Dean and Barroso, “The Tail at Scale,” add the live-path lesson. Shared resources, background work, and queueing create latency tails. A person waiting on chat experiences the tail, not the mean. A reserve and a bounded queue are how the live path survives a burst. Hedged retries are a later technique and a poor first repair on a small private pool, because a retry spends the same scarce GPU twice.

Three implementations of a reserve should be taught as alternatives with failure modes:

1. **Separate replica or slice.** Chat has capacity the batch cannot schedule onto. Strong isolation. Costs quota. On a tiny pool this may be the only honest reserve.
2. **Hard concurrency cap on the batch.** The batch may run, but only up to a stated occupancy. Chat keeps the remainder. Weaker isolation if a single long generation still holds the device.
3. **Priority admission.** A chat turn is admitted ahead of a waiting letter. Letters wait. Chat holds. Starvation of the batch is possible if chat never pauses, which is why the campaign window is re-tested on the remaining share.

Work conservation belongs here. Google’s load-shedding notes treat unused quota as capacity another client may use while the system can tolerate it. An idle chat reserve that sits dark while letters queue is waste. A chat reserve that the batch may keep after a chat turn arrives is not a reserve. The invariant is the hold, not the idle silicon.

DistServe (OSDI 2024) and Sarathi-Serve (OSDI 2024) are the LLM-specific form of the same contest. Prefill of a long prompt is compute-heavy. Decode of chat tokens is latency-sensitive. Colocating a long batch prefill with live decode stalls the tokens a person is waiting to see. DistServe separates the phases onto different GPUs to protect time-to-first-token and time-per-output-token. Sarathi-Serve chunks long prefills so ongoing decodes are not stalled. Al-Waha’s pool may be too small for phase disaggregation. The lecture should still teach the interference: a long letter prefill on the shared process is a chat-latency event. The lab’s reserve is the course-scale form of that protection.

**Rewrite must add.** Criticality; utilization knee; three reserve shapes and their failures; work conservation; prefill/decode interference as the LLM reason chat and batch policies differ; Day 02 board as the witness, including the need to split chat latency from batch throughput on that board.

**Rewrite must not add.** Al-Waha latency figures; a prescribed reserve size; a claim that DistServe is the lab design.

### 2.3 Batching

**Currently taught.** Serving spends time moving weights and waiting on memory. A single short request leaves capacity unused. Batching places several requests in one forward pass, or in a continuous batch. Throughput rises. Per-request latency can rise. Chat wants a small batch and a short wait. A campaign can accept a larger batch. The test is the window. Tokens per second is the usual unit. The lecture leaves Al-Waha’s figure in the file. Batching does not change residency.

**Professional gap.** “Batching” is three different serving acts, and the lecture currently folds them into one paragraph.

**Static or client batching.** The caller groups independent items and sends them together. A campaign file of referral letters is this shape. The professional test remains the window: unbatched rate versus batched rate on the remaining share after the chat reserve.

**Dynamic batching.** The server waits a short time, or until a preferred size, and combines arrived requests. NVIDIA Triton’s dynamic batcher documents this trade: larger batches raise throughput; delay raises latency. Preferred batch sizes exist for models whose engines are tuned to specific shapes. Chat that waits for a large batch misses its latency budget. A campaign that never waits leaves the device idle between short letters.

**Continuous batching.** Orca (OSDI 2022) showed that request-level batching is a poor fit for autoregressive generation. A static batch waits for the longest member. Finished requests cannot return. New requests wait for the whole batch to end. Iteration-level scheduling runs one model step, returns finished work, and admits new work. That is continuous batching. vLLM’s PagedAttention paper (SOSP 2023) then showed that the practical limit on batch size is often KV-cache memory, not raw arithmetic. Fragmented cache memory shrinks the batch the device could otherwise hold. The lecture should teach the idea: grouping raises useful work per unit time; the live path still needs a small, quickly admitted batch; the campaign path can fill the process; cache memory can cap the fill.

Clipper (NSDI 2017) is the earlier public statement of the same trade for prediction serving. Batching improves GPU throughput and increases latency, because the batch returns together. Clipper used an explicit latency SLO to choose how far to push the batch. Day 03’s two clocks are that SLO split: chat has a latency SLO; the campaign has a completion window.

OpenAI’s Batch API is a public example of a throughput path that accepts delay. Jobs that do not need an immediate response can wait inside a completion window, at a different price and with a separate queued-token limit. The lecture may use that as background for “batch work can wait.” It must not treat a vendor batch API as an allowed path for patient letters.

Generation length belongs in the batching section. A long output holds the accelerator across many decode steps. A reserve that counts requests and ignores tokens can still miss chat latency. Hugging Face TGI’s streaming notes are useful here as a user-experience fact: streaming lowers perceived wait; it does not free the GPU until generation ends. TGI also returns an overloaded error when concurrent requests exceed a configured cap. That is admission control, the live-path cousin of a reserve.

S-LoRA (MLSys 2024) is the multi-adapter serving paper. Several LoRA adapters can share one loaded base, with adapter weights fetched as needed, so one process can serve extraction, intent, and local reply without loading three full models. That is why “registered adapters on one process” is a quota decision. The lecture already says this. It should add the memory reason: three full bases would spend the pool three times; one base plus registered adapters spends it once. An unregistered candidate still stays unloaded.

**Rewrite must add.** Three batching kinds; latency-throughput trade; KV cache as the fill limit; window as the campaign test; generation length; one-base multi-adapter serving; residency unchanged by grouping.

**Rewrite must not add.** Al-Waha tokens-per-second figures; a claim that unbatched misses and batched clears, stated as Al-Waha results. The lecture may say the lab will read both rates from the serving sheet and test them against the window.

### 2.4 Cold start

**Currently taught.** A process that is not loaded cannot serve. Cold start includes runtime, accelerator memory, base weights, registered adapters, and a readiness probe. Until the probe succeeds, requests fail or wait. Length is a measured property of this process on this pool. A warm spare has already paid the wait and costs quota. Pre-scale pays the wait before the peak, then releases the extra process.

**Professional gap.** Cold start is a stack of waits, and readiness is a specific probe.

Kubernetes distinguishes three probes. A **startup** probe holds liveness and readiness off until initialization finishes, so a slow starter is not killed as dead. A **readiness** probe withholds traffic until the process can serve. A **liveness** probe restarts a process that is running and stuck. For a model server, a process that answers a trivial HTTP ping can still be unable to generate. Readiness has to mean “registered weights and adapters are loaded, and the process can take a request.” Week 2 Day 4 already required the health probe to report the registered identity. Day 03 should connect that probe to cold start: until readiness succeeds, the new process is not capacity.

Public GPU-serving notes break cold start into phases: place the accelerator, start the container, initialize the engine, move weights into device memory, attach adapters, warm the first kernels, then pass readiness. Cloud Run’s GPU pages state that a GPU instance can start quickly while model load remains the long pole. The lecture should not import those vendors’ timings. It should import the phase list, then say Al-Waha’s wait is read from serving evidence.

A too-short startup budget produces a false failure: the orchestrator kills a process that was still loading, and the surge never receives the replica. A guessed “start a little early” produces the opposite miss: the process is still loading when the desk opens, or it has held scarce quota since dawn. The serving sheet is the measurement. The forecast is the clock.

Warm spare versus pre-scale is an economic choice on a small pool. A permanent spare protects against an early or wrong forecast and spends quota all day. Pre-scale spends quota only around the named peak. A wrong forecast is why a reactive backstop remains. The backstop is not the plan for the named peak.

Adapter attach is part of this process’s cold start. Loading the base and leaving the registered adapters unattached is not ready. Loading an unregistered candidate because the surge is urgent makes the probe and the register disagree.

**Rewrite must add.** Probe kinds; phase list; readiness as capacity; guessed wait as a failure; warm spare cost; adapter attach as part of ready; probe still reports registered identity.

**Rewrite must not add.** Al-Waha cold-start length; vendor cold-start timings presented as Al-Waha facts; lab demo commands.

### 2.5 Autoscaling lag

**Currently taught.** Reactive scaling starts the wait when the peak has already begun. Detection, scheduling, and cold start sum. The first minutes are missed for three reasons: the threshold crosses after harm begins; the new replica is unready when requested; the steepest slope is often at the start. A forecast changes the order. Start one cold start before the named peak. Reactive scale remains a backstop. CPU is a poor sole trigger.

**Professional gap.** Autoscaling lag is a documented control-loop delay, even before model load.

Kubernetes Horizontal Pod Autoscaler is a periodic loop, not a continuous watcher. The controller syncs on an interval. Metrics themselves arrive late. GKE’s troubleshooting page states that a delay between a metric crossing a threshold and a scale action is normal. Scale-down is deliberately slower than scale-up. None of those public defaults are Al-Waha facts. The lecture should teach the shape: sample, decide, schedule, pull, start, load, ready. Each step is lag.

KEDA is the public form of queue-depth scaling. It polls a queue and asks the HPA to add replicas. That is still reactive. Queue depth is a better surge signal than CPU, and it still fires after letters are already waiting. On this morning the campaign is on a forecast. The named peak is known. Waiting for the queue to prove the surge is how the first window is missed.

AWS documents three scale methods that the lecture can summarize without becoming a cloud tutorial. **Scheduled** scaling changes capacity at a known time. **Predictive** scaling uses history to raise capacity before a recurring pattern, and explicitly names applications that take a long time to initialize. **Dynamic** scaling reacts to a metric. AWS recommends combining proactive and reactive methods: predictive or scheduled scale for the known rise, dynamic scale as the backstop. That is the same pair Day 03 already teaches as pre-scale plus reactive backstop. The lecture should use the public names so a practitioner recognizes them, then return to Al-Waha’s words: forecast, cold start, pre-scale.

The SRE Workbook sentence is the citation to keep: an autoscaler needs adequate time to react, particularly when new instances cannot turn up and serve instantly; user-facing services reserve spare capacity.

Lag also includes a quota interaction. If the pool is already full, a reactive scaler can request a replica the quota will reject. Autoscaling does not relax a hard GPU quota. The honest residual is a larger quota, a longer window, a more efficient batch, or a reduced campaign. Hardware is a later conversation, after the current quota has been used honestly. Day 04 will take up rent versus buy against a date. Day 03 must not steal that morning. It should still say that an autoscaler cannot mint a GPU the quota does not hold.

CPU as a sole trigger fails twice. Day 02: CPU is not the incident. Day 03: CPU can rise because the batch is doing useful work, while chat latency is the user-visible harm. Scale and reserve decisions follow chat latency, queue, and the forecast.

**Rewrite must add.** Lag stack; HPA as a periodic loop; queue-depth scale still reactive; scheduled/predictive versus dynamic; quota can refuse the new replica; CPU is a poor sole trigger; backstop versus plan.

**Rewrite must not add.** Al-Waha peak time; Al-Waha cold-start length; a start-time the student could copy without reading the files; HPA default intervals presented as the lab’s clock.

### 2.6 Token cost

**Currently taught.** A token is the unit the model reads and writes. Day 01 used a session token cap against unbounded consumption. Day 03 uses the same unit as a capacity fact. Three budgets: live session, campaign volume, public-cache savings. A cached public hit spends zero model tokens. A patient letter spends local tokens only. A long generation holds the accelerator.

**Professional gap.** Token cost is a unit-economics and occupancy fact, and input and output are different meters.

FinOps Foundation unit-economics guidance treats cost per token as the starting AI unit, then asks teams to move toward cost per assist or cost per case. For this morning the useful units are: tokens per chat turn, tokens per letter, tokens avoided by a cache hit, and hours of pool time. Finance can recompute an external cell only if tokens, rate, and path are visible.

FinOps token-economics notes state the mechanics the lecture should teach without vendor prices: every call bills input and output; output often costs more per token than input; multi-turn sessions resend history, so input grows; batch paths can be priced differently from interactive paths; prefix caching discounts reused input and still runs the model. The same notes say rates change often, so a forecast must confirm current provider pricing. That sentence is the professional form of “price at today’s rate.”

OWASP LLM10:2025 Unbounded Consumption is already cited. Deepen it. Variable-length floods, denial of wallet, context overflow, and resource-intensive queries all spend tokens and GPU. Day 01’s session cap is the live-desk control. Day 03 adds the campaign token volume and the cache-hit path. A capacity table that talks about cost as a monthly feeling cannot be recomputed.

Tokens also occupy the device. Prefill cost grows with prompt length. Decode cost grows with output length. A campaign of long referral letters is a different load from a campaign of short intent labels, even at the same letter count. The lecture must not invent Al-Waha counts. It may say the serving sheet and the backlog file are where volume becomes hours.

Local serving cost is not the external token rate. Week 3 Day 2 already refused a quote that priced local tokens at the external rate. Day 03 should keep that distinction: the capacity table prices the allowed external path at today’s external rate, and records local throughput and hours as local facts. Mixing the two meters produces a page finance cannot audit.

**Rewrite must add.** Input versus output; session history growth; tokens as GPU occupancy; local meter versus external meter; cache hit as zero model tokens; OWASP unbounded consumption as the security name for the same budget; FinOps “confirm current pricing.”

**Rewrite must not add.** Al-Waha prices; public vendor dollar rates; backlog counts; tokens-per-second figures.

### 2.7 Today’s price versus yesterday’s price

**Currently taught.** External price is a rate per token, often per thousand. Finance can change it. A plan that multiplies by yesterday’s rate is a historical figure. Yesterday’s key may still sit in an old shell. Today’s file replaces it. The price change disciplines routing. Public leaflets allowed on the external model are priced at today’s rate. Patient letters stay off that model at every rate. Cost and residency are separate gates.

**Professional gap.** A stale rate is a change-control failure, not a rounding error.

The lecture should treat the finance release as an in-force document. Frameworks already say an in-force document beats a wish. Today’s price file is the rate in force. Yesterday’s key is superseded. A colleague who marks the plan done because the arithmetic closed on the old rate has treated a superseded figure as current. Claim, request, fact applies: “Finance already priced that path yesterday” is a claim about a rate that may no longer be in force.

Price changes punish two designs at once. The first is the draft that still reads the old key. The second is the routing temptation: send more volume to the external model because it looked faster, then discover that today’s rate changed the cost of that temptation. The lecture currently says this. It should add the audit habit: every external cell names the rate, the rate’s date or release, the token assumption, and the classification that allowed the path. Finance recomputes from those four. A cell that says “external, cheap” cannot be recomputed.

A price cap from Week 3 Day 2 returns in a new form. Then the cap constrained a fit. Now the cap, or the current rate, constrains the allowed public path during a surge. A path can clear yesterday’s arithmetic and fail today’s. The lab will ask what the price change punished. The lecture teaches the method: read today’s finance file, find yesterday’s key, recompute the allowed public path, and keep patient letters off the external model at every rate. The lecture does not write the lab’s two knowledge sentences.

Local work is not free. If the table prices only the external path and hides local hours, operations cannot see the reserve’s cost. If the table prices local tokens at the external rate, finance sees a fiction. Week 3 Day 2 already named that fiction.

**Rewrite must add.** In-force rate; superseded key; four audit fields; two punishments (stale arithmetic, and extra external volume); local meter kept separate; knowledge questions left as questions.

**Rewrite must not add.** Today’s Al-Waha rate; yesterday’s Al-Waha rate; SAR totals; the lab’s knowledge-file sentences.

### 2.8 PHI must not go to the faster external model

**Currently taught.** Patient letters stay on registered local adapters. Split a mixed file before any call. Public text may use the external model only when classed as public. Speed is a performance fact. Classification is a residency fact. Week 3 Day 2’s ruling still holds. A temporary external copy is a residency incident.

**Professional gap.** The temptation on a surge morning is operational, and the copies are wider than the prompt.

The client sentence in the vignette is the real pressure: the desk is crawling; send the letters to the faster model; finance already priced that path yesterday. Three errors sit in that sentence. Speed is offered as a residency waiver. A mixed campaign file is treated as one payload. A stale price is offered as authorization. The lecture must keep those errors separate so a student can refuse each one.

Course law is already public. PHI stays in the private zone. The external model is for content the cluster has classed as public. Week 3 Day 2 kept patient fields off the external model. Day 03 raises the volume: a campaign batch is the same rule at surge scale. Grouping letters for the local adapters is allowed. Grouping them for the external model is a residency failure at higher speed.

Copies count. Frameworks already say logs, traces, embeddings, backups, and vendor telemetry are part of the residency map. A surge adds more copies: the batch input file, retry payloads, dead-letter dumps, evaluation samples pulled “just to see why extraction failed,” and a cache that stored a reply derived from a letter. A public-answer cache that ingested a patient row is a residency incident even if the live route was correct.

Public background, clearly separated from the case and never as legal advice:

- HHS HIPAA cloud guidance: a cloud provider that creates, receives, maintains, or transmits ePHI is a business associate; encryption without the key does not remove that status; de-identified data is a different category, and de-identification still carries residual risk.
- Saudi PDPL, official SDAIA text: health data is sensitive personal data. Implementing Regulation Article 26 requires measures for health-data processing, minimum necessary use, and processor contracts.
- NDMO / SDAIA classification: classification follows impact; public is the level at which unauthorized disclosure does not produce the listed harms; a mixed dataset takes the highest applicable protection.
- SDAIA Generative AI Guidelines for Government: use of generative tools is limited to data classified as public; restricted and higher must not be entered; outputs stay human-reviewed; generative tools stay out of critical decisions that affect individuals.

The lecture may summarize those pages as background. Al-Waha’s rule remains the course rule. A faster model, a signed vendor contract, or a lower price does not reclassify a referral letter.

Split before any call. A mixed file of public preparation questions and patient letters cannot travel as one payload. Public rows follow the classification rule. Patient rows stay local. Chat rows that carry patient information are also PHI. The lecture should say “patient rows,” not only “letters,” so a chat turn that names a referral is not treated as public because it arrived on the live desk.

Clinical safety stays in force. A screening campaign increases access traffic. Urgency stays with a clinician. Emergency wording goes to a human. A faster external model is not a triage service.

**Rewrite must add.** Three errors in the client sentence; split mixed files; chat PHI as well as letter PHI; copies beyond the prompt; public background clearly marked; speed is not classification; temporary external processing is still a crossing.

**Rewrite must not add.** Packet row ids; letter text; national ids; a legal opinion; a claim that a BAA would make Al-Waha’s external path acceptable. Course law closes that path for PHI.

### 2.9 Public answer cache

**Currently taught.** Day 02’s cache stored clinic hours and dropped when the circular changed. Day 03’s cache stores a public answer. A hit spends no model call. A new public row still calls. An hours answer still follows the document in force. Neither cache is a reason to send a patient letter off the private pool.

**Professional gap.** Four caches are now in the engagement, and practitioners mix them.

1. **Day 02 hours cache.** Stores an answer derived from a circular. Invalidation is document-driven. A stale hit is a drift incident even when latency looks excellent.
2. **Day 03 public-answer cache.** Stores a public answer under a stored identity. A hit spends no model call and does not occupy the GPU. A new public identity still calls. This is an application response cache.
3. **Vendor prompt cache.** OpenAI and Anthropic document prefix caching. The provider reuses processed prompt state. The model still runs. Output is generated fresh. Cost and input latency can fall. The call still happens. A prompt-cache hit is not Day 03’s public-answer hit.
4. **Semantic cache.** A near-match on meaning returns a stored answer. Useful for public leaflets. Dangerous if a near-match crosses from a public question to a patient-specific question, or if the stored answer has gone stale.

The lecture must draw line 2 against line 3 in plain language. “Cached” in vendor marketing often means prompt cache. Today’s rule is stricter: a stored public answer spends no model call. If the implementation still calls the model, the reserve is still being spent.

Invalidation still matters. A public leaflet answer is valid while the stored identity and the justifying public document remain valid. Day 02’s hours rule still applies to hours. Day 03 must not teach that the public-answer cache drops on every circular, and must not teach that the hours cache is today’s object. The two caches are different files and different events.

A cache hit returns capacity. Public questions that would have queued on the GPU leave the queue. That capacity returns to chat and to the remaining batch share. A design that keeps calling the model for answers already stored makes the reserve smaller than the table claims.

PHI must not enter the public cache. A reply that contains a patient identifier is not a public answer. Caching it creates a store Week 4 Day 1 would have to name on a deletion map. Day 03 does not reopen deletion. It does say the public cache holds public answers only.

Exact identity versus semantic nearness should be taught at decision level. Today’s course object is a stored public answer keyed by identity. Semantic caching is a later design with a wrong-answer risk. The lecture may name the risk. The lab’s rule remains: a cached public id spends no call; a new public row still calls.

**Rewrite must add.** Four caches; prompt cache still calls; hit frees GPU; invalidation kept distinct from Day 02; PHI excluded; new public row still calls.

**Rewrite must not add.** Cached answer text from the packet; public ids as lab answers; a claim about which Al-Waha rows hit.

### 2.10 Cross-cutting gaps

**Goodput versus throughput.** DistServe defines goodput as the request rate that still meets the latency objectives. A batching change that raises tokens per second and pushes chat out of budget has raised throughput and lost the live SLO. Day 03’s table needs both: campaign throughput, and chat latency while the batch runs.

**Two SLOs on one system.** SRE’s SLO chapter: an SLI is a measured quantity; an SLO is the target. Chat latency is one SLI. Campaign completion inside the window is another. A single “the GPU is busy” sentence measures neither.

**Golden signals, split by load.** Day 02’s board recorded latency, errors, tool failures, and cost. Day 03 needs that board split by load. Combined latency hides a starved desk behind a busy batch.

**Capacity table missing from the artifact catalog.** The catalog lists operations plan, timeline, runbook, and others. Day 03 produces a capacity table and a serving note. The chapter’s artifact section is usable. The catalog does not yet give those pieces a home. That is a book-level gap. The day rewrite can still teach the bar.

**Glossary gaps.** Glossary has cold start and quota. It lacks chat reserve, batching, continuous batching, pre-scale, reactive scaling, token budget, public-answer cache, and goodput. Lookup after the chapter will be weaker than the chapter.

**Sources page gaps.** `sources.md` has SRE, OWASP, NIST, HIPAA as US baseline, and Saudi public background. It lacks Orca, vLLM, Triton, Kubernetes quota and probes, FinOps token economics, and S-LoRA. Further reading in the chapter should stay summarized. The sources page can carry the URLs.

**Length ceiling.** Deepening section 7 without cutting repetition will exceed 6,500 words. The current chapter repeats the same rules in vignette, model, heuristics, foundations, example, judgment, failures, and checklist. Keep the repetition that teaching needs. Cut restated slogans. Spend the saved words on mechanisms.

**Interview notes.** The morning interviews finance and the BI lead. The artifact section mentions quotations apart from interpretation. It should state the interview-note bar: session metadata, quotations, claims versus facts, follow-up, open questions. It must not write the notes.

**Day 04 bridge.** Day 04 already assumes Day 03 left the adapters on one process, chat inside latency, and a table at today’s price. The Day 03 close should keep that handoff and refuse to preview site names, partner names, or rent-versus-buy figures.

---

## 3. Sections

Rewrite each spine section as specified. Keep Harborlight. Keep questions for Al-Waha. Keep the spoiler fence in section 5 of this plan.

### Section 1 — Field vignette

Keep Harborlight Clinics, the Monday campaign, the live desk, the small private pool, registered adapters on one process, and the two-sentence call. Keep the refusal.

Deepen the opening evidence without adding Al-Waha facts. After the call, the engineer opens four things: the forecast, the serving sheet, the Day 02 board, and the capacity draft. The board shows chat latency moved. Combined GPU busy-ness does not explain the desk. Letters are unbatched. The extra process started at the named peak is still loading. The draft still uses yesterday’s external rate. A colleague has marked the plan done.

Keep the resolution paragraph. Add one clause: public cached answers spent no model call and left the pool. Add one clause: the mixed file was split before any call.

Do not put Harborlight numbers that could be mistaken for Al-Waha. If the vignette needs a window, say “a completion window measured in hours.” Do not import a lab window.

### Section 2 — Why this day exists

Keep the Day 02 / Day 03 / Day 04 chain. Keep Week 2 Day 4, Week 3 Day 2, Week 3 Day 4.

Add three sentences of professional placement. First: operate competency is under load; seeing yesterday’s incident does not hold today’s desk. Second: Week 3 Day 2’s quota constrained a fit; today’s quota constrains a live mix of chat and batch. Third: the tempting repairs are borrow the external model, let the batch run until chat complains, or turn on an autoscaler and hope. Each repair fails a constraint already accepted.

Keep the artifact sentence: capacity table and serving note, standing without the author.

### Section 3 — Learning objectives

Keep the eight objectives. Add two, or fold them into existing ones if the list must stay short:

- Distinguish an application public-answer cache, which spends no model call, from a vendor prompt cache, which still calls the model.
- Keep cost and residency as separate gates: a path can be cheap and forbidden, or allowed and unaffordable.

If the list grows, keep each objective a decision, not a topic name.

### Section 4 — Prerequisites, and what this chapter does not cover

Keep the current prerequisites. Add Day 01’s session token cap and Day 02’s split between CPU and the incident board.

Keep the non-coverage paragraph. Expand the unprinted list to match the user fence and the lab fence: prices, hashes, tokens-per-second figures, backlog counts, peak times, and cold-start lengths. The current paragraph already names the first five. Add cold-start length, which the chapter later promises to leave in the files.

State again: no commands, paste blocks, check strings, file replacements, or required page sentences.

### Section 5 — Mental model

Keep the contest sentence: scarce pool, clock, residency rule, price that can change overnight.

Name four clocks:

1. Chat latency: a person is waiting now.
2. Campaign window: the backlog must finish inside the forecast’s window.
3. Cold-start wait: a new process is not capacity until ready.
4. Finance-rate date: the external cells use the rate in force today.

Keep quota, reserve, batching, cold start, token budget, today’s price, yesterday’s price. Add one sentence on goodput: throughput that breaks chat latency is not a successful surge.

Keep the ASCII flow. Add two lines if space allows: split the mixed file before any call; Day 02 board split by load.

Define prefill and decode in one sentence each, because later sections need them. Prefill reads the prompt and produces the first token. Decode produces the remaining tokens one step at a time. Chat feels both. A long letter prefill can stall chat decode on a shared process.

### Section 6 — Decision rules and heuristics

Keep the current rules. They are the day’s spine.

Add:

- Split the Day 02 board by load before declaring the reserve sufficient.
- If chat is idle, the batch may borrow unused reserve; when a chat turn arrives, the reserve returns.
- Measure cold start from serving evidence before choosing a start time.
- Treat a vendor prompt-cache hit as a model call.
- Recompute every external cell after a rate change; completeness of other cells does not repair a stale rate.
- A temporary external copy of patient rows is a residency incident.

Keep “refuse done when the arithmetic used a stale price.”

### Section 7 — Technical foundations

This is the deepening section. Keep the current subsection titles. Add subsections only where a mechanism would otherwise be lost. Target: replace thin paragraphs; do not append a survey.

**Shared GPU quota.** Keep the current definition and the Week 3 Day 2 contrast. Add hard admission, no overcommit, GPU memory and KV cache as serving resources, and the SRE lesson that queries per second is a poor capacity unit when request costs differ. Mention isolation as the reason a reserve must be enforceable. Do not print a GPU count.

**Chat reserve.** Keep the invariant and the three implementation shapes. Add criticality, the utilization knee, work conservation, and prefill/decode interference. State the honest residuals if the remaining share cannot meet the window: longer window, larger quota, more efficient batch, reduced campaign scope. Day 02 board, split by load, is the witness.

**Batching.** Teach static grouping, dynamic server batching, and continuous batching. Teach the latency-throughput trade. Teach KV cache as a fill limit. Keep the window test. Keep residency unchanged. Add generation length. Add one-base multi-adapter serving as the quota reason several registered adapters share a process.

**Cold start.** Keep the current definition. Add probe kinds, the phase list, readiness as capacity, guessed wait as failure, warm spare versus pre-scale, adapter attach as part of ready.

**Why reactive scaling misses the first minutes.** Keep the three reasons. Add the lag stack: sample, decide, schedule, start, load, ready. Name scheduled or predictive scale as the public cousins of pre-scale, and dynamic scale as the backstop. State that a hard quota can refuse the replica the scaler requested. Keep CPU as a poor sole trigger. Leave peak time and cold-start length unprinted.

**Today’s price and yesterday’s price.** Keep the current argument. Add in-force document, superseded key, four audit fields, local meter versus external meter, FinOps instruction to confirm current pricing. Leave rates unprinted. Leave the lab’s “what the price change punished” as a question.

**Token budget.** Keep the three budgets. Add input versus output, session history growth, tokens as occupancy, OWASP unbounded consumption, Day 01 session cap as ancestor.

**Registered adapters on one process.** Keep register, hash as identity, no printed hash, lookalike name as label, external model off the local process. Add the memory reason one base is a quota decision. Unregistered candidate stays unloaded.

**Public cache and the Day 02 hours cache.** Keep the distinction. Add prompt cache versus answer cache. Add hit frees GPU. Add PHI excluded from the public cache. Add new public row still calls.

**What the capacity table is for.** Keep the current paragraph. Add: finance recomputes external cells; operations sees the reserve; the board split shows chat held; refused options sit beside chosen ones.

If a tenth subsection is needed, add **Two promises on one pool**: chat SLO and campaign window, goodput versus raw throughput. That subsection prevents the table from becoming a single tokens-per-second boast.

### Section 8 — Worked example on the parallel case

Keep Harborlight. Keep the sequence: forecast first; whole-pool batch starves chat; reserve and cap; unbatched misses, batched meets; reactive start misses; pre-scale; split mixed file; replace stale rate; registered load; table and note with refused options.

Deepen with invented Harborlight figures only if they are obviously invented and cannot be copied into Al-Waha. Safer path: keep the example qualitative, and add one paragraph on the arithmetic **shape**:

- remaining share after reserve;
- batched hours versus window;
- chat latency with reserve in place;
- external tokens on the allowed public path times today’s rate;
- cache hits subtracted from model calls.

Say the shape. Do not fill Al-Waha cells. If Harborlight numbers appear, label them as invented for the parallel case, and make them unlike any lab-looking round numbers the writer might have seen. Preferred: no numbers.

Add the mixed-file split as a named step. Add the colleague’s “faster this morning” proposal and the refusal. Add the stale draft marked unfinished.

### Section 9 — Judgment under client constraints

Keep the current headings. Deepen four of them.

**The faster model.** Add: split first; chat PHI is still PHI; public path priced at today’s rate; speed is not a waiver.

**The stale quote.** Add: in-force rate; superseded key; a complete table at the old rate is unfinished.

**The small quota.** Add: autoscaler cannot mint quota; residual risk can be named; Day 04 will take hardware against a date.

**Privacy of the batch.** Add copies: retries, traces, caches, evaluation samples.

Keep clinical safety, authority seats, handover.

### Section 10 — How this appears in Al-Waha, as questions

Keep the already-released facts: Day 02 board and hours cache; Week 3 Day 2 registered adapter, GPU quota, price cap, patient data off the external model, cloud fine-tune closed; Week 3 Day 4 eye-screening campaign and last year’s month as a poor copy; Week 1 `p-forecast`; this morning’s background sentences.

Keep the question list. Add, without answering:

- If a public answer is already stored, does that question still occupy the pool?
- Which board split shows whether chat held while the batch ran?
- Which rate is in force after finance issued a new file?

Keep the closing instruction: read prices, hashes, tokens-per-second figures, backlog counts, peak times, and cold-start lengths from the files in the lab. Do not write the capacity table or serving note here.

Do not add adapter ids, model ids, file keys, or the lab window unless a later editorial decision treats student-background miss messages as already released **and** accepts that the lecture is read before those pages. Default for this plan: keep them out. The lecture is pre-lab.

### Section 11 — Failure modes of weak FDE work

Keep the current list. Add:

- **Prompt cache treated as a free answer.** The model still ran. The reserve was still spent.
- **Board not split by load.** Combined latency looks acceptable. Chat did not hold.
- **KV cache exhausted while CPU looks ordinary.** The pool cannot admit the chat turn. The host graph does not say why.
- **Idle reserve never returned to chat.** The batch borrowed the slice and kept it.
- **Quota ignored by the scaler.** A new replica was requested. Admission refused it. The plan assumed the replica existed.
- **PHI in the public cache.** A patient reply was stored as if it were a leaflet.

Keep “leave Al-Waha’s hidden trap unnamed.” Do not name packet traps, check ids, or gold sentences.

### Section 12 — Field checklist

Keep the seventeen items. Insert or adjust so the list still fits a client morning:

- Split the board by load.
- Split mixed files before any call.
- Measure cold start from evidence.
- Distinguish public-answer cache from prompt cache.
- Confirm today’s rate on every external cell.
- Keep patient rows, including chat rows that carry patient information, on the local path.

Seventeen to twenty items is enough. A longer list becomes the lab.

### Section 13 — Artifact standard

Keep capacity table and serving note. Keep must-contain and must-not-claim.

Add interview notes as a third piece the morning produces, at catalog bar: quotations apart from interpretation; finance notes keep today and yesterday as the client’s words; BI-lead notes keep campaign and backlog as the client’s words. Do not write those notes.

Add traceability: every figure said, counted, or measured, with a source. Finance recomputes. Operations restores the split after restart.

Note for the book, not necessarily for this chapter: the artifact catalog should later gain a capacity-table entry. The chapter can teach the bar without waiting.

Must not claim, add: a tokens-per-second boast with no chat-latency cell; an external total with no rate date; a reserve that exists only as a sentence.

### Section 14 — Bridge into the Student Copy

Keep the current bridge. It already lists the morning’s work without commands.

Do not add file names beyond what the current bridge already uses. Do not add check names. Do not add the sprint order as a paste recipe. The current bridge says “You sequence the sprint,” which is enough.

Keep the three carry questions. They are the right close.

### Section 15 — Review, transfer, further reading

Keep the ten review questions. Add two if space remains:

- Why is a vendor prompt-cache hit still a model call?
- Why can an autoscaler fail to help even after it has requested a new replica?

Keep the transfer prompt. It is already about the reader’s organization.

Replace vague further reading with named, summarized primary sources. Suggested list, still “not Al-Waha evidence”:

- Google SRE, Handling Overload; Service Level Objectives; Monitoring Distributed Systems; Addressing Cascading Failures.
- Google SRE Workbook, Managing Load.
- Dean and Barroso, The Tail at Scale.
- Yu et al., Orca, OSDI 2022.
- Kwon et al., vLLM / PagedAttention, SOSP 2023.
- Zhong et al., DistServe, OSDI 2024.
- Agrawal et al., Sarathi-Serve, OSDI 2024.
- Crankshaw et al., Clipper, NSDI 2017.
- Sheng et al., S-LoRA, MLSys 2024.
- NVIDIA Triton dynamic batching documentation.
- Kubernetes ResourceQuota, probes, HPA, PriorityClass.
- AWS predictive, scheduled, and dynamic scaling overviews.
- OWASP LLM10:2025 Unbounded Consumption.
- NIST AI RMF Manage; NIST AI 600-1.
- FinOps Foundation unit economics and token-cost notes.
- OpenAI and Anthropic prompt-caching documentation, used only to distinguish prompt cache from answer cache.
- HHS HIPAA cloud guidance, as US background.
- SDAIA PDPL, NDMO classification, SDAIA generative-AI guidelines, as Saudi public background, not legal advice.
- Course frameworks: zone and residency; in-force document; incident reconstruction. Artifact catalog: operations plan as the Friday form.

Do not paste abstracts. Do not copy paper speedup numbers into the chapter as if they were Al-Waha measurements. Public papers often print tokens-per-second and latency figures. The lecture summarizes the mechanism and leaves those figures on the source page.

### Length plan

Current: 6,434 words. Ceiling: 6,500. Deepening section 7 by about 800–1,200 words requires cutting about the same amount of repeated slogan elsewhere.

Cut candidates:

- Vignette resolution that restates section 6.
- Judgment paragraphs that restate decision rules without a new constraint.
- Failure-mode sentences that repeat the checklist.
- Mental-model sentences that section 7 will now carry.

Keep:

- Decision rules.
- Harborlight sequence.
- Al-Waha questions.
- Spoiler paragraph in section 4.
- Artifact bars.

If the writing standard is later relaxed for operate-week chapters, depth can grow. Until then, replacement is the method.

### Back matter, if the book is revised with the chapter

- Glossary: chat reserve, batching, continuous batching, pre-scale, reactive scaling, token budget, public-answer cache, goodput, readiness.
- Sources: serving papers and official docs listed above.
- Artifacts: capacity table and serving note.
- Frameworks: optional short frame, “capacity is an operating design,” pointing at Day 03.

Those back-matter edits are out of scope for a Day 03-only rewrite unless the parent asks. They are recorded so the chapter does not become the only place the new terms live.

---

## 4. URLs

Primary pages used for this plan. Summarize in the lecture. Do not dump. Do not treat public figures as Al-Waha evidence. Job pages and vendor prices date quickly.

### Serving pool, overload, latency, SLOs

- Google SRE, Handling Overload. Capacity in reserved resources; criticality; batch as sheddable; per-customer quota. https://sre.google/sre-book/handling-overload/
- Google SRE, Service Level Objectives. SLI, SLO, SLA; latency and throughput as different indicators. https://sre.google/sre-book/service-level-objectives/
- Google SRE, Monitoring Distributed Systems. Latency, traffic, errors, saturation. https://sre.google/sre-book/monitoring-distributed-systems/
- Google SRE, Addressing Cascading Failures. Overload becomes a cascade when retries and queues amplify. https://sre.google/sre-book/addressing-cascading-failures/
- Google SRE Workbook, Managing Load. Autoscaler needs time when instances cannot serve instantly; user-facing services reserve spare capacity. https://sre.google/workbook/managing-load/
- Google SRE, Load Balancing at the Frontend. Latency-sensitive versus throughput-sensitive traffic. https://sre.google/sre-book/load-balancing-frontend/
- Dean and Barroso, The Tail at Scale, CACM 2013. Tail latency, shared resources, queueing. https://research.google/pubs/the-tail-at-scale/ and https://cacm.acm.org/research/the-tail-at-scale/
- SRE load-shedding lesson, Google Cloud blog. Batch as non-critical retryable; work conservation. https://cloud.google.com/blog/products/gcp/using-load-shedding-to-survive-a-success-disaster-cre-life-lessons

### GPU quota and isolation

- Kubernetes Resource Quotas. Hard aggregate limits; GPU as extended resource; no overcommit. https://kubernetes.io/docs/concepts/policy/resource-quotas/
- Kubernetes, Schedule GPUs. Device plugin resources such as `nvidia.com/gpu`. https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/
- NVIDIA MIG User Guide. Partitioned GPU instances with isolated memory paths. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/
- Kubernetes Priority and Preemption. Priority as one public form of admitting critical work first. https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/

### Batching and LLM serving

- Yu et al., Orca, OSDI 2022. Iteration-level scheduling; continuous batching. https://www.usenix.org/conference/osdi22/presentation/yu and PDF https://www.usenix.org/system/files/osdi22-yu.pdf
- Kwon et al., vLLM / PagedAttention, SOSP 2023. Batch size limited by KV-cache memory. https://arxiv.org/abs/2309.06180
- Zhong et al., DistServe, OSDI 2024. Prefill/decode interference; goodput under TTFT and TPOT. https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin and PDF https://www.usenix.org/system/files/osdi24-zhong-yinmin.pdf
- Agrawal et al., Sarathi-Serve, OSDI 2024. Chunked prefills; stall-free schedules that protect decode latency. https://www.usenix.org/conference/osdi24/presentation/agrawal and PDF https://www.usenix.org/system/files/osdi24-agrawal.pdf
- Crankshaw et al., Clipper, NSDI 2017. Batching raises throughput and latency; SLO chooses the trade. https://www.usenix.org/conference/nsdi17/technical-sessions/presentation/crankshaw and PDF https://www.usenix.org/system/files/conference/nsdi17/nsdi17-crankshaw.pdf
- Sheng et al., S-LoRA, MLSys 2024. Many LoRA adapters on a shared base. https://proceedings.mlsys.org/paper_files/paper/2024/hash/906419cd502575b617cc489a1a696a67-Abstract-Conference.html
- NVIDIA Triton, dynamic batching. Server-side grouping, delay, preferred sizes. https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html
- vLLM engine arguments. Concurrency caps such as max sequences and max batched tokens. https://docs.vllm.ai/en/stable/configuration/engine_args/
- Hugging Face TGI streaming and overload. Streaming changes perceived wait; overload returns an error when concurrency is capped. https://huggingface.co/docs/text-generation-inference/en/conceptual/streaming
- OpenAI Batch API. Throughput path with a completion window, distinct from interactive chat. https://developers.openai.com/api/docs/guides/batch

### Cold start, probes, autoscaling lag

- Kubernetes probes. Startup, readiness, liveness. https://kubernetes.io/docs/concepts/workloads/pods/probes/
- Kubernetes Horizontal Pod Autoscaler. Periodic control loop; metrics; ready pods. https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/
- GKE HPA troubleshooting. Metric-to-scale delay is normal. https://cloud.google.com/kubernetes-engine/docs/troubleshooting/horizontal-pod-autoscaling
- KEDA ScaledObject. Queue-depth scale remains reactive polling. https://keda.sh/docs/2.21/reference/scaledobject-spec/
- AWS Auto Scaling overview. Scheduled, predictive, dynamic. https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS predictive scaling. Long initialization named as a reason to scale before demand. https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html
- AWS scheduled scaling. Known-time capacity changes. https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html
- AWS dynamic scaling. Reactive policies. https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html
- Google Cloud Run GPU configuration and best practices. GPU start versus model load. https://cloud.google.com/run/docs/configuring/services/gpu and https://cloud.google.com/run/docs/configuring/services/gpu-best-practices

### Token cost and today’s rate

- OWASP LLM10:2025 Unbounded Consumption. https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/
- OWASP Top 10 for LLM Applications 2025 list. https://genai.owasp.org/llm-top-10/
- FinOps Foundation, Unit Economics. Cost per token as a starting unit. https://www.finops.org/framework/capabilities/unit-economics/
- FinOps Foundation, AI FinOps overview. https://www.finops.org/wg/finops-for-ai-overview/
- FinOps Foundation, token costs from provider APIs. Input/output; rates change; confirm current pricing. https://www.finops.org/wg/token-economics-saas/
- FOCUS AI model billing. Token direction and cache action as billing dimensions. https://focus.finops.org/docs/specification/v1-5/features/ai-model-billing/
- OpenAI pricing page. Evidence that vendor rates are published and change. Do not copy figures into the lecture. https://developers.openai.com/api/docs/pricing
- NIST AI RMF 1.0. Manage function: allocate resources to mapped and measured risks after deployment. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10 and PDF https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- NIST AI RMF Manage playbook. https://airc.nist.gov/airmf-resources/playbook/manage/
- NIST AI 600-1 Generative AI Profile. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence and PDF https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf

### Public cache versus prompt cache

- OpenAI prompt caching. Prefix reuse; the model still generates. https://developers.openai.com/api/docs/guides/prompt-caching
- Anthropic prompt caching. Prefix cache; fresh generation. https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- GPTCache repository. Application-level LLM cache with eviction. Use as an example of response caching, not as a required product. https://github.com/zilliztech/GPTCache
- Amazon ElastiCache semantic-caching best practices. TTL versus freshness. https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html

### PHI, classification, residency — background only

- HHS, HIPAA and cloud computing. https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
- HHS, business associates. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html
- HHS, de-identification. https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html
- SDAIA, Personal Data Protection Law, English text. Health data as sensitive. https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf
- SDAIA, PDPL Implementing Regulation. Article 26, health data. https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf
- NDMO / SDAIA data-management and personal-data standards. https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf
- SDAIA Data Classification Policy. https://sdaia.gov.sa/en/SDAIA/about/Documents/DataClassificationPolicy.pdf
- SDAIA Generative AI Guidelines for Government. Public-classified data; restricted and higher kept out. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf
- SDAIA regulations index. https://sdaia.gov.sa/en/SDAIA/about/pages/regulationsandpolicies.aspx

### Course anchors, not public web

- `Lecture Notes/00-writing-standard.md`
- `Lecture Notes/frameworks.md` — zone and residency; in-force document; incident reconstruction
- `Lecture Notes/glossary.md`
- `Lecture Notes/artifacts.md`
- `Lecture Notes/sources.md`
- `Version 02/Week 04/Day 03/Student_Copy/00-background.md` — already-released morning facts
- Earlier lecture chapters Day 02, Week 3 Day 2, Week 3 Day 4, Day 04 prerequisites

Student words, forecast, server, surge, pages, and finish chapters contain lab discovery. They are not sources for sentences the pre-lab lecture may print.

---

## 5. Spoilers

### Fence requested for this research

Do not print, in the lecture or in any student-facing rewrite:

- prices
- hashes
- tokens-per-second figures
- backlog counts
- peak times

Extend the same fence, because the chapter and the lab already treat them as file values:

- cold-start lengths
- chat-latency figures
- SAR totals
- adapter hashes and candidate hashes
- packet row text
- watermarks
- check strings
- gold capacity sentences
- gold knowledge-file sentences
- interview-note gold rows

### Current chapter audit

The current `Day 03.md` holds the requested fence.

- No Al-Waha price appears.
- No hash appears. The chapter says the lecture prints no hash.
- No tokens-per-second figure appears. The chapter names the unit and leaves the figure in the file.
- No backlog count appears.
- No peak time appears. The chapter says peak time and cold-start length stay unprinted.
- `p-forecast` appears, which Week 1 Day 02 already released as a forecast problem id.
- The eye-screening campaign appears, which Week 3 Day 4 already released.
- Harborlight facts stay invented and qualitative.
- Al-Waha section 10 asks and does not answer.

A rewrite that “adds professional depth” can break this fence in ordinary ways: pasting a public paper’s tokens-per-second number beside a sentence about Al-Waha; using a vendor price as a teaching example that a student then copies into the capacity table; printing the lab window because a miss message in the student background already names it; copying filled capacity headings from later student chapters; writing the two knowledge answers because the lecture already teaches the ideas.

### What the lecture may say, because it is already released by this morning’s background or earlier days

The pre-lab lecture may use:

- The surge is on the forecast.
- Leave with registered adapters on one process, chat inside its latency while the batch runs, and a capacity table at today’s external price.
- A batch sent to the external model because it is faster today is not done.
- A plan still priced at yesterday’s rate is not done.
- Chat must hold latency while the batch runs.
- Week 3 Day 2: registered adapter, GPU quota, price cap, patient data off the external model, cloud fine-tune closed.
- Week 3 Day 4: eye-screening campaign next month; last year’s month is a poor copy.
- Week 1: `p-forecast` as a forecast problem.
- Day 02: board for latency, errors, and tool failures; hours cache drops when the Ramadan circular changes.
- External model for content classed as public; PHI stays in the private zone.

The lecture asks the student to read the files for the values. It does not preview those values.

### What later student chapters contain, and why the lecture still stays closed

Student chapters after background name adapter ids, model ids, file names, the lab window, the old price key, and miss messages. The lecture is read **before** `Student_Copy`. How-to-use is explicit: a student who has not done the lab should still discover the day’s constraints. Therefore the rewrite should not import those later-page names merely because they exist in the student copy.

If an instructor later decides that background miss-messages count as already released, that is an editorial decision. This plan’s default is the stricter pre-lab rule, which the current chapter already follows.

### Gold answers the rewrite must not write

The lab asks two knowledge questions: why reactive scaling misses the first minutes, and what the price change punished. The lecture teaches the ideas in professional language. It does not write the two short sentences the finish chapter grades.

The lab’s capacity page has seven headings and filled sentences. The lecture teaches the artifact bar. It does not fill those headings.

The lab’s interview notes record finance on today and yesterday, and the BI lead on the campaign and the backlog. The lecture may say the interviews happen. It does not write the notes.

### Public-source spoiler risk

Orca, vLLM, DistServe, Sarathi-Serve, Clipper, and vendor pages print throughput, latency, GPU types, and speedups. Those figures are public and still dangerous in this chapter, because a student can mistake a paper’s tokens-per-second number for a serving-sheet value, or paste a vendor price into a finance cell. Summarize mechanisms. Leave public figures on the public pages.

Vendor pricing pages change. The lecture may say rates are published and can change overnight. It should not print a public dollar rate, and it must not print Al-Waha’s rate.

Kubernetes and HPA pages print default intervals. Those defaults are not Al-Waha’s cold start or peak. Do not import them as the morning’s clock.

### Harborlight spoiler hygiene

Harborlight may be worked in full. Harborlight must not reuse Al-Waha ids, file names, or figures. Invented qualitative language is the current and preferred method. If a later draft adds Harborlight numbers, they must be labeled invented and must not match lab files.

### Research-process note for the parent

This research read the lecture, writing standard, front and back matter, adjacent chapters, and student-safe Day 03 background, words, role, forecast, pages, and finish pages, in order to audit spoilers and already-released facts. Packet JSON files that hold prices, hashes, throughput, forecast counts, and peak times were not opened. Solution copies were not opened. The day plan does not reproduce lab values seen on student pages.

### Rewrite spoiler checklist

Before accepting a deepened chapter, search it for:

- currency amounts, SAR, “per 1k”, “per thousand” with a number attached
- hash-like strings
- tokens per second with a number
- backlog counts
- clock times that could be a peak
- cold-start durations
- latency figures
- adapter or candidate hashes
- filled capacity-page sentences
- the two graded knowledge sentences
- lab commands and check ids

A clean search is necessary and not sufficient. A sentence can spoil without a number: “the unbatched path misses the window and the batched path clears it,” said of Al-Waha, answers a lab measurement. The current chapter correctly keeps that test as a professional rule and leaves Al-Waha’s rates in the file.

---

## 6. Rewrite recommendation

**Do rewrite section 7.** That is where the 6.5 becomes an 8.

**Do not expand past 6,500 words** unless the writing standard is changed. Cut repetition to pay for mechanisms.

**Keep Harborlight, the question-only Al-Waha section, and the spoiler paragraph.**

**Keep the decision.** The morning still ends with chat holding latency, the campaign on the local pool, patient rows off the external model, cached public answers spending no call, extra capacity started one cold start before the peak, and a table priced at today’s rate.

**Deepen the nine requested topics as mechanisms:**

1. GPU quota as a hard serving pool, distinct from Week 3’s training count, with memory and admission.
2. Chat reserve as enforceable criticality, with a board split by load.
3. Batching as static, dynamic, and continuous, tested against the window, limited by KV cache, unchanged in residency.
4. Cold start as phased ready-time, gated by readiness, measured from evidence.
5. Autoscaling lag as sample-decide-schedule-load-ready, with predictive or scheduled scale for a named peak and reactive scale as backstop.
6. Token cost as input, output, occupancy, session cap, and cache savings, on separate local and external meters.
7. Today’s price as the in-force rate; yesterday’s key as superseded; stale arithmetic unfinished.
8. PHI kept off the faster external model at every rate, including chat rows and copies.
9. Public answer cache as a stored answer that spends no model call and no GPU, distinct from Day 02’s hours cache and from vendor prompt cache.

**Leave in the files:** prices, hashes, tokens-per-second figures, backlog counts, peak times, cold-start lengths, and every other lab measurement.

**Day 04 handoff:** Day 03 holds a planned surge. Day 04 survives an unplanned failure. Do not preview Day 04’s site, partner, or procurement answers.

The current chapter is safe to hand a student this morning. It is not yet at extreme professional depth. The rewrite is a deepening of foundations, citations, and cache/price/PHI distinctions, paid for by cutting repeated slogans, with the spoiler fence unchanged.
