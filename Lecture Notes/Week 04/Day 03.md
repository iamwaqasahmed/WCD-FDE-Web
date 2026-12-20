# Week 4 Day 03 — Hold the live desk while the campaign backlog runs

Read this chapter before you open `Version 02/Week 04/Day 03/Student_Copy`. The lecture teaches the ideas of the day.

## 1. Field vignette

Harborlight Clinics is a fictional private clinic group. It opened a screening campaign on Monday. Local clinics began sending referral letters in a burst. The patient-access desk still had to answer live chat. Both loads wanted the same small pool of graphics processors in Harborlight's private cloud. Registered adapters for extraction, intent, and local reply ran on one serving process. Public leaflet answers could use a stored cache. Patient letters stayed in the private zone.

By mid-morning the operations lead called with two sentences.

> The chat desk is crawling. Send the campaign letters to the faster external model until the backlog is gone. Finance already priced that path yesterday.

The engineer opened four records before answering. The forecast named the campaign, a completion window measured in hours, and a peak at the opening of the campaign desk. The serving sheet recorded how long a new process needed before it could take a request. The Day 02 board, split by load, showed chat latency had left its budget while combined accelerator busy-ness stayed high and uninformative. Letters were arriving one at a time. A candidate process started at the named peak was still loading weights. The capacity draft still used yesterday's external rate. A colleague had marked the plan done because the arithmetic closed on that old rate.

The engineer refused the external path for the letters. Those letters carried patient information. A temporary copy on the external model, kept only until the backlog cleared, would still have been a residency incident. The mixed campaign file was split before any call. Patient rows stayed on the registered local adapters. Chat rows that named a referral stayed on that same local path. The live desk received a reserved slice of the pool. When chat was idle, the batch borrowed the unused slice. When a chat turn arrived, the slice returned. The letters were grouped so the local process could finish inside the forecast window. One new process started early enough that its cold start completed before the peak. Cached public answers spent no model call and left the pool. The capacity table was rebuilt at today's external rate. A plan priced at yesterday's rate was returned as unfinished.

The live desk recovered its latency. The campaign continued on the local pool. Finance received a table that named throughput, today's price, chat latency, and hours, with the refused options written beside the chosen ones.

## 2. Why this day exists in an FDE engagement

Day 02 taught the engagement to see. The board recorded latency, errors, tool failures, and cost. The timeline matched the replay. The hours cache dropped when the circular changed. A client who can reconstruct yesterday's incident can still lose today's desk if a batch consumes the whole accelerator pool, if capacity arrives after the peak has started, or if the plan is still priced at a rate finance has already replaced.

Operate competency is under load this morning. Seeing yesterday's incident and holding today's desk are different skills. The client has a small private quota, because patient data must stay in the private zone. The client also has a contracted external model that is faster on some public text and priced on today's sheet. A campaign backlog then arrives on a forecast. The tempting repairs are to borrow the external model, to let the batch run until chat complains, or to turn on an autoscaler and hope. Each repair fails a constraint already accepted: residency, live latency, or a current price.

Week 2 Day 4 shipped a probed private-cloud service. Week 3 Day 2 served a registered adapter inside a GPU quota and a price cap, and kept patient fields off the external model. That quota constrained a fit. Today's quota constrains a live mix of chat and batch. The two objects share a word. They are different ceilings. Week 3 Day 4 announced a campaign whose demand would leave last year's month behind. Day 02 made latency visible. Day 03 asks whether serving can hold that latency while the backlog runs, and whether the capacity page tells the truth about today's price.

A surge design that starves chat, or that sends sensitive batch work off the private pool, will be unready for Day 04's site failure or partner timeout. Capacity is an operating design. Hardware is a later conversation, after the current quota has been used honestly.

The artifacts are a capacity table and a serving note. Both have to stand without the author in the room.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Treat a shared accelerator quota as one hard pool with competing loads, and reserve enforceable capacity for the live desk so chat can hold its latency while a batch runs.
2. Explain batching as three serving acts, static grouping, dynamic server batching, and continuous batching, and say why an unbatched rate can miss a window even when the hardware is the same.
3. Name the key-value cache as a serving resource that can cap how full a batch may become, and distinguish goodput that meets chat latency from raw throughput that breaks that latency.
4. Define cold start as a phased wait gated by readiness, and explain why reactive scaling misses the first minutes of a surge.
5. Pre-scale from a forecast by starting early enough that the cold start completes before the peak, and keep reactive scale as a backstop.
6. Price a capacity plan at today's external rate, treat yesterday's rate as superseded, and refuse a plan that still uses the old figure.
7. Keep a token budget visible: public cached answers spend no model call, a vendor prompt-cache hit still calls the model, and a live session still has a ceiling.
8. Keep cost and residency as separate gates, and refuse to send sensitive batch work, including chat rows that carry patient information, to a faster external model.
9. Write a capacity table and a serving note that a later reader can use, and ask the Al-Waha questions this morning still leaves open.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to use zone and residency, the registered-hash rule, the price-cap habit from Week 3 Day 2, the session token cap from Week 4 Day 1, and the incident board from Day 02, including Day 02's split between a CPU graph and the incident record. You should know that Al-Waha deploys on a private cloud with a small GPU quota, that the external model is for content the cluster has classed as public, that hours questions stay on retrieval, and that Day 02 left a board for latency, errors, and tool failures. You should know that Week 1 named a forecast problem, and that Week 3 Day 4 announced an eye-screening campaign that starts the next month and treats last year's demand as a poor copy.

Today's background already says the surge is on the forecast. You leave with the registered adapters on one process, chat inside its latency while the batch runs, and a capacity table at today's external price. A batch sent to the external model because it is faster today, or a plan still priced at yesterday's rate, is unfinished. The background already says that chat must hold latency while the batch runs.

This chapter leaves the lab steps in the `Student_Copy`. Commands, paste blocks, check strings, file replacements, and the sentences the day's pages must contain stay there as well. Al-Waha prices, hashes, tokens-per-second figures, backlog counts, peak times, and cold-start lengths stay in the day's files. The lab is where you read them, measure them, and write them.

## 5. Mental model

A serving surge is a contest for a scarce pool, under four clocks, under a residency rule, and under a price that can change overnight.

The first clock is **chat latency**. A person is waiting now. The second clock is the **campaign window**. The backlog must finish inside the forecast's window. The third clock is the **cold-start wait**. A new process is capacity only after it is ready. The fourth clock is the **finance-rate date**. External cells use the rate in force today.

The **quota** is the shared pool of accelerators the client will actually let you use. Chat and the campaign batch are two loads on that one pool. If the batch may take every slot, chat waits. A **chat reserve** is an allocation the batch may leave for the live desk. An idle reserve may be borrowed. A chat turn that arrives takes the reserve back. The hold of chat latency is the invariant.

**Batching** groups independent backlog items so the serving process can do more useful work per unit of time. An unbatched campaign sends one letter, waits, and sends the next. **Continuous batching** admits new work as finished work leaves, one model step at a time. The **key-value cache**, or KV cache, is the device memory that holds the attention state of every token already processed for each live request. That memory often caps how many requests the process can hold at once.

A **cold start** is the wait before a new process can serve: place the accelerator, start the runtime, load the base weights, attach the registered adapters, warm the first kernels, and pass a readiness probe. **Reactive scaling** starts that wait when the peak has already begun. **Pre-scale** starts the new process early enough that the cold start finishes before the peak. The forecast says when to start. The serving sheet says how long the wait is.

A **token budget** is the ceiling on tokens a session, a batch, or a priced path may spend. A cached public answer spends none. A new public row still calls. A vendor prompt-cache hit still calls the model and still occupies the pool.

**Today's price** is the external rate on the current finance release. **Yesterday's price** is the rate the previous sheet used. A capacity plan that still multiplies tokens by yesterday's rate is unfinished, even if every other cell is filled.

**Prefill** reads the prompt and produces the first token. **Decode** produces the remaining tokens one step at a time. Chat feels both. A long letter prefill on a shared process can stall the decode steps a person is waiting to see.

**Goodput** is the request rate that still meets the latency objectives. Throughput that breaks chat latency is a busy pool and a failed surge.

Sensitive batch work stays local. A referral letter that carries patient information is processed on the registered adapters in the private zone. Speed on the external model leaves the classification rule unchanged. A temporary external copy until the backlog is gone is still a residency incident.

```
forecast names the peak and the campaign
    -> split the mixed file before any call
    -> start one cold start before the peak
    -> load only registered adapters on the local process
    -> reserve a slice of the GPU pool for chat
    -> batch the campaign letters on the local adapters
    -> keep patient rows, including chat PHI, off the external model
    -> serve a cached public answer with no model call
    -> price the table at today's external rate
    -> Day 02 board, split by load: chat latency holds while the batch runs
```

## 6. Decision rules and heuristics

Use these rules when the client says the desk is crawling, the external model is faster, or yesterday's quote still looks acceptable.

**Open the forecast before you touch the server.** The surge file names the campaign, the window, and the peak.

**Treat chat and the batch as two loads on one pool.** Chat keeps a reserve. The batch uses what remains.

**Hold chat latency while the batch runs.** The Day 02 board is the witness. Split that board by load before declaring the reserve sufficient. Combined latency can look acceptable while the desk has already left its budget. If chat latency leaves its budget as soon as the batch starts, the reserve is missing or too small, or cached public traffic is still hitting the pool.

**If chat is idle, the batch may borrow unused reserve.** When a chat turn arrives, the reserve returns. A batch that keeps the slice after chat arrives has consumed the reserve.

**Batch a known backlog.** Group independent items and measure the batched path against the window. A more fluent model leaves the idle gaps in place. Test unbatched hours and batched hours on the remaining share after the chat reserve. The serving sheet and the backlog file are where those hours are read.

**Measure cold start from serving evidence before choosing a start time.** A guessed wait produces a process that is still loading when the desk opens, or a process that has held scarce quota since dawn.

**Start before the peak, by one cold start.** Read the wait from the serving sheet. A start at the peak misses the first minutes. Keep a reactive backstop for a wrong forecast. Keep that backstop distinct from the plan for the named peak.

**Load only registered adapters.** An unregistered candidate stays unloaded. A lookalike shell name is a label. Loading the base and leaving the registered adapters unattached leaves the process unready.

**Split mixed files before any call.** Public rows follow the classification rule. Patient rows stay local. Chat rows that carry patient information stay local as well.

**Keep the sensitive batch off the external model, including when that model is faster today.** Speed is a performance fact. Classification is a residency fact. Week 3 Day 2's ruling still holds. A temporary external copy until the backlog is gone is still a residency incident.

**Spend no model call on a cached public answer.** Yesterday's cache was clinic hours. Today's cache is a stored public answer. A new public row still calls. Treat a vendor prompt-cache hit as a model call. The model still ran. The reserve was still spent.

**Price at today's rate.** Replace yesterday's external rate. Recompute every external cell after a rate change. Completeness of other cells leaves a stale rate unrepaired. Refuse "done" when the arithmetic used a stale price.

**Keep the token budget visible.** A session cap, a batch token count, and a cached-hit path are three ways the budget is spent or saved. Local hours and external tokens are separate meters.

## 7. Technical foundations

### Shared GPU quota

A graphics processing unit, in this serving sense, is an accelerator that holds model weights and runs a language-model forward pass. The client's quota is the number of those accelerators, or the share of a pool, that the assistant may occupy. Week 3 Day 2 used a GPU quota as a count for adapter fitting. Serving uses a quota as a live pool. A fit that stayed inside the training quota can still starve chat if serving has no split.

Quota is an admission and isolation fact. Kubernetes documents resource quota as a hard aggregate limit per namespace. Extended resources such as `nvidia.com/gpu` are withheld from overcommit. A pod that would push the namespace over the GPU quota is rejected. That public analogue is the shape of a small private pool: the control plane will leave the GPU count unchanged when the desk is crawling. An autoscaler leaves the ceiling unchanged. On a private cloud with a small pool, the design question is allocation: how much is reserved for interactive turns, how much is available to the batch, and what happens when both arrive together.

NVIDIA Multi-Instance GPU, documented in the MIG user guide, is a second public analogue. A supported GPU can be partitioned into isolated instances with dedicated compute and memory paths, so one tenant's thrash stays off another tenant's bandwidth. CUDA streams and Multi-Process Service share a device with weaker isolation. A chat reserve that is only a polite request, on a device the batch can still saturate, is a hope. A reserve has to be enforceable.

Google's site-reliability chapter on handling overload treats capacity measured as queries per second as a poor metric, because interactive and batch requests consume wildly different resources. Capacity is modeled in the resources actually reserved. Day 02 already taught that a CPU graph fails to name an AI incident. Day 03 adds that GPU occupancy, KV-cache memory, and queue wait are the serving resources. A host CPU graph can look busy and still fail to say that chat was starved. It can look ordinary while the accelerator memory that holds conversation state is exhausted.

SRE also treats per-customer quota as a negotiated ceiling. When a customer is out of quota, rejection is cheaper than doing the work, and client-side throttling stops the retry storm. On this morning the customers of the pool are the live desk and the campaign batch. If the batch has no cap, it is the unbounded customer.

Interactive turns are latency-sensitive. A person is waiting. Batch items are throughput-sensitive. A letter can wait minutes if the campaign still finishes inside the window. First-come, first-served donates the pool to whichever load arrived in a burst. Campaign letters arrive in a burst. Chat then queues behind them.

### Chat reserve

A reserve is a criticality decision. Google SRE classifies requests. `CRITICAL` and `CRITICAL_PLUS` are user-visible. Services provision enough capacity for expected critical traffic. Batch defaults to `SHEDDABLE_PLUS`: partial unavailability is expected, and the work can retry minutes or hours later. Criticality is orthogonal to raw speed. A chat turn can be latency-sensitive and still lose a first-come queue to a burst of letters.

A reserve is capacity the batch scheduler leaves for the live desk. Three shapes are available, and each has a failure mode.

A **separate replica or slice** gives chat capacity the batch is unable to schedule onto. Isolation is strong. The cost is quota. On a tiny pool this may be the only honest reserve.

A **hard concurrency cap on the batch** lets the batch run up to a stated occupancy. Chat keeps the remainder. Isolation is weaker if a single long generation still holds the device.

**Priority admission** admits a chat turn ahead of a waiting letter. Letters wait. Chat holds. Starvation of the batch is possible if chat never pauses, which is why the campaign window is re-tested on the remaining share.

The invariant stays: while the batch runs, chat stays inside its latency budget. The reserve slows the batch. That cost is accepted when the live desk is the service the patient is waiting on, and when the campaign window can still be met on the remaining share. If the remaining share cannot meet the window, the honest residuals are a longer window, a larger quota, a more efficient batch, or a reduced campaign scope. Hardware is a later conversation.

Work conservation belongs here. Google's load-shedding notes treat unused quota as capacity another client may use while the system can tolerate it. An idle chat reserve that sits dark while letters queue is waste. A chat reserve that the batch may keep after a chat turn arrives has stopped being a reserve. The invariant is the hold of chat latency. Idle silicon is a secondary concern.

Queueing supplies the reason a reserve exists even when average utilization looks acceptable. Little's Law says the average number of items in a system equals arrival rate times time in system. As utilization approaches the knee, wait grows faster than load. Interactive paths are sized away from that knee. A campaign burst that drives the shared pool onto the knee donates chat's latency budget to the letters.

Dean and Barroso, "The Tail at Scale," add the live-path lesson. Shared resources, background work, and queueing create latency tails. A person waiting on chat experiences the tail. A reserve and a bounded queue are how the live path survives a burst. Hedged retries spend the same scarce GPU twice, which is a poor first repair on a small private pool.

DistServe and Sarathi-Serve are the LLM-specific form of the same contest. Prefill of a long prompt is compute-heavy. Decode of chat tokens is latency-sensitive. Colocating a long batch prefill with live decode stalls the tokens a person is waiting to see. DistServe separates the phases onto different GPUs to protect time-to-first-token and time-per-output-token. Sarathi-Serve chunks long prefills so ongoing decodes keep moving. A small private pool may be too small for phase disaggregation. The interference still holds: a long letter prefill on the shared process is a chat-latency event. The course-scale reserve is the protection available on that pool.

Day 02's board is how you know the reserve worked. Split the board by load. Combined GPU busy-ness hides a starved desk behind a busy batch. The Al-Waha background already states the rule: chat must hold latency while the batch runs. The SRE Workbook's load chapter says user-facing services reserve spare capacity, and that an autoscaler needs time when new instances are slow to serve. That pair is today's reserve and pre-scale.

### Batching

Language-model serving spends a large share of time moving weights and waiting on memory. A single short request leaves much of that capacity unused. The arithmetic units wait while the process loads weights for one short letter, generates a short reply, and then sits idle until the next letter arrives. Batching is the family of serving acts that fill those gaps. Three acts share the family name. They are different designs.

**Static or client batching** is the caller grouping independent items and sending them together. A campaign file of referral letters is this shape. The professional test remains the window: unbatched rate and batched rate on the remaining share after the chat reserve.

**Dynamic batching** is the server waiting a short time, or until a preferred size, and combining arrived requests. NVIDIA Triton's dynamic batcher documents this trade. Larger batches raise throughput. Delay raises latency. Preferred batch sizes exist for models whose engines are tuned to specific shapes. Chat that waits for a large batch misses its latency budget. A campaign that never waits leaves the device idle between short letters.

**Continuous batching** is iteration-level scheduling. Yu and colleagues, in Orca at OSDI 2022, showed that request-level batching is a poor fit for autoregressive generation. A static batch waits for the longest member. Finished requests wait to return. New requests wait for the whole batch to end. Iteration-level scheduling runs one model step, returns finished work, and admits new work. That is continuous batching. A campaign of letters of uneven length benefits from this shape, because a short letter can leave while a long letter continues. Chat still wants a small, quickly admitted batch. The live path and the campaign path can share a continuous batcher and still need different admission rules.

Kwon and colleagues, in the vLLM / PagedAttention paper at SOSP 2023, showed that the practical limit on batch size is often KV-cache memory. During prefill and decode, the model stores key and value tensors for every token already seen, for every live request. That store is the KV cache. It grows with prompt length, with generation length, and with the number of concurrent requests. Fragmented cache memory shrinks the batch the device could otherwise hold. A pool that looks free on a host CPU graph can still refuse a new chat turn because the KV cache is full. Grouping raises useful work per unit time. Cache memory can cap the fill. The live path still needs a small, quickly admitted batch. The campaign path can fill the process up to that cap.

Clipper, from Crankshaw and colleagues at NSDI 2017, is the earlier public statement of the same trade. Batching improves GPU throughput and increases latency, because the batch returns together. An explicit latency SLO chooses how far to push the batch. Day 03's two clocks are that split: chat has a latency SLO; the campaign has a completion window.

OpenAI's Batch API is a public example of a throughput path that accepts delay. Jobs that do not need an immediate response can wait inside a completion window. A vendor batch API remains closed to patient letters. Classification decides the path.

Generation length belongs here. A long output holds the accelerator across many decode steps. A reserve that counts requests and ignores tokens can still miss chat latency. Hugging Face TGI's streaming notes record that streaming lowers perceived wait. The GPU stays occupied until generation ends. TGI and vLLM both cap concurrency: the process refuses work it is unable to hold. That cap is admission control, the live-path cousin of a reserve.

S-LoRA, from Sheng and colleagues at MLSys 2024, shows that several LoRA adapters can share one loaded base. Three full bases would spend the pool three times. One base plus registered adapters spends it once. That is why registered adapters on one process is a quota decision. An unregistered candidate still stays unloaded.

The professional test is the window. Measure unbatched hours and batched hours on the remaining share. If one path misses and the other meets the window, batching is the serving change that matters. If both miss, the capacity table must say so. Tokens per second is the usual throughput unit on a serving sheet. The lecture leaves Al-Waha's figure in the file.

Batching leaves residency unchanged. Grouping patient letters for the local adapters is allowed. Grouping them for the external model is a residency failure at higher speed.

### Cold start

A process that is still unloaded is unable to serve. Cold start is a stack of waits. Public GPU-serving notes break the stack into phases: place the accelerator, start the container, initialize the engine, move weights into device memory, attach adapters, warm the first kernels, then pass readiness. Cloud Run's GPU pages state that a GPU instance can start quickly while model load remains the long pole. Those vendor timings stay on the vendor pages. Al-Waha's wait is read from serving evidence.

Kubernetes distinguishes three probes. A **startup** probe holds liveness and readiness off until initialization finishes, so a slow starter stays alive through initialization. A **readiness** probe withholds traffic until the process can serve. A **liveness** probe restarts a process that is running and stuck. For a model server, a process that answers a trivial HTTP ping can still be unable to generate. Readiness has to mean that registered weights and adapters are loaded, and that the process can take a request. Week 2 Day 4 already required the health probe to report the registered identity. Day 03 connects that probe to cold start: until readiness succeeds, the new process is unused capacity.

A too-short startup budget produces a false failure. The orchestrator kills a process that was still loading, and the surge never receives the replica. A guessed "start a little early" produces the opposite miss. The process is still loading when the desk opens, or it has held scarce quota since dawn. The serving sheet is the measurement. The forecast is the clock.

Adapter attach is part of this process's cold start. Loading the base and leaving the registered adapters unattached leaves the process unready. Loading an unregistered candidate because the surge is urgent makes the probe and the register disagree.

A warm spare has already paid the cold start and costs quota while it waits. On a small private pool, a permanent spare may be unaffordable. Pre-scale from a forecast pays the cold start before the peak, then releases the extra process after the surge. A wrong forecast is why a reactive backstop remains. The named peak uses the forecast.

The length of the cold start is a measured property of this process on this pool. Read it from the serving evidence. The lecture leaves Al-Waha's cold-start length in the files.

### Why reactive scaling misses the first minutes

This is a general operations idea. It applies to any process whose ready time is longer than the user's patience.

Autoscaling lag is a documented control-loop delay, even before model load. Kubernetes Horizontal Pod Autoscaler is a periodic loop. The controller syncs on an interval. Metrics themselves arrive late. GKE's troubleshooting page states that a delay between a metric crossing a threshold and a scale action is normal. Scale-down is deliberately slower than scale-up. Those public defaults stay on the public pages. The shape is sample, decide, schedule, pull, start, load, ready. Each step is lag.

A reactive scaler watches CPU, queue depth, or latency. When the signal crosses a threshold, it starts a new replica. Detection, scheduling, and cold start all take time. During that sum, the old capacity is already serving the load that crossed the threshold. If that old capacity is unable to hold the latency budget, the budget is missed before the new replica is ready.

The first minutes are missed for three independent reasons. The threshold is crossed only after harm has begun. The new replica is unready at the moment it is requested. The surge's steepest slope is often at the beginning, when a campaign opens or a clinic day starts.

KEDA is the public form of queue-depth scaling. It polls a queue and asks the HPA to add replicas. Queue depth is a better surge signal than CPU. The scale is still reactive. It fires after letters are already waiting. On this morning the named peak is known. Waiting for the queue to prove the surge is how the first window is missed.

AWS documents three scale methods. **Scheduled** scaling changes capacity at a known time. **Predictive** scaling uses history to raise capacity before a recurring pattern, and names applications that take a long time to initialize. **Dynamic** scaling reacts to a metric. AWS recommends combining proactive and reactive methods. Those public names map onto Al-Waha's words: forecast, cold start, pre-scale, and reactive backstop.

A forecast changes the order. The operator starts the replica one cold start before the named peak. Reactive scaling can still run later as a backstop for a wrong forecast. When the cold start is material, the forecast is the plan for the named peak.

Lag also includes a quota interaction. If the pool is already full, a reactive scaler can request a replica the quota will reject. Autoscaling leaves a hard GPU quota unchanged. Day 04 will take up rent or buy against a date. Day 03 records that an autoscaler is unable to mint a GPU the quota withholds.

CPU is a poor sole trigger. Day 02 already showed that a CPU graph fails to name the incident. CPU can rise because the batch is doing useful work, while chat latency is the user-visible harm. Scale and reserve decisions follow chat latency, queue, and the forecast. Apply the idea after you have read Al-Waha's forecast and serving sheet. This chapter leaves the peak time and cold-start length unprinted.

### Today's price and yesterday's price

External model price is a rate per token, often quoted per thousand tokens. Finance can change that rate. A capacity plan multiplies expected tokens by the rate, then records local serving cost on a separate meter. If the rate is yesterday's rate, the total is a historical figure.

Treat the finance release as an in-force document. Frameworks already say an in-force document beats a wish. Today's price file is the rate in force. Yesterday's key is superseded. A colleague who marks the plan done because the arithmetic closed on the old rate has treated a superseded figure as current. Claim, request, fact applies. "Finance already priced that path yesterday" is a claim about a rate that may no longer be in force.

Price the plan at the rate on the current release. Yesterday's key may still sit in an old shell or spreadsheet. Today's file replaces it. A plan that still reads the old key is rejected even if the rest of the design is sound.

The price change punishes two designs at once. The first is the draft that still reads the old key. The second is the routing temptation: send more volume to the external model because it looked faster, then discover that today's rate changed the cost of that temptation. Public leaflets allowed on the external model must be priced at today's rate. Patient letters stay off that model at every rate.

Every external cell names four audit fields: the rate, the rate's date or release, the token assumption, and the classification that allowed the path. Finance recomputes from those four. A cell that says "external, cheap" leaves finance unable to recompute.

A price cap from Week 3 Day 2 returns in a new form. Then the cap constrained a fit. Now the cap, or the current rate, constrains the allowed public path during a surge. A path can clear yesterday's arithmetic and fail today's. The lab will ask what the price change punished. The method is to read today's finance file, find yesterday's key, recompute the allowed public path, and keep patient letters off the external model at every rate. This chapter leaves the rates unprinted, and it leaves the lab's two knowledge sentences unwritten.

Local work is a real cost on a different meter. If the table prices only the external path and hides local hours, operations lose sight of the reserve's cost. If the table prices local tokens at the external rate, finance sees a fiction. Week 3 Day 2 already named that fiction.

FinOps Foundation token-economics notes state the mechanics without needing vendor prices in this lecture. Every call bills input and output. Output often costs more per token than input. Multi-turn sessions resend history, so input grows. Prefix caching discounts reused input and still runs the model. Rates change often, so a forecast confirms current provider pricing. That sentence is the professional form of pricing at today's rate.

Cost and residency are separate gates. A path can be cheap and still forbidden. A path can be allowed and still unaffordable. The capacity table records both.

### Token budget

A token is the unit the model reads and writes. Serving cost, context limits, session caps, and GPU occupancy are all token facts. Week 4 Day 1 used a session token cap against unbounded consumption. Day 03 uses the same unit as a capacity fact.

Input and output are different meters. Prefill cost grows with prompt length. Decode cost grows with output length. A campaign of long referral letters is a different load from a campaign of short intent labels, even at the same letter count. Multi-turn chat resends history, so a long session spends more input tokens on later turns. The lecture leaves Al-Waha counts in the files. The serving sheet and the backlog file are where volume becomes hours.

Three budgets sit on this morning's design. The live session budget keeps one conversation from consuming the desk. The campaign budget is the token volume of the backlog, which becomes hours when divided by throughput. The public-cache budget is the volume that never reaches a model because a stored answer was still valid.

A cached public hit spends zero model tokens and occupies no GPU. A new public question still spends tokens, on the local process or on the external model if classification allows it. A patient letter spends local tokens only. A long generation holds the accelerator, so a reserve that ignores generation length can still miss the chat budget. The serving note records the budget the design assumed.

OWASP LLM10:2025 Unbounded Consumption is the security name for the same budget. Variable-length floods, denial of wallet, context overflow, and resource-intensive queries all spend tokens and GPU. Day 01's session cap is the live-desk control. Day 03 adds the campaign token volume and the cache-hit path. A capacity table that talks about cost as a monthly feeling leaves finance unable to recompute.

FinOps Foundation unit-economics guidance treats cost per token as the starting AI unit, then asks teams to move toward cost per assist or cost per case. For this morning the useful units are tokens per chat turn, tokens per letter, tokens avoided by a cache hit, and hours of pool time. Finance can recompute an external cell only if tokens, rate, and path are visible. Local serving cost stays on its own meter. Mixing the two meters produces a page finance is unable to audit.

### Registered adapters on one process

An adapter is a small added set of weights on an approved base model. Week 3 Day 2 served one registered adapter. A later serving design may place several approved adapters on one process, so extraction, intent, and local reply share the loaded base. That sharing is a quota decision: one loaded base, several tasks, one pool.

The register decides what may load. An approved row may load. An unregistered candidate stays off the process. The hash on the row is the identity the process uses. The lecture prints no hash. The health probe from Week 2 Day 4 still reports the registered identity. A lookalike name in a shell is a label. The external model stays off that local process. Loading the base without attaching the registered adapters leaves cold start unfinished.

### Public cache and the Day 02 hours cache

Four caches now sit in the engagement. Practitioners mix them.

**Day 02's hours cache** stores an answer derived from a circular. Invalidation is document-driven. A stale hit is a drift incident even when latency looks excellent. The hours cache drops when the hours circular changes.

**Day 03's public-answer cache** stores a public answer under a stored identity. A hit spends no model call and occupies no GPU. A new public identity still calls. This is an application response cache. Today's course object is a stored public answer keyed by identity.

**Vendor prompt cache** is prefix caching, documented by OpenAI and by Anthropic. The provider reuses processed prompt state. The model still runs. Output is generated fresh. Cost and input latency can fall. The call still happens. A prompt-cache hit still occupies the pool. "Cached" in vendor marketing often means prompt cache. Today's course rule is a stored public answer that spends no model call. If the implementation still calls the model, the reserve is still being spent.

**Semantic cache** returns a stored answer on a near-match of meaning. It can help public leaflets. A near-match can also cross from a public question to a patient-specific question, or return a stored answer that has gone stale. Semantic caching is a later design with a wrong-answer risk. The lab's rule remains: a cached public identity spends no call; a new public row still calls.

Invalidation still matters, and the two course caches stay distinct. A public leaflet answer is valid while the stored identity and the justifying public document remain valid. Day 02's hours rule still applies to hours. The public-answer cache is a different file and a different event from the hours cache.

A cache hit returns capacity. Public questions that would have queued on the GPU leave the queue. That capacity returns to chat and to the remaining batch share. A design that keeps calling the model for answers already stored makes the reserve smaller than the table claims.

PHI stays out of the public cache. A reply that contains a patient identifier is a patient reply. Caching it creates a store Week 4 Day 1 would have to name on a deletion map. The public cache holds public answers only. Both course caches leave patient letters on the private pool. An hours answer still follows the document in force.

### What the capacity table is for

A capacity table lets finance, operations, and the access lead see whether the campaign can finish, whether chat holds, and what today's price does to the allowed external path. It records throughput, price, chat latency, and hours. It names the loads, the reserve, the batching choice, the pre-scale, and the residency split. Finance recomputes the external cells from rate, date, tokens, and classification. Operations sees the reserve. The board split shows whether chat held. Refused options sit beside chosen ones.

### Two promises on one pool

Google SRE separates an SLI, a measured quantity, from an SLO, the target. Chat latency is one SLI. Campaign completion inside the window is another. A single "the GPU is busy" sentence measures neither.

DistServe defines goodput as the request rate that still meets the latency objectives. A batching change that raises tokens per second and pushes chat out of budget has raised throughput and lost the live SLO. Day 03's table needs both: campaign throughput, and chat latency while the batch runs. Day 02's board, split by load, is how those two promises stay visible.

## 8. Worked example on the parallel case

Harborlight's campaign morning is worked here in full. Every figure in this section is invented for Harborlight Clinics. The figures teach the arithmetic shape. They belong to the parallel case. Al-Waha's forecast, prices, counts, peak times, and cold-start length stay in Al-Waha's files.

Harborlight's forecast named a screening campaign, a completion window of eleven hours from the opening of the campaign desk, and a peak at that opening. Last year's screening month was a baseline. The campaign notice had already said demand would leave last year behind. The engineer opened the forecast first.

The first design let the letter batch use Harborlight's whole private pool of three accelerators. Chat latency left its invented four-second budget within the opening interval. The Day 02 board, split by load, showed chat at eleven seconds while the batch path stayed inside a longer letter budget. Combined accelerator busy-ness was high. CPU was high and uninformative. Both loads were busy. The graph failed to say that chat had been starved. The engineer treated the latency move as the fact.

The engineer reserved one accelerator for chat, capped batch concurrency on the remaining two, and admitted chat turns ahead of letters. When the live desk was idle, the batch borrowed the reserved accelerator. When a chat turn arrived, that accelerator returned to chat. Chat latency returned to 2.8 seconds, inside the invented four-second budget, while the batch continued. The batch slowed. The campaign window was then tested on the remaining share.

Harborlight's BI lead had counted 2,140 referral letters in the invented backlog. Letters had been sent one at a time. Unbatched throughput on the remaining share needed 13.4 hours. The invented window was eleven hours. The unbatched path missed. The engineer grouped letters on the local extraction and intent adapters and let the process run a continuous batch, returning finished letters and admitting new ones. Batched throughput needed 7.6 hours and met the window. Public cached answers left the accelerator queue. Harborlight's invented count of 640 stored public answers spent no model call, which returned a little capacity to chat.

A colleague had configured a reactive start: when chat latency crossed the budget, launch another process. Harborlight's serving sheet recorded a cold start of nineteen minutes. The peak began. Latency crossed the budget. The new process was still loading. The first minutes were missed. The engineer started the extra process nineteen minutes before the forecast peak. The reactive rule remained as a backstop for surprises. The named peak used the forecast. A later reactive request for a fourth accelerator would have been refused by Harborlight's invented quota of three. The plan recorded that refusal as a quota fact.

The campaign file mixed public preparation questions with referral letters that carried patient identifiers. A colleague proposed sending the whole file to the external model because that model was faster that morning, and proposed keeping that copy only until the backlog was gone. The engineer split the file before any call. Patient rows stayed on the local adapters. Chat turns that named a referral stayed local as well. Public rows could use the allowed public path, priced at today's rate, or the local path if the pool had room after the chat reserve. The temporary external copy was refused as a residency incident.

The capacity draft still multiplied external tokens by yesterday's invented Harborlight rate of 2.40 currency units per thousand tokens. Finance had issued a new invented rate of 3.15 that morning. The allowed public path carried 180,000 tokens after cache hits were subtracted. Yesterday's arithmetic produced one total. Today's arithmetic produced another. The engineer replaced the rate, recomputed the public path, and marked the old draft unfinished. The price change punished the draft that had assumed yesterday's number, and it punished any proposal that would have moved extra volume onto the external model.

The local process loaded Harborlight's approved adapters on the approved local base. An unregistered candidate stayed unloaded. The external model stayed off that process.

The table recorded throughput for the batched local path, today's external rate for the allowed public path, chat latency with the reserve in place, and the hours required to finish the campaign on the remaining share. The serving note stated the reserve, the work-conservation rule, the batching choice, the pre-scale, the residency split, the registered load, and the refused options: whole-pool batch, unbatched letters, reactive start at the peak, external processing of patient letters, a temporary external copy until the backlog cleared, and a plan at yesterday's rate.

## 9. Judgment under client constraints

Surge mornings produce a particular pressure: the backlog is visible, the desk is audible, and a faster model is already on contract.

**The audible desk.** Chat complaints arrive from people waiting now. A campaign letter can wait longer than a chat turn, and it stays inside the campaign window. The reserve honors both clocks. The capacity table writes that trade down. A reserve that exists only as a sentence, with no board split to witness it, leaves the audible desk unprotected.

**The faster model.** Speed is a real property. Classification is a separate property. Split a mixed file before anyone argues about speed. Patient letters stay on the private pool even when the external model would finish them sooner. Chat rows that carry patient information stay on that same local path. Public text may use the contracted model when the rules allow it, priced at today's rate. Speed leaves classification unchanged.

**The stale quote.** Finance will ask what the surge costs. A page that answers with yesterday's rate can approve a path the group can no longer afford. Today's rate is the rate in force. Yesterday's key is superseded. A complete table at the old rate is unfinished. Reject the stale price even if the rest of the design is ready.

**The small quota.** Fit the quota that exists. An autoscaler is unable to mint quota. A request for more hardware can be an honest residual risk, named after the current quota has been used honestly. The reserve, the batch, and the pre-scale are work the current quota can already support. Day 04 will take hardware against a date.

**The forecast that might be wrong.** Pre-scale from the forecast. Keep a reactive backstop. Watch the Day 02 board, split by load. If the campaign arrives early, the backstop and the reserve still protect chat. A wrong forecast is a reason to keep the backstop. The named peak still uses the pre-scale.

**Clinical safety.** A screening campaign increases access traffic. Urgency stays with a clinician. Emergency wording goes to a human. The serving design invents no care protocol. Clinical urgency stays with the clinician.

**Privacy of the batch.** Letters, traces, caches, and copies stay in the zone allowed to hold them. A surge adds copies beyond the prompt: the batch input file, retry payloads, dead-letter dumps, evaluation samples pulled to inspect a failed extraction, and a cache that stored a reply derived from a letter. A public-answer cache that ingested a patient row is a residency incident even if the live route was correct. A temporary external copy of patient letters, kept only until the backlog is gone, is a residency incident.

Public background, clearly separated from the case and never as legal advice, points the same way. HHS HIPAA cloud guidance treats a cloud provider that creates, receives, maintains, or transmits electronic protected health information as a business associate. Encryption without the key leaves that status in place. Saudi PDPL, in the official SDAIA text, treats health data as sensitive personal data. The Implementing Regulation's Article 26 requires measures for health-data processing, minimum necessary use, and processor contracts. NDMO and SDAIA classification follow impact. A mixed dataset takes the highest applicable protection. SDAIA's Generative AI Guidelines for Government limit generative tools to data classified as public. Al-Waha's rule remains the course rule. A faster model, a signed vendor contract, or a lower price leaves a referral letter classified as it was.

**Authority.** Finance owns the rate. The access lead owns the campaign window. The security office owns the classification. Sending the letters outside is a poor way to settle a disagreement among those seats.

**Handover.** The morning is unfinished if only the author can restore the reserve after a restart.

## 10. How this appears in Al-Waha, as questions

Al-Waha is the running engagement. This section uses only facts already released by this morning, and it asks. It leaves the answers to the lab.

Week 4 Day 2 left a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes. Week 3 Day 2 left a registered adapter inside the GPU quota and the price cap, kept patient data off the external model, and closed the cloud fine-tune. Week 3 Day 4 announced an eye-screening campaign that starts the next month and said ophthalmology demand after the announcement leaves last year's month behind. Week 1 named `p-forecast` as a forecast problem. This morning the surge is on the forecast. The background already says you leave with the registered adapters on one process, chat inside its latency while the batch runs, and a capacity table at today's external price. It already says that a batch sent to the external model because it is faster today, or a plan still priced at yesterday's rate, is unfinished. It already says that chat must hold latency while the batch runs.

Take these questions into the lab. What does today's forecast name, once you read the file beside last year's month? Which campaign is the backlog, and what window must the capacity page meet? Which approved adapters share one local process, and which identities stay unloaded? Which mixed-load rows carry patient information, and where must those rows run? What happens to chat latency if the batch takes the whole pool? What reserve does chat need while the batch runs? Which board split shows whether chat held while the batch ran? Which serving path, batched or unbatched, meets the window? How long is the cold start, and when must a new process start so that wait finishes before the peak? Which public answers are already cached? If a public answer is already stored, does that question still occupy the pool? Which finance file holds today's external rate, and which key is now yesterday? Which rate is in force after finance issued a new file? What will finance need to hear about today and yesterday? What will the BI lead need to hear about the campaign and the backlog? Why does reactive scaling miss the first minutes, and how does that idea apply after you have read the forecast and the serving sheet? What did the price change punish?

Read prices, hashes, tokens-per-second figures, backlog counts, peak times, and cold-start lengths from the files when the lab asks you to use them. Write Al-Waha's capacity table and serving note in the lab. This chapter leaves those pages unwritten.

## 11. Failure modes of weak FDE work

These failures are generic. They leave Al-Waha's hidden trap unnamed.

**Serving without the forecast.** The engineer tunes the process from yesterday's quiet traffic. The campaign arrives as a surprise.

**One pool, no reserve.** Chat and the batch share a queue with no priority and no cap. The burst of letters wins.

**Board left unsplit by load.** Combined latency looks acceptable. Chat left its budget.

**Idle reserve kept by the batch.** Chat was idle, so the batch borrowed the slice. A chat turn arrived. The batch kept the slice.

**Unbatched backlog on a throughput window.** Letters go one at a time. The pool idles between short requests. The window is missed.

**KV cache exhausted while CPU looks ordinary.** The pool is unable to admit the chat turn. The host graph looks calm.

**Reactive start at the peak.** The scaler waits for latency to break, then begins a cold start. The first minutes are missed.

**Guessing the cold start.** The engineer starts a little early with no measured wait. The process is still loading when the desk opens, or it has held scarce quota since dawn.

**Quota ignored by the scaler.** A new replica was requested. Admission refused it. The plan assumed the replica existed.

**Sending the mixed file outside.** Public questions and patient letters travel together to the external model.

**Choosing the external path for speed.** The letters stay identifiable. The path is faster. A temporary copy until the backlog is gone is the same residency failure.

**PHI in the public cache.** A patient reply was stored as if it were a leaflet. The store is a residency incident.

**Loading an unregistered candidate.** A promising adapter is attached because the surge is urgent. The probe and the register disagree.

**Spending model calls on cached public answers.** Every public question hits the pool. The reserve is consumed by work a cache could have answered.

**Prompt cache treated as a free answer.** The vendor reused a prefix. The model still ran. The reserve was still spent.

**Confusing the two course caches.** Yesterday's hours cache is treated as today's public-answer cache, or the public cache is expected to drop on the hours circular.

**Pricing at yesterday's rate.** The table is complete and wrong. Finance rejects it, or worse, accepts it.

**Calling the plan done because the local path is designed.** The external cells still use the old rate.

**Ignoring tokens.** Cost is discussed as a monthly feeling. Generation length is left out of the latency conversation.

**Writing a capacity page as a hardware wish.** The page asks for more accelerators and omits the reserve, the batch, the pre-scale, and the residency split.

**Leaving the author as the scaler.** The close of the surge plan is a request to call the person who knows the pool.

## 12. Field checklist

Use this list on a client morning. It is a habit list for the ideas of the day.

1. Open the forecast before you change the server.
2. Name the two loads: the live desk, and the backlog.
3. Write the quota split. Chat keeps a reserve. An idle reserve may be borrowed and must return when chat arrives.
4. Split the Day 02 board by load. Confirm that chat latency holds while the batch runs.
5. Split mixed files before any call. Patient rows, including chat rows that carry patient information, stay local.
6. Batch the known backlog, and test the batched path against the window on the remaining share.
7. Measure the cold-start wait from serving evidence.
8. Start the extra process one cold start before the named peak.
9. Keep a reactive backstop, and keep it distinct from the plan.
10. Load only registered adapters on the local process.
11. Keep sensitive batch work off the external model, including when that model is faster. Treat a temporary external copy as a residency incident.
12. Serve cached public answers with no model call. Call the model for a new public row. Treat a vendor prompt-cache hit as a model call.
13. Price every external cell at today's rate. Reject yesterday's rate.
14. Keep the token budget visible for sessions, the batch, and cache hits.
15. Write the capacity table and the serving note, including the refused options.
16. Keep emergency wording on the human path. Leave urgency with a clinician.
17. Leave operations with the table, the note, the reserve, and a named owner.

## 13. Artifact standard

This day produces a capacity table, a serving note, and two interview notes. Some teams write the table and the note as one capacity page. Friday's operations plan is the later form. Today's bar is the surge form of the same habit. This section teaches that bar. It leaves Al-Waha's pages for the lab.

### Capacity table

**Must contain.** The loads. The quota and the chat reserve. The batching choice. Throughput sourced from the serving sheet. Chat latency against its budget while the batch runs. The campaign window and the hours required. Today's external price, labeled as today's, with the rate's date or release. Token assumptions. The residency split. Every figure marked as said, counted, or measured, with a source.

**Must not claim.** Yesterday's rate as the plan. A table that omits the backlog or the price. Chat latency hidden behind a host-utilization sentence. A tokens-per-second boast with no chat-latency cell. An external total with no rate date. A reserve that exists only as a sentence. A throughput, a count, or a peak that the files do not hold.

**Traceability.** Finance can recompute the external cells from rate, date, tokens, and classification. Operations can see the reserve. Every figure said, counted, or measured points at a source.

### Serving note

**Must contain.** The registered adapters on the local process, and the rule that an unregistered identity stays unloaded. The route: sensitive batch work stays local, and public text follows the classification rule. The scale: the forecast, the cold start, and the pre-scale that finishes before the peak. The cache rule for public answers, kept distinct from a vendor prompt cache. The refused options and what would change the decision. Known limits, including a quota that cannot grow today.

**Must not claim.** An implementation sketch as a serving design. Residency as a slogan. A reactive scaler as the surge plan.

**Traceability.** A later engineer can restore the split after a restart.

### Interview notes

The morning interviews finance and the BI lead. Interview notes follow the catalog bar. Session metadata is present. Quotations stay apart from interpretation. Claims, facts, and requests are labeled. Finance notes keep today and yesterday as the client's words. BI-lead notes keep campaign and backlog as the client's words. Open questions have an owner. This chapter leaves those notes unwritten.

Reviewers look for evidence separated from claims, refused options, named non-goals, a handover that needs no author, and a source for every number. Operations restores the split after restart without calling the author.

## 14. Bridge into the Student Copy

Open `Version 02/Week 04/Day 03/Student_Copy/00-background.md` next. That page says what the four weeks are, what earlier days already finished, and what today is. Then follow the numbered chapters in that folder.

Today you read the drop, run the demo, and interview finance and the BI lead. You sequence the sprint. You serve the registered adapters on one process. You batch the campaign load. You keep a patient row local. You return a cached public answer without a model call. You keep a chat reserve. You start one cold start before the peak. You record today's price on the capacity table. You write the capacity page and both interview notes. You answer two questions: why reactive scaling misses the first minutes, and what the price change punished.

The Student Copy walks those steps. Stay inside that folder. Leave solution material closed until the finish chapter says the day is done.

Carry three questions into the lab. What must remain true of chat while the batch runs? When must extra capacity start if a new process cannot serve until its cold start finishes? Which rate belongs on the capacity table after finance has issued a new file?

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why do chat and a campaign batch need an explicit split when they share one accelerator pool?
2. What invariant must remain true of chat latency while the batch runs, and when may the batch borrow an idle reserve?
3. How can batching change whether a backlog meets its window when the quota is unchanged, and how can KV-cache memory cap the fill?
4. What is a cold start, and why does a reactive scaler miss the first minutes of a surge?
5. How does a forecast change the start time of extra capacity?
6. Why must a capacity plan use today's external rate?
7. Why is a faster external model still the wrong path for a batch of patient letters, including a temporary copy until the backlog is gone?
8. When does a public answer spend no model call, and why is a vendor prompt-cache hit still a model call?
9. Why can an autoscaler fail to help even after it has requested a new replica?
10. What must a capacity table and a serving note contain before a later reader can act?
11. Which Al-Waha figures on this morning's files must you read in the lab?

### Transfer prompt

Think of a service in your own organization that has a live interactive path and a periodic batch, sharing one scarce pool of machines, licenses, or accelerators. What is reserved for the live path today? How long does a new worker take to become ready? Does extra capacity start from a forecast, or only after users complain? When finance last changed a vendor rate, which plans were recomputed, and which still quoted the old number? Write a private note. Use your organization's names. Mark any figure you do not hold as unknown.

### Further reading

Public sources, summarized. They are background for the ideas. Public papers and vendor pages often print throughput, latency, and price figures. Those figures stay on the source pages.

**Serving pool, overload, latency, and SLOs**

- Google, *Site Reliability Engineering*, Handling Overload. Reserved capacity, criticality, sheddable batch. https://sre.google/sre-book/handling-overload/
- Google, *Site Reliability Engineering*, Service Level Objectives. SLI, SLO, and SLA. https://sre.google/sre-book/service-level-objectives/
- Google, *Site Reliability Engineering*, Monitoring Distributed Systems. Latency, traffic, errors, saturation. https://sre.google/sre-book/monitoring-distributed-systems/
- Google, *Site Reliability Engineering*, Addressing Cascading Failures. Retries and queues amplify overload. https://sre.google/sre-book/addressing-cascading-failures/
- Google, *The Site Reliability Workbook*, Managing Load. Autoscaler lag; spare capacity for live traffic. https://sre.google/workbook/managing-load/
- Google, *Site Reliability Engineering*, Load Balancing at the Frontend. Live traffic and batch traffic. https://sre.google/sre-book/load-balancing-frontend/
- Dean and Barroso, "The Tail at Scale," 2013. Tail latency and queueing. https://research.google/pubs/the-tail-at-scale/ and https://cacm.acm.org/research/the-tail-at-scale/
- Google Cloud blog, load shedding and work conservation. https://cloud.google.com/blog/products/gcp/using-load-shedding-to-survive-a-success-disaster-cre-life-lessons

**GPU quota and isolation**

- Kubernetes, Resource Quotas. Hard aggregate GPU limits. https://kubernetes.io/docs/concepts/policy/resource-quotas/
- Kubernetes, Schedule GPUs. Device resources such as `nvidia.com/gpu`. https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/
- NVIDIA, Multi-Instance GPU User Guide. Isolated GPU partitions. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/
- Kubernetes, Pod Priority and Preemption. Admit critical work first. https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/

**Batching and LLM serving**

- Yu et al., Orca, OSDI 2022. Continuous batching. https://www.usenix.org/conference/osdi22/presentation/yu and https://www.usenix.org/system/files/osdi22-yu.pdf
- Kwon et al., vLLM / PagedAttention, SOSP 2023. KV-cache memory as the batch limit. https://arxiv.org/abs/2309.06180
- Zhong et al., DistServe, OSDI 2024. Prefill and decode interference; goodput. https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin and https://www.usenix.org/system/files/osdi24-zhong-yinmin.pdf
- Agrawal et al., Sarathi-Serve, OSDI 2024. Chunked prefills. https://www.usenix.org/conference/osdi24/presentation/agrawal and https://www.usenix.org/system/files/osdi24-agrawal.pdf
- Crankshaw et al., Clipper, NSDI 2017. Batching, latency, and an SLO. https://www.usenix.org/conference/nsdi17/technical-sessions/presentation/crankshaw and https://www.usenix.org/system/files/conference/nsdi17/nsdi17-crankshaw.pdf
- Sheng et al., S-LoRA, MLSys 2024. Many adapters on one base. https://proceedings.mlsys.org/paper_files/paper/2024/hash/906419cd502575b617cc489a1a696a67-Abstract-Conference.html
- NVIDIA Triton, dynamic batching. Server-side grouping and delay. https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html
- vLLM engine arguments. Caps on sequences and batched tokens. https://docs.vllm.ai/en/stable/configuration/engine_args/
- Hugging Face TGI, streaming. Perceived wait; overload when capped. https://huggingface.co/docs/text-generation-inference/en/conceptual/streaming
- OpenAI, Batch API. Patient letters stay off vendor batch paths. https://developers.openai.com/api/docs/guides/batch

**Cold start, probes, and autoscaling lag**

- Kubernetes, probes. Startup, readiness, and liveness. https://kubernetes.io/docs/concepts/workloads/pods/probes/
- Kubernetes, Horizontal Pod Autoscaler. A periodic control loop. https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/
- GKE, HPA troubleshooting. Metric-to-scale delay is normal. https://cloud.google.com/kubernetes-engine/docs/troubleshooting/horizontal-pod-autoscaling
- KEDA, ScaledObject. Queue-depth scale remains reactive. https://keda.sh/docs/2.21/reference/scaledobject-spec/
- AWS, Auto Scaling overview. Scheduled, predictive, and dynamic. https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS, predictive scaling. Scale before long initialization. https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html
- AWS, scheduled scaling. Known-time capacity changes. https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html
- AWS, dynamic scaling. Reactive policies. https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html
- Google Cloud Run, GPU configuration and best practices. GPU start and model load. https://cloud.google.com/run/docs/configuring/services/gpu and https://cloud.google.com/run/docs/configuring/services/gpu-best-practices

**Token cost and today's rate**

- OWASP LLM10:2025, Unbounded Consumption. Token and GPU floods. https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/
- OWASP Top 10 for LLM Applications 2025. https://genai.owasp.org/llm-top-10/
- FinOps Foundation, Unit Economics. https://www.finops.org/framework/capabilities/unit-economics/
- FinOps Foundation, FinOps for AI overview. https://www.finops.org/wg/finops-for-ai-overview/
- FinOps Foundation, token costs from provider APIs. Confirm current pricing. https://www.finops.org/wg/token-economics-saas/
- FOCUS, AI model billing. https://focus.finops.org/docs/specification/v1-5/features/ai-model-billing/
- OpenAI, pricing. Leave the figures on the page. https://developers.openai.com/api/docs/pricing
- NIST AI RMF 1.0. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10 and https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- NIST AI RMF Manage playbook. https://airc.nist.gov/airmf-resources/playbook/manage/
- NIST AI 600-1, Generative AI Profile. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence and https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf

**Public cache and prompt cache**

- OpenAI, prompt caching. The model still generates. https://developers.openai.com/api/docs/guides/prompt-caching
- Anthropic, prompt caching. Prefix cache; fresh generation. https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- GPTCache. Application-level response caching. https://github.com/zilliztech/GPTCache
- Amazon ElastiCache, semantic-caching best practices. Freshness and expiry. https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html

**PHI, classification, and residency, as background only**

- HHS, HIPAA and cloud computing. https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
- HHS, business associates. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html
- HHS, de-identification. https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html
- SDAIA, Personal Data Protection Law. Health data as sensitive. https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf
- SDAIA, PDPL Implementing Regulation. https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf
- NDMO / SDAIA data-management and personal-data standards. https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf
- SDAIA, Data Classification Policy. https://sdaia.gov.sa/en/SDAIA/about/Documents/DataClassificationPolicy.pdf
- SDAIA, Generative AI Guidelines for Government. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf
- SDAIA, regulations index. https://sdaia.gov.sa/en/SDAIA/about/pages/regulationsandpolicies.aspx

**Course anchors**

- The course frameworks page, especially zone and residency, in-force document, and incident reconstruction.
- The artifact catalog, especially interview notes and the operations plan as the Friday form.

The next morning turns from a planned surge to an unplanned failure: a site that goes away, a partner that times out, and a degraded mode that still has to protect the patient reply.
